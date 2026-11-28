import { getRandomQuestion, getAvailableRoles, QUESTIONS } from "@/lib/questions";

describe("getRandomQuestion", () => {
  it("returns a question object with required fields", () => {
    const q = getRandomQuestion("General");
    expect(q).toHaveProperty("id");
    expect(q).toHaveProperty("text");
    expect(q).toHaveProperty("role");
    expect(q).toHaveProperty("difficulty");
  });

  it("returns a question for Software Engineer role", () => {
    const q = getRandomQuestion("Software Engineer");
    expect(["Software Engineer", "General"]).toContain(q.role);
  });

  it("falls back gracefully for any role", () => {
    // Should not throw for any supported role
    expect(() => getRandomQuestion("Product Manager")).not.toThrow();
    expect(() => getRandomQuestion("Data Scientist")).not.toThrow();
  });

  it("returns different questions over multiple calls (probabilistic)", () => {
    const results = new Set(Array.from({ length: 20 }, () => getRandomQuestion().id));
    // With 20 calls across the full bank, we'd expect at least 2 unique questions
    expect(results.size).toBeGreaterThan(1);
  });
});

describe("getAvailableRoles", () => {
  it("returns an array of roles", () => {
    const roles = getAvailableRoles();
    expect(Array.isArray(roles)).toBe(true);
    expect(roles.length).toBeGreaterThan(0);
  });

  it("includes General and Software Engineer", () => {
    const roles = getAvailableRoles();
    expect(roles).toContain("General");
    expect(roles).toContain("Software Engineer");
  });

  it("has no duplicate roles", () => {
    const roles = getAvailableRoles();
    expect(roles.length).toBe(new Set(roles).size);
  });
});

describe("QUESTIONS bank", () => {
  it("has at least 10 questions", () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(10);
  });

  it("all questions have valid difficulty (1, 2, or 3)", () => {
    QUESTIONS.forEach((q) => {
      expect([1, 2, 3]).toContain(q.difficulty);
    });
  });

  it("all question IDs are unique", () => {
    const ids = QUESTIONS.map((q) => q.id);
    expect(ids.length).toBe(new Set(ids).size);
  });
});
