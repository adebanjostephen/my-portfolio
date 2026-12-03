const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

test("Social Proof card clips the decorative number at its boundary", () => {
  const componentPath = path.join(root, "src/components/SocialProof.tsx");
  const source = fs.readFileSync(componentPath, "utf8");

  assert.match(
    source,
    /<div className="[^"]*\brelative\b[^"]*\bgroup\b[^"]*\boverflow-hidden\b[^"]*">/,
  );
});
