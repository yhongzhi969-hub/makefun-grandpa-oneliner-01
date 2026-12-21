import { mkdirSync, writeFileSync } from "node:fs";

// Grandpa's Funniest One-Liner (u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db): one line, as judged.
const line: string =
  "I told the doctor my knee predicts rain; he said at my age so does the rest of me — skip the forecast, I am the forecast.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
console.log(line);
