/** Festivals that choose which sprinkles fall on every page.
 *  `on` holds fixed days ("MM-DD"); `dates` holds days that move each year ("YYYY-MM-DD").
 *  Every autumn, add the next year's moving dates from the Government of India holiday list. */

export type FallKind = "snow" | "sparkle" | "confetti" | "tricolour" | "petals" | "lanterns";

type Festival = {
  id: string;
  name: string;
  fall: FallKind;
  /** Days before and after the festival on which its sprinkles are used. */
  before: number;
  after: number;
  on?: string;
  dates?: string[];
};

const festivals: Festival[] = [
  { id: "new-year", name: "New Year", fall: "confetti", before: 5, after: 5, on: "01-01" },
  { id: "sankranti", name: "Lohri, Makar Sankranti & Pongal", fall: "sparkle", before: 2, after: 1, on: "01-14" },
  { id: "republic-day", name: "Republic Day", fall: "tricolour", before: 2, after: 1, on: "01-26" },
  { id: "shivratri", name: "Maha Shivratri", fall: "petals", before: 1, after: 0, dates: ["2027-03-06", "2028-02-23"] },
  { id: "womens-day", name: "Women's Day", fall: "petals", before: 1, after: 0, on: "03-08" },
  { id: "holi", name: "Holi", fall: "confetti", before: 4, after: 1, dates: ["2027-03-23", "2028-03-11"] },
  { id: "ram-navami", name: "Ram Navami", fall: "petals", before: 1, after: 0, dates: ["2027-04-15", "2028-04-03"] },
  { id: "labour-day", name: "Labour Day", fall: "sparkle", before: 1, after: 0, on: "05-01" },
  { id: "buddha-purnima", name: "Buddha Purnima", fall: "petals", before: 0, after: 0, dates: ["2027-05-20"] },
  { id: "environment-day", name: "Environment Day", fall: "petals", before: 1, after: 0, on: "06-05" },
  { id: "independence-day", name: "Independence Day", fall: "tricolour", before: 3, after: 1, on: "08-15" },
  { id: "raksha-bandhan", name: "Raksha Bandhan", fall: "petals", before: 2, after: 0, dates: ["2027-08-17", "2028-08-05"] },
  { id: "janmashtami", name: "Janmashtami", fall: "petals", before: 1, after: 0, dates: ["2027-08-25", "2028-08-13"] },
  { id: "ganesh", name: "Ganesh Chaturthi", fall: "petals", before: 2, after: 2, dates: ["2027-09-04", "2028-08-23"] },
  { id: "vishwakarma", name: "Vishwakarma Puja", fall: "sparkle", before: 1, after: 0, dates: ["2027-09-17", "2028-09-16"] },
  { id: "navratri", name: "Navratri", fall: "petals", before: 1, after: 7, dates: ["2027-09-30", "2028-09-19"] },
  { id: "gandhi-jayanti", name: "Gandhi Jayanti", fall: "petals", before: 0, after: 0, on: "10-02" },
  { id: "dussehra", name: "Dussehra", fall: "sparkle", before: 1, after: 1, dates: ["2027-10-09", "2028-09-27"] },
  { id: "diwali", name: "Diwali", fall: "lanterns", before: 6, after: 3, dates: ["2027-10-29", "2028-10-17"] },
  { id: "guru-nanak", name: "Guru Nanak Jayanti", fall: "lanterns", before: 1, after: 0, dates: ["2027-11-14"] },
  { id: "christmas", name: "Christmas", fall: "snow", before: 7, after: 1, on: "12-25" },
];

const DAY = 86_400_000;
const toDay = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / DAY);

/** The festival on today, or else the next one coming, by the Indian calendar.
 *  `newYear` is the year to greet, and is set only while the New Year is being celebrated. */
export function festivalFor(now: Date): { fall: FallKind; newYear?: string } {
  const todayIso = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const today = toDay(todayIso);
  const year = Number(todayIso.slice(0, 4));

  const all = festivals
    .flatMap((festival) => {
      const dates = festival.dates ?? [year - 1, year, year + 1].map((y) => `${y}-${festival.on}`);
      return dates.map((iso) => ({ festival, iso, away: toDay(iso) - today }));
    })
    .sort((a, b) => a.away - b.away);

  const current = all
    .filter(({ festival, away }) => away <= festival.before && away >= -festival.after)
    .sort((a, b) => Math.abs(a.away) - Math.abs(b.away))[0];
  const shown = current ?? all.find((item) => item.away > 0);

  return {
    fall: shown?.festival.fall ?? "sparkle",
    newYear: current?.festival.id === "new-year" ? current.iso.slice(0, 4) : undefined,
  };
}
