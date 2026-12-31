import nodemailer from "nodemailer";
import { company } from "@/lib/company";

/*
 * Sends the website forms by email from the company's own mailbox.
 * Settings (Vercel > Project > Settings > Environment Variables):
 *   SMTP_HOST, SMTP_PORT (465 or 587), SMTP_USER, SMTP_PASS
 *   ENQUIRY_TO (optional, default is the company email address)
 * Until they are set this answers 503 and the form opens the visitor's own
 * email app instead.
 */
export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_TOTAL = 4 * 1024 * 1024;
const MAX_FILES = 5;
const ALLOWED = /\.(pdf|docx?|dwg|dxf|jpe?g|png)$/i;
const titles: Record<string, string> = { rfq: "Quote request", contact: "Website enquiry", apply: "Job application" };
const labels: [string, string][] = [
  ["name", "Name"], ["company", "Company"], ["email", "Email"], ["phone", "Mobile"], ["role", "Position"], ["experience", "Experience"],
  ["product", "Part"], ["category", "Category"], ["quantity", "Quantity"], ["application", "Application / vehicle"], ["targetDate", "Target date"],
  ["topic", "Enquiry about"], ["message", "Message"],
];

const reply = (status: number, body: { ok: boolean; reason?: string }) => Response.json(body, { status });

export async function POST(request: Request) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return reply(503, { ok: false, reason: "not-configured" });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, reason: "invalid" });
  }
  // A hidden field people never see; only automatic spam fills it in.
  if (form.get("website")) return reply(200, { ok: true });

  const text = (key: string) => String(form.get(key) ?? "").trim().slice(0, 5000);
  const oneLine = (key: string) => text(key).replace(/\s+/g, " ").slice(0, 150);
  const email = oneLine("email");
  const title = titles[text("kind")];
  if (!title || !oneLine("name") || !oneLine("phone") || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply(400, { ok: false, reason: "invalid" });

  const files = [...form.getAll("drawings"), ...form.getAll("cv")].filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES || files.some((f) => !ALLOWED.test(f.name)) || files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL) return reply(400, { ok: false, reason: "files" });

  const port = Number(SMTP_PORT) || 465;
  try {
    await nodemailer
      .createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000 })
      .sendMail({
        from: { name: "DAEPL website", address: SMTP_USER },
        to: ENQUIRY_TO || company.email,
        replyTo: { name: oneLine("name"), address: email },
        subject: `${title}: ${oneLine("company") || oneLine("role") || oneLine("name")}`,
        text: labels.flatMap(([key, label]) => (text(key) ? [`${label}: ${text(key)}`] : [])).join("\n"),
        attachments: await Promise.all(files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()) }))),
      });
    return reply(200, { ok: true });
  } catch (error) {
    console.error("Enquiry email failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502, { ok: false, reason: "failed" });
  }
}
