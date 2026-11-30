// One Word for Monday — entry program.
//
// The whole entry is a single word: the name we put forward to replace
// Monday on the calendar. This program writes that word, and nothing
// else, to /output/entry.txt as UTF-8 text with no trailing newline,
// so the file is exactly the word and passes the gate (1-20 characters,
// not only white space, no spaces inside the word).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_PATH = "/output/entry.txt";

// The word, chosen by local pairwise duels run under the judge's own
// brief (name-like first, then easy to say and remember, brisk rather
// than gloomy, and sliding into Monday's sentences):
//
//   Alphaday — built exactly the way Monday itself is built, a name
//   joined to "day" (Monday is the Moon's day). "Alpha" is a name in
//   its own right and it means the first one, which is what this day
//   is: the first day of the working week. It says cleanly out loud,
//   it is remembered after one hearing, it feels brisk rather than
//   gloomy, and it drops straight into Monday's places on a calendar
//   and in speech: "Alphaday morning", "see you on Alphaday", "the
//   Alphaday meeting". The earlier candidate "Startday" lost the
//   duels: it reads as a plain description of the day, and a generic
//   one, where Alphaday reads as the day's name.
const WORD = "Alphaday";

function main(): void {
  mkdirSync(dirname(ENTRY_PATH), { recursive: true });
  writeFileSync(ENTRY_PATH, WORD, { encoding: "utf8" });
}

main();
