import fs from "node:fs";

const file = "build/sacchazine.xml";
if (!fs.existsSync(file)) throw new Error("Build output is missing");

const xml = fs.readFileSync(file, "utf8");
if (xml.includes("__SACCHAZINE_CSS__")) throw new Error("Unresolved CSS marker");
if (xml.includes("tailwindcss/browser")) throw new Error("Tailwind Browser CDN found in production XML");
if (!xml.includes("<b:skin><![CDATA[")) throw new Error("Blogger skin block not found");

const widgetIds = [...xml.matchAll(/<b:widget\b[^>]*\bid=['"]([^'"]+)['"]/g)].map(m => m[1]);
const sectionIds = [...xml.matchAll(/<b:section\b[^>]*\bid=['"]([^'"]+)['"]/g)].map(m => m[1]);

function duplicates(values) {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

const duplicateWidgets = duplicates(widgetIds);
const duplicateSections = duplicates(sectionIds);

if (duplicateWidgets.length) throw new Error(`Duplicate widget IDs: ${duplicateWidgets.join(", ")}`);
if (duplicateSections.length) throw new Error(`Duplicate section IDs: ${duplicateSections.join(", ")}`);

console.log(`Basic checks passed. Widgets: ${widgetIds.length}; sections: ${sectionIds.length}.`);
console.log("Run xmllint --noout build/sacchazine.xml and upload to a test Blogger blog for platform validation.");
