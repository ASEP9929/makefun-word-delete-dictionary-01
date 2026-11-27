// The Word You'd Delete From the Dictionary — v3 (revision 2, final)
// Gate: /output/entry.txt must be UTF-8 text, 1-77 chars, not only whitespace.
// Judge (in order): real recognisable word to erase; funny at first sight;
// humour from the word itself; fresh pick; exact, one word, spelled correctly.
//
// Final pick: "gobbledygook" (12 chars, 12 bytes, one word, no extras)
//   - Checked against the alternatives once more: "procrastination" is
//     universally understood but a crowded complaint pick; "floccinaucini-
//     hilipilification" is self-referential too (a worthless word) but most
//     readers would not know its meaning, so its joke would not land at
//     first sight (criterion 2); "kerfuffle" is fun-sounding but its
//     deletion leaves no striking gap.
//   - "gobbledygook" wins on balance: real and instantly recognised,
//     funny the moment it is gone (the word for nonsense, erased —
//     nonsense itself deleted), humour from its own gobbling sound and
//     meaning, fresh against a 2,875-entry field, and exact: one word,
//     spelled correctly, nothing attached.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "gobbledygook", "utf8");
