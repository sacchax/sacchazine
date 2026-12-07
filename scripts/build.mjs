import fs from "node:fs";
import path from "node:path";

const templatePath = "src/blogger/template.xml";
const cssPath = "build/sacchazine.css";
const outputPath = "build/sacchazine.xml";
const marker = "__SACCHAZINE_CSS__";

if (!fs.existsSync(templatePath)) throw new Error(`Missing ${templatePath}`);
if (!fs.existsSync(cssPath)) throw new Error(`Missing ${cssPath}`);

const template = fs.readFileSync(templatePath, "utf8");
const css = fs.readFileSync(cssPath, "utf8");

if (!template.includes(marker)) throw new Error("CSS placeholder not found");
if (css.includes("]]>")) throw new Error("CSS contains a CDATA terminator");

const output = template.replace(marker, css);

if (output.includes(marker)) throw new Error("Unresolved CSS placeholder");
if (output.includes("tailwindcss/browser")) throw new Error("Development CDN leaked into production");

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, output, "utf8");
console.log(`Generated ${outputPath}`);
