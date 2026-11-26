import { mkdirSync, writeFileSync } from "node:fs";

const fortune = "You will lose nothing more today — the market has already taken it all, and left you the receipt.";

function validate(text) {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 160) throw new Error("entry must be 1-160 characters, got " + chars);
  if (words > 20) throw new Error("entry must be at most 20 words, got " + words);
  if (text.includes("\n") || text.includes("\r")) throw new Error("entry must be a single line");
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  return { chars, words };
}

const stats = validate(fortune);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");

console.log(fortune);
console.log("chars: " + stats.chars + ", words: " + stats.words);
