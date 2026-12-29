// Balanced brackets checker: one true/false verdict per input line.
// Only () [] {} count; every other character is ignored.
const fs = require("node:fs");

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");

const lines = text.split("\n");
if (lines[lines.length - 1] === "") lines.pop();

const closingFor = { "(": ")", "[": "]", "{": "}" };
const verdicts = [];

for (const line of lines) {
  const stack = [];
  let balanced = true;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(closingFor[ch]);
    } else if (ch === ")" || ch === "]" || ch === "}") {
      if (stack.pop() !== ch) {
        balanced = false;
        break;
      }
    }
  }
  if (balanced && stack.length !== 0) balanced = false;
  verdicts.push(balanced ? "true" : "false");
}

fs.writeFileSync(
  "/output/" + name.replace(/\.in$/, ".out"),
  verdicts.length === 0 ? "" : verdicts.join("\n") + "\n"
);
