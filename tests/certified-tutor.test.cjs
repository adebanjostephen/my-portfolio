const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

test("Certified Tutor renders the required copy, stacked media, and native controls", () => {
  const componentPath = path.join(root, "src/components/CertifiedTutor.tsx");
  assert.ok(fs.existsSync(componentPath), "CertifiedTutor.tsx should exist");

  const source = fs.readFileSync(componentPath, "utf8");
  const normalized = source.replace(/\s+/g, " ");

  assert.ok(normalized.includes(">Teaching</p>"));
  assert.ok(normalized.includes("Certified Tutor"));
  assert.match(
    normalized,
    /I Teach Machine Learning, from fundamentals to Advanced Nueral Network aquired about 3 students and engage schools in tutorial session\./,
  );
  assert.match(source, /flex flex-col/);
  assert.match(source, /<video\b[^>]*\bcontrols\b[^>]*\bpreload="metadata"/);
  assert.match(source, /rounded-md/);
  assert.match(source, /\/video\/certified_tutor_video\.mp4/);
});

test("Project mounts CertifiedTutor below the certificate", () => {
  const projectPath = path.join(root, "src/components/Project.tsx");
  const source = fs.readFileSync(projectPath, "utf8");

  const certificateIndex = source.indexOf("deeplearning_certificate.jpg");
  const tutorIndex = source.indexOf("<CertifiedTutor");

  assert.ok(certificateIndex >= 0, "certificate should remain in Project");
  assert.ok(tutorIndex > certificateIndex, "CertifiedTutor should render below the certificate");
});
