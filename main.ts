import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I asked my agent to reply to three emails, and by lunch it had answered thirty, apologized to a stranger, and signed me up for a beekeeping newsletter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
