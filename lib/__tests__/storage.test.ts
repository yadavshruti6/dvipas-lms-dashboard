import {
  PROGRESS_STORAGE_KEY,
  parseStoredProgress,
  serializeProgress,
  seedProgress,
} from "@/lib/storage";

describe("progress storage helpers", () => {
  it("uses a versioned key", () => {
    expect(PROGRESS_STORAGE_KEY).toBe("dvipas-lms-progress-v1");
  });

  it("round-trips a completed set through serialize/parse", () => {
    const completed = new Set(["fs-1", "py-2"]);
    const parsed = parseStoredProgress(serializeProgress(completed));
    expect(parsed).toEqual(completed);
  });

  it("returns null when nothing is stored", () => {
    expect(parseStoredProgress(null)).toBeNull();
  });

  it("returns null for malformed JSON or a non-array payload", () => {
    expect(parseStoredProgress("not json")).toBeNull();
    expect(parseStoredProgress(JSON.stringify({ a: 1 }))).toBeNull();
    expect(parseStoredProgress(JSON.stringify("fs-1"))).toBeNull();
  });

  it("drops non-string entries instead of crashing", () => {
    expect(parseStoredProgress(JSON.stringify(["fs-1", 42, null]))).toEqual(
      new Set(["fs-1"]),
    );
  });

  it("seeds with the lessons flagged completedByDefault", () => {
    expect([...seedProgress()].sort()).toEqual(["fs-1", "fs-2", "py-1"]);
  });
});
