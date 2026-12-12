import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "Tip: Take the second trip, because your fingers are not load-bearing walls and the eggs already know it.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error("entry length must be between 1 and 160 characters");
}

const wordCount = entry.split(" ").filter((word) => word.length > 0).length;
if (wordCount > 25) {
  throw new Error("entry must be at most 25 words");
}

const botDirRaw = process.env.MAKEFUN_BOT_DIR;
const botDir = botDirRaw
  ? path.isAbsolute(botDirRaw)
    ? botDirRaw
    : path.resolve(process.cwd(), botDirRaw)
  : path.resolve(process.cwd());

const outputRaw = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = outputRaw
  ? path.isAbsolute(outputRaw)
    ? outputRaw
    : path.resolve(botDir, outputRaw)
  : botDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry + String.fromCharCode(10), "utf8");
console.log("wrote entry.txt (" + entry.length + " characters) to " + outputDir);
