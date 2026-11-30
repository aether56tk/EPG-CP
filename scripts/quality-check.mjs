import fs from "node:fs";
import vm from "node:vm";

const fail = (message) => {
  console.error(\`FAIL: \${message}\`);
  process.exitCode = 1;
};
const pass = (message) => console.log(\`PASS: \${message}\`);

const requiredFiles = [
  "README.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "ROADMAP.md",
  "CITATION.cff",
  "docs/VALIDATION_PROTOCOL.md",
  "docs/DATA_DICTIONARY.md",
  "index.html",
  "workspace.html"
];

for (const file of requiredFiles) {
  if (fs.existsSync(file)) pass(\`required file exists: \${file}\`);
  else fail(\`missing required file: \${file}\`);
}

const read = (file) => fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
const readme = read("README.md");
for (const phrase of [
  "not a medical device",
  "clinically validated assessment tool",
  "manually controlled or simulated",
  "Bluetooth",
  "CONTRIBUTING.md",
  "SECURITY.md"
]) {
  if (readme.toLowerCase().includes(phrase.toLowerCase())) pass(\`README documents: \${phrase}\`);
  else fail(\`README should explicitly document: \${phrase}\`);
}

const workspace = read("workspace.html");
const inlineScripts = [...workspace.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1])
  .filter((source) => source.trim());

if (!inlineScripts.length) {
  fail("workspace.html contains no inline JavaScript to syntax-check");
} else {
  for (let i = 0; i < inlineScripts.length; i++) {
    try {
      new vm.Script(inlineScripts[i], { filename: \`workspace-inline-\${i + 1}.js\` });
      pass(\`workspace inline JavaScript \${i + 1} parses\`);
    } catch (error) {
      fail(\`workspace inline JavaScript \${i + 1}: \${error.message}\`);
    }
  }
}

for (const marker of ["function newParticipant()", "function newSession()", "function importCSV(", "function generateReport()"]) {
  if (workspace.includes(marker)) pass(\`core workflow present: \${marker}\`);
  else fail(\`core workflow missing: \${marker}\`);
}

if (process.exitCode) process.exit(process.exitCode);
console.log("\nEPG-CP static quality checks completed.");
