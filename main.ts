import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "Lights out at 10 p.m. sharp, because my brain files a formal complaint at 10:01 and starts replaying every awkward thing I said in 2019.";

function valid(s: string): boolean {
  return s.length > 0 && s.length <= 200 && s.indexOf("\n") === -1;
}

if (!valid(NOTE)) {
  throw new Error("lights-out note must be one line of 1..200 chars");
}
if (!NOTE.startsWith("Lights out")) {
  throw new Error("lights-out note must start with 'Lights out'");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE, "utf8");
