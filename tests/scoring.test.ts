import {
  detectFillerWords,
  calcWordsPerMinute,
  scoreLabel,
  scoreColor,
} from "@/lib/scoring";

describe("detectFillerWords", () => {
  it("detects single filler word", () => {
    const result = detectFillerWords("Um, I think this is good");
    expect(result["um"]).toBe(1);
  });

  it("detects multiple different fillers", () => {
    const result = detectFillerWords("Um like you know I basically did the thing");
    expect(result["um"]).toBe(1);
    expect(result["like"]).toBe(1);
    expect(result["you know"]).toBe(1);
    expect(result["basically"]).toBe(1);
  });

  it("counts repeated fillers correctly", () => {
    const result = detectFillerWords("um um um I said um four times");
    expect(result["um"]).toBe(4);
  });

  it("is case-insensitive", () => {
    const result = detectFillerWords("UM Like BASICALLY");
    expect(result["um"]).toBe(1);
    expect(result["like"]).toBe(1);
    expect(result["basically"]).toBe(1);
  });

  it("returns empty object for clean transcript", () => {
    const result = detectFillerWords("I designed a scalable REST API with caching.");
    expect(Object.keys(result).length).toBe(0);
  });

  it("handles empty string", () => {
    const result = detectFillerWords("");
    expect(Object.keys(result).length).toBe(0);
  });
});

describe("calcWordsPerMinute", () => {
  it("calculates WPM correctly", () => {
    // 60 words in 60 seconds = 60 wpm
    const words = Array(60).fill("word").join(" ");
    expect(calcWordsPerMinute(words, 60)).toBe(60);
  });

  it("returns 0 for zero duration", () => {
    expect(calcWordsPerMinute("hello world", 0)).toBe(0);
  });

  it("handles very short transcript", () => {
    expect(calcWordsPerMinute("hi", 10)).toBeGreaterThan(0);
  });
});

describe("scoreLabel", () => {
  it("labels 10 as Excellent", () => expect(scoreLabel(10)).toBe("Excellent"));
  it("labels 9 as Excellent", () => expect(scoreLabel(9)).toBe("Excellent"));
  it("labels 7 as Strong", () => expect(scoreLabel(7)).toBe("Strong"));
  it("labels 5 as Average", () => expect(scoreLabel(5)).toBe("Average"));
  it("labels 3 as Needs Work", () => expect(scoreLabel(3)).toBe("Needs Work"));
  it("labels 1 as Weak", () => expect(scoreLabel(1)).toBe("Weak"));
});

describe("scoreColor", () => {
  it("returns green for scores >= 7", () => {
    expect(scoreColor(7)).toContain("green");
    expect(scoreColor(10)).toContain("green");
  });

  it("returns yellow for scores 5-6", () => {
    expect(scoreColor(5)).toContain("yellow");
    expect(scoreColor(6)).toContain("yellow");
  });

  it("returns red for scores < 5", () => {
    expect(scoreColor(4)).toContain("red");
    expect(scoreColor(0)).toContain("red");
  });
});
