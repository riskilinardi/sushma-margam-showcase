import type { Wish } from "./guestbook";

// The guestbook without a database. The wishes guests wrote on the night
// stay private, so it shows made-up ones, marked as samples on the page. A
// visitor's own wish is kept in their browser and seen only by them.

const SAMPLES: [name: string, message: string][] = [
  ["Priya", "Congratulations, Sushma! What a beautiful evening."],
  ["Arjun", "The Varnam was breathtaking. Every expression told the story."],
  ["Mei Lin", "My first Bharatanatyam performance, and I couldn't look away."],
  ["Hafiz", "Congratulations 👏👏"],
  ["Kavya", "So much grace and strength in every step. So proud of you!"],
  ["Daniel", "The Thillana gave me chills. Bravo!"],
  [
    "Anand & family",
    "Years of practice, all on that stage tonight. Wonderful.",
  ],
  ["Nisha", "Stunning from the first step to the last bell 💛"],
  ["Ravi", "Proud of you!"],
  ["Sarah", "You made it look effortless. Congratulations!"],
  ["Meena Aunty", "May you keep dancing for many years to come. God bless."],
  ["Jun", "Amazing!!"],
  ["Lakshmi", "Bho Shambho was pure energy. What a night."],
  ["Tom", "Congratulations on your Margam!"],
  ["Deepa", "The abhinaya in the Shabdam was so moving. Well done!"],
  ["Farah", "Absolutely beautiful. Thank you for sharing this with us."],
  ["Vikram", "Incredible footwork. Congratulations!"],
  ["Ananya", "Watching you glow on that stage was a gift. Congratulations!"],
];

// Spaced a few minutes apart, newest first, in the hour after the show.
const samples: Wish[] = SAMPLES.map(([name, message], i) => ({
  id: -1 - i,
  name,
  message,
  created_at: new Date(
    Date.parse("2026-12-05T22:00:00+08:00") - i * 3 * 60_000,
  ).toISOString(),
}));

const KEY = "margam-demo-wishes";
const listeners = new Set<(wishes: Wish[]) => void>();

// Storage can be refused (private browsing); the wish then lasts the visit.
let written: Wish[] | undefined;

function ownWishes(): Wish[] {
  if (written) return written;
  try {
    written = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    written = [];
  }
  return written!;
}

const all = () => [...ownWishes(), ...samples];

// Calls `changed` with the wishes now and whenever the visitor adds one.
export function demoGuestbook(changed: (wishes: Wish[]) => void) {
  listeners.add(changed);
  changed(all());
  return () => {
    listeners.delete(changed);
  };
}

export function addDemoWish(name: string, message: string): Wish {
  const wish = {
    id: Date.now(),
    name: name.trim(),
    message: message.trim(),
    created_at: new Date().toISOString(),
  };
  written = [wish, ...ownWishes()];
  try {
    localStorage.setItem(KEY, JSON.stringify(written));
  } catch {}
  for (const changed of listeners) changed(all());
  return wish;
}
