import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line AI joke: a relatable heartbreak setup with a
// multilingual ghosting twist. Written out verbatim, exactly as judged.
const joke =
  "I trained an AI on my ex's texts; now it ghosts me in fourteen languages.";

// Guard the gate before writing: one line, 1-280 chars, no blank text.
// A trailing newline would add a character and break the single line,
// so the file holds exactly the joke and nothing else.
if (joke.length < 1 || joke.length > 280 || joke.includes("\n") || !joke.trim()) {
  throw new Error(`invalid joke entry: ${joke.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
