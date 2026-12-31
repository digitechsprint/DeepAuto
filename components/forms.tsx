"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { company } from "@/lib/company";
import { content } from "@/lib/content";

type FormKind = "rfq" | "contact" | "apply";

const details: Record<FormKind, { eyebrow: string; title: string; intro: string; submit: string }> = {
  rfq: { ...content.rfq.form, submit: "Submit Quote Request" },
  contact: { ...content.contact.form, submit: "Send Enquiry" },
  apply: { eyebrow: "Careers", title: "Submit General Application", intro: content.careers.cta.text, submit: "Submit Application" },
};

const MAX = 4 * 1024 * 1024; // all files together; the server accepts no more in one request

type Status = "idle" | "sending" | "email-app" | "failed";

/** A ready-written email with the visitor's answers, for when we cannot send it ourselves. */
function emailLink(form: HTMLFormElement, subject: string) {
  const lines: string[] = [];
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string" && value.trim() && key !== "kind" && key !== "website") {
      const label = key === "targetDate" ? "Target date" : key[0].toUpperCase() + key.slice(1);
      lines.push(`${label}: ${value.trim()}`);
    }
  });
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n").slice(0, 1500))}`;
}

export function EnquiryForm({ kind = "rfq", product = "", role = "" }: { kind?: FormKind; product?: string; role?: string }) {
  const router = useRouter();
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");
  const copy = details[kind];

  async function send(form: HTMLFormElement) {
    setStatus("sending");
    const link = emailLink(form, copy.title);
    setMailto(link);
    let reason = "failed";
    try {
      const response = await fetch("/api/enquiry", { method: "POST", body: new FormData(form) });
      const result = (await response.json()) as { ok?: boolean; reason?: string };
      if (result.ok) {
        router.push(`/thank-you?type=${kind}`);
        return;
      }
      reason = result.reason ?? reason;
    } catch {
      // No connection, or an unexpected answer: shown below as not sent.
    }
    if (reason === "not-configured") {
      setStatus("email-app");
      window.location.href = link;
    } else {
      setStatus("failed");
    }
  }

  return (
    <form
      className="enquiry-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (fileError || status === "sending") return;
        if (event.currentTarget.reportValidity()) void send(event.currentTarget);
      }}
    >
      <input type="hidden" name="kind" value={kind} />
      <input className="form-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-heading">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h2>{copy.title}</h2>
        <p>{copy.intro}</p>
      </div>

      {kind === "rfq" && (
        <label className="form-field">
          <span>Part name / description <i>*</i></span>
          <input name="product" required defaultValue={product} />
        </label>
      )}
      {kind === "apply" && (
        <label className="form-field">
          <span>Position applying for <i>*</i></span>
          <input name="role" required defaultValue={role} />
        </label>
      )}

      <div className="form-grid">
        <label className="form-field"><span>Full name <i>*</i></span><input name="name" required autoComplete="name" /></label>
        {kind !== "apply" ? (
          <label className="form-field"><span>Company <i>{kind === "rfq" ? "*" : ""}</i></span><input name="company" required={kind === "rfq"} autoComplete="organization" /></label>
        ) : (
          <label className="form-field"><span>Total experience <i>*</i></span><input name="experience" required /></label>
        )}
        <label className="form-field"><span>Email <i>*</i></span><input type="email" name="email" required autoComplete="email" /></label>
        <label className="form-field"><span>Mobile number <i>*</i></span><input type="tel" name="phone" required autoComplete="tel" inputMode="tel" pattern="[0-9+\s\-]{10,15}" /></label>

        {kind === "rfq" && (
          <>
            <label className="form-field"><span>Expected quantity <i>*</i></span><input name="quantity" required /></label>
            <label className="form-field">
              <span>Product category</span>
              <select name="category" defaultValue="">
                <option value="" disabled>Select a category</option>
                <option>Wire harness</option><option>Electrical terminals</option><option>Sheet metal components</option><option>Plastic moulded parts</option><option>Other / not sure</option>
              </select>
            </label>
            <label className="form-field"><span>Application / vehicle</span><input name="application" /></label>
            <label className="form-field"><span>Target date</span><input type="date" name="targetDate" /></label>
          </>
        )}

        {kind === "contact" && (
          <label className="form-field form-field-wide">
            <span>Enquiry about</span>
            <select name="topic" defaultValue="">
              <option value="" disabled>Select a topic</option>
              <option>New business / quotation</option><option>Quality & certification</option><option>Production & dispatch</option><option>Careers</option><option>Vendor registration</option><option>Other</option>
            </select>
          </label>
        )}

      </div>

      <label className="form-field">
        <span>{kind === "apply" ? "Your message" : kind === "rfq" ? "Specifications & notes" : "Your message"}{kind === "contact" && <i> *</i>}</span>
        <textarea name="message" rows={4} required={kind === "contact"} />
      </label>

      {(kind === "rfq" || kind === "apply") && (
        <label className="file-upload">
          <input
            type="file"
            name={kind === "apply" ? "cv" : "drawings"}
            required={kind === "apply"}
            accept={kind === "apply" ? ".pdf,.doc,.docx" : ".pdf,.dwg,.dxf,.jpg,.jpeg,.png"}
            multiple={kind === "rfq"}
            onChange={(event) => {
              const files = Array.from(event.target.files ?? []);
              const limit = kind === "rfq" ? 5 : 1;
              const big = files.reduce((sum, f) => sum + f.size, 0) > MAX;
              if (files.length > limit || big) {
                setFileError(big ? `${files.length > 1 ? "These files are" : "This file is"} larger than 4 MB. Please email large files to ${company.email}.` : `Please choose up to ${limit} files.`);
                setFileName("");
                event.target.value = "";
                return;
              }
              setFileError("");
              setFileName(files.map((f) => f.name).join(", "));
            }}
          />
          <span className="upload-icon">↑</span>
          <span>
            <strong>{fileName || (kind === "apply" ? "Upload your CV *" : "Upload drawings")}</strong>
            <small>{kind === "apply" ? "PDF or Word | Up to 4 MB" : "PDF, DWG, DXF or image | Up to 5 files | 4 MB in total"}</small>
          </span>
          <span className="upload-browse">Browse</span>
        </label>
      )}
      {fileError && <p className="form-error" role="alert">{fileError}</p>}

      <label className="consent-check">
        <input type="checkbox" required />
        <span>I agree to the <a href="/privacy">privacy policy</a> and consent to DAEPL using my details to respond.</span>
      </label>
      <button className="button button-dark form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : copy.submit}<span aria-hidden="true">→</span></button>
      {(status === "email-app" || status === "failed") && (
        <p className="form-error form-status" role="alert">
          {status === "email-app"
            ? <>Your email app should now be open with your details filled in. {fileName && "Attach your file there, then press"}{!fileName && "Press"} Send to complete your enquiry. If it did not open, write to </>
            : <>Your enquiry was not sent. Please try again, or email it to </>}
          <a href={mailto}>{company.email}</a>.
        </p>
      )}
      <p className="form-disclaimer">{content.rfq.form.note}</p>
    </form>
  );
}
