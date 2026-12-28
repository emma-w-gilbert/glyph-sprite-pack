import { Glob } from "bun";
const quiet = process.argv.includes("-q");
const pattern = process.argv.find((a) => !a.startsWith("-") && a.includes("*")) ?? "*.svg";
const ids: string[] = [];
for await (const file of new Glob(pattern).scan(".")) {
  ids.push(file.replace(/\.svg$/i, "").replace(/[^a-z0-9_-]/gi, "-"));
}
if (!quiet) console.log(ids.sort().join("\n"));