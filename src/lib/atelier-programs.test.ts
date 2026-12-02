import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { atelierPrograms } from "./atelier-programs";

describe("Mensché English Atelier monthly tuition", () => {
  it("sets Basic English Skills at USD 100 per month", () => {
    const basicSkills = atelierPrograms.find((program) => program.name === "Basic English Skills");

    assert.equal(basicSkills?.priceUsd, 100);
  });

  it("sets Advanced English Skills at USD 130 per month", () => {
    const advancedSkills = atelierPrograms.find((program) => program.name === "Advanced English Skills");

    assert.equal(advancedSkills?.priceUsd, 130);
  });
});