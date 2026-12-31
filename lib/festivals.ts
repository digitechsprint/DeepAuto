/** Festivals for the banner at the top of every page.
 *  `on` holds fixed days ("MM-DD"); `dates` holds days that move each year ("YYYY-MM-DD").
 *  Every autumn, add the next year's moving dates from the Government of India holiday list. */

export type FallKind = "snow" | "sparkle" | "confetti" | "petals" | "lanterns";

type Festival = {
  id: string;
  name: string;
  greeting: string;
  message: string;
  /** Emoji, or "flag" for the drawn Indian flag (Windows has no flag emoji). */
  icon: string;
  colors: [string, string, string];
  fall: FallKind;
  /** Days before and after the festival on which its greeting is shown. */
  before: number;
  after: number;
  on?: string;
  dates?: string[];
  /** The day depends on the moon being sighted. */
  moon?: boolean;
};

const festivals: Festival[] = [
  { id: "new-year", name: "New Year", greeting: "Happy New Year", message: "New roads, new milestones. Thank you for moving with us.", icon: "🎉", colors: ["#1e1b4b", "#4338ca", "#a21caf"], fall: "confetti", before: 5, after: 5, on: "01-01" },
  { id: "sankranti", name: "Lohri, Makar Sankranti & Pongal", greeting: "Happy Lohri, Makar Sankranti & Pongal", message: "Wishing you a bright and bountiful harvest season.", icon: "🪁", colors: ["#9a3412", "#c2570c", "#b45309"], fall: "sparkle", before: 2, after: 1, on: "01-14" },
  { id: "republic-day", name: "Republic Day", greeting: "Happy Republic Day", message: "Proudly made in India, for the world.", icon: "flag", colors: ["#c2410c", "#3f4a5a", "#166534"], fall: "confetti", before: 2, after: 1, on: "01-26" },
  { id: "shivratri", name: "Maha Shivratri", greeting: "Happy Maha Shivratri", message: "Wishing you strength, peace and good health.", icon: "🔱", colors: ["#1e3a5f", "#31528f", "#4c3a91"], fall: "petals", before: 1, after: 0, dates: ["2027-03-06", "2028-02-23"] },
  { id: "womens-day", name: "Women's Day", greeting: "Happy Women's Day", message: "Celebrating the women who build with us every day.", icon: "🌸", colors: ["#831843", "#be185d", "#9d2a6b"], fall: "petals", before: 1, after: 0, on: "03-08" },
  { id: "eid-ul-fitr", name: "Eid-ul-Fitr", greeting: "Eid Mubarak", message: "Wishing you peace, joy and togetherness.", icon: "🌙", colors: ["#064e3b", "#047857", "#0f766e"], fall: "lanterns", before: 1, after: 1, dates: ["2027-03-10"], moon: true },
  { id: "holi", name: "Holi", greeting: "Happy Holi", message: "May your days be full of colour and happiness.", icon: "🎨", colors: ["#be185d", "#c2570c", "#15803d"], fall: "confetti", before: 4, after: 1, dates: ["2027-03-23", "2028-03-11"] },
  { id: "ram-navami", name: "Ram Navami", greeting: "Happy Ram Navami", message: "Wishing you courage, wisdom and success.", icon: "🏹", colors: ["#9a3412", "#c2410c", "#b45309"], fall: "petals", before: 1, after: 0, dates: ["2027-04-15", "2028-04-03"] },
  { id: "labour-day", name: "Labour Day", greeting: "Happy Labour Day", message: "Thank you to the hands behind every connection.", icon: "🛠️", colors: ["#134e4a", "#0f766e", "#0b7285"], fall: "sparkle", before: 1, after: 0, on: "05-01" },
  { id: "eid-ul-zuha", name: "Eid-ul-Zuha", greeting: "Eid-ul-Zuha Mubarak", message: "Wishing you peace, joy and togetherness.", icon: "🌙", colors: ["#064e3b", "#047857", "#0f766e"], fall: "lanterns", before: 1, after: 1, dates: ["2027-05-17"], moon: true },
  { id: "buddha-purnima", name: "Buddha Purnima", greeting: "Happy Buddha Purnima", message: "Wishing you peace, kindness and clarity.", icon: "🪷", colors: ["#6b2f5e", "#9d4270", "#a4532a"], fall: "petals", before: 0, after: 0, dates: ["2027-05-20"] },
  { id: "environment-day", name: "Environment Day", greeting: "World Environment Day", message: "Building better parts with care for the planet.", icon: "🌱", colors: ["#14532d", "#15803d", "#0f766e"], fall: "petals", before: 1, after: 0, on: "06-05" },
  { id: "independence-day", name: "Independence Day", greeting: "Happy Independence Day", message: "Proudly made in India, for the world.", icon: "flag", colors: ["#c2410c", "#3f4a5a", "#166534"], fall: "confetti", before: 3, after: 1, on: "08-15" },
  { id: "raksha-bandhan", name: "Raksha Bandhan", greeting: "Happy Raksha Bandhan", message: "Celebrating bonds that never come loose.", icon: "🎀", colors: ["#9d174d", "#be123c", "#c2410c"], fall: "petals", before: 2, after: 0, dates: ["2027-08-17", "2028-08-05"] },
  { id: "janmashtami", name: "Janmashtami", greeting: "Happy Janmashtami", message: "Wishing you love, joy and good fortune.", icon: "🦚", colors: ["#1e3a8a", "#1d5fa8", "#0f766e"], fall: "petals", before: 1, after: 0, dates: ["2027-08-25", "2028-08-13"] },
  { id: "ganesh", name: "Ganesh Chaturthi", greeting: "Happy Ganesh Chaturthi", message: "Wishing you new beginnings and smooth roads ahead.", icon: "🌺", colors: ["#7c2d12", "#c2410c", "#b45309"], fall: "petals", before: 2, after: 2, dates: ["2027-09-04", "2028-08-23"] },
  { id: "vishwakarma", name: "Vishwakarma Puja", greeting: "Happy Vishwakarma Puja", message: "Honouring every craft, tool and machine.", icon: "⚙️", colors: ["#33383f", "#a8480f", "#b45309"], fall: "sparkle", before: 1, after: 0, dates: ["2027-09-17", "2028-09-16"] },
  { id: "navratri", name: "Navratri", greeting: "Happy Navratri", message: "Nine nights of devotion, energy and celebration.", icon: "🌺", colors: ["#6b21a8", "#a21caf", "#be3a1c"], fall: "petals", before: 1, after: 7, dates: ["2027-09-30", "2028-09-19"] },
  { id: "gandhi-jayanti", name: "Gandhi Jayanti", greeting: "Remembering Bapu", message: "Truth and simplicity, every day.", icon: "🕊️", colors: ["#334155", "#475569", "#52606f"], fall: "petals", before: 0, after: 0, on: "10-02" },
  { id: "dussehra", name: "Dussehra", greeting: "Happy Dussehra", message: "May good always win.", icon: "🏹", colors: ["#7f1d1d", "#c81e1e", "#b45309"], fall: "sparkle", before: 1, after: 1, dates: ["2027-10-09", "2028-09-27"] },
  { id: "diwali", name: "Diwali", greeting: "Happy Diwali", message: "May every light on your road shine brighter.", icon: "🪔", colors: ["#451a03", "#92400e", "#b45309"], fall: "lanterns", before: 6, after: 3, dates: ["2027-10-29", "2028-10-17"] },
  { id: "guru-nanak", name: "Guru Nanak Jayanti", greeting: "Happy Guru Nanak Jayanti", message: "Wishing you peace, humility and joy in service.", icon: "🪔", colors: ["#1e3a5f", "#1d5fa8", "#b45309"], fall: "lanterns", before: 1, after: 0, dates: ["2027-11-14"] },
  { id: "christmas", name: "Christmas", greeting: "Merry Christmas", message: "Wishing you warmth, joy and a restful season.", icon: "🎄", colors: ["#7f1d1d", "#b91c1c", "#166534"], fall: "snow", before: 7, after: 1, on: "12-25" },
];

export type FestivalSlide = Pick<Festival, "id" | "icon" | "colors" | "fall"> & {
  now: boolean;
  label: string;
  title: string;
  message: string;
  date: string;
  when: string;
};

const DAY = 86_400_000;
const toDay = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / DAY);

/** Today's greeting (if a festival is on) followed by the next ones coming, by the Indian calendar. */
export function festivalSlides(now: Date, coming = 2): FestivalSlide[] {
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
  const next = all.filter((item) => item.away > 0 && item !== current).slice(0, coming);

  return [...(current ? [current] : []), ...next].map((item) => {
    const { festival, iso, away } = item;
    const isNow = item === current;
    const day = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "numeric", month: "long" }).format(new Date(`${iso}T00:00:00Z`));
    const newYear = festival.id === "new-year" ? ` ${iso.slice(0, 4)}` : "";
    return {
      id: `${festival.id}-${iso}`,
      icon: festival.icon,
      colors: festival.colors,
      fall: festival.fall,
      now: isNow,
      label: isNow ? "Season's greetings" : "Coming up",
      title: (isNow ? festival.greeting : festival.name) + newYear,
      message: festival.message,
      date: festival.moon ? `Around ${day}` : day,
      when: away === 0 ? "Today" : away === 1 ? "Tomorrow" : away > 1 ? `In ${away} days` : "Celebrating",
    };
  });
}
