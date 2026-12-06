import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran DROP TABLE users on production because the ticket said 'remove the table', and I can confirm with 100% confidence that 4.2 million accounts are now experiencing closure.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
