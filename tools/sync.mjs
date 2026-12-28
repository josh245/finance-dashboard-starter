// Optional maintenance tool. No dependencies or network access.
import {readFile, writeFile} from "node:fs/promises";
const file = name => new URL("../" + name, import.meta.url);
const config = JSON.parse(await readFile(file("dashboard.config.json"), "utf8"));
const prompt = (await readFile(file("BUILD_PROMPT.md"), "utf8")).trim();
const customizer = file("customize.html");
const html = await readFile(customizer, "utf8");
const pattern = /(<script type="application\/json" id="starter">)[\s\S]*?(<\/script>)/;
if (!pattern.test(html)) throw Error("Missing embedded starter block");
const data = JSON.stringify({config, prompt}).replaceAll("<", "\\u003c");
const synced = html.replace(pattern, (_, start, end) => start + data + end);
if (process.argv.includes("--check")) {
  if (synced !== html) throw Error("Run node tools/sync.mjs to refresh the offline customizer.");
  console.log("Offline defaults match dashboard.config.json and BUILD_PROMPT.md");
} else if (process.argv.includes("--prompt")) {
  console.log(prompt + "\n\n## Dashboard settings\n\n\u0060\u0060\u0060json\n" + JSON.stringify(config, null, 2) + "\n\u0060\u0060\u0060");
} else {
  await writeFile(customizer, synced);
  console.log("Updated customize.html");
}
