import {
  courseProgress,
  courseStatus,
  overallStats,
  filterCourses,
  formatDuration,
  totalDurationMinutes,
} from "@/lib/progress";
import { COURSES, type Course } from "@/lib/data";

function makeCourse(overrides: Partial<Course> = {}): Course {
  return {
    id: "test-course",
    title: "Test Course",
    description: "A course used only in tests.",
    category: "Programming",
    gradient: "from-slate-500 to-slate-700",
    icon: "code",
    instructor: "Test Instructor",
    level: "Beginner",
    lessons: [
      { id: "l1", title: "Lesson One", durationMinutes: 10, summary: "One" },
      { id: "l2", title: "Lesson Two", durationMinutes: 20, summary: "Two" },
      { id: "l3", title: "Lesson Three", durationMinutes: 30, summary: "Three" },
      { id: "l4", title: "Lesson Four", durationMinutes: 40, summary: "Four" },
    ],
    ...overrides,
  };
}

describe("courseProgress", () => {
  const course = makeCourse();

  it("returns 0 when nothing is completed", () => {
    expect(courseProgress(course, new Set())).toBe(0);
  });

  it("returns 100 when every lesson is completed", () => {
    expect(courseProgress(course, new Set(["l1", "l2", "l3", "l4"]))).toBe(100);
  });

  it("returns the rounded percentage for partial completion", () => {
    // 1 of 4 = 25%
    expect(courseProgress(course, new Set(["l2"]))).toBe(25);
    // 3 of 4 = 75%
    expect(courseProgress(course, new Set(["l1", "l3", "l4"]))).toBe(75);
  });

  it("rounds to the nearest whole number (1 of 3 = 33%)", () => {
    const three = makeCourse({ lessons: course.lessons.slice(0, 3) });
    expect(courseProgress(three, new Set(["l1"]))).toBe(33);
  });

  it("returns 0 for a course with no lessons", () => {
    expect(courseProgress(makeCourse({ lessons: [] }), new Set(["l1"]))).toBe(0);
  });

  it("ignores completed ids that do not belong to the course", () => {
    expect(courseProgress(course, new Set(["other-1", "other-2"]))).toBe(0);
  });
});

describe("courseStatus", () => {
  const course = makeCourse();

  it("is not-started at 0%", () => {
    expect(courseStatus(course, new Set())).toBe("not-started");
  });

  it("is in-progress for partial completion", () => {
    expect(courseStatus(course, new Set(["l1"]))).toBe("in-progress");
  });

  it("is completed at 100%", () => {
    expect(courseStatus(course, new Set(["l1", "l2", "l3", "l4"]))).toBe(
      "completed",
    );
  });
});

describe("overallStats", () => {
  it("aggregates across courses and computes the overall percentage", () => {
    const stats = overallStats(COURSES, new Set(["fs-1", "fs-2", "py-1"]));
    expect(stats.enrolledCourses).toBe(4);
    expect(stats.totalLessons).toBe(24);
    expect(stats.completedLessons).toBe(3);
    expect(stats.pendingLessons).toBe(21);
    // 3 / 24 = 12.5% -> rounds to 13
    expect(stats.overallCompletion).toBe(13);
  });

  it("returns zeros for an empty catalogue", () => {
    expect(overallStats([], new Set())).toEqual({
      enrolledCourses: 0,
      totalLessons: 0,
      completedLessons: 0,
      pendingLessons: 0,
      overallCompletion: 0,
    });
  });
});

describe("filterCourses", () => {
  const completed = new Set(["l1"]);

  it("matches by title and description text, case-insensitively", () => {
    const byTitle = filterCourses(COURSES, completed, {
      query: "PYTHON",
      category: "all",
      status: "all",
    });
    expect(byTitle.map((c) => c.id)).toEqual(["python-beginners"]);

    const byDescription = filterCourses(COURSES, completed, {
      query: "technical interviews",
      category: "all",
      status: "all",
    });
    expect(byDescription.map((c) => c.id)).toEqual(["dsa-javascript"]);
  });

  it("filters by category", () => {
    const design = filterCourses(COURSES, completed, {
      query: "",
      category: "Design",
      status: "all",
    });
    expect(design.map((c) => c.id)).toEqual(["ui-ux-fundamentals"]);
  });

  it("filters by completion status", () => {
    // Seed: fs-1, fs-2, py-1 completed -> full-stack + python are in-progress,
    // the other two are not started.
    const seed = new Set(["fs-1", "fs-2", "py-1"]);
    const inProgress = filterCourses(COURSES, seed, {
      query: "",
      category: "all",
      status: "in-progress",
    });
    expect(inProgress.map((c) => c.id).sort()).toEqual([
      "full-stack-react-node",
      "python-beginners",
    ]);
    const notStarted = filterCourses(COURSES, seed, {
      query: "",
      category: "all",
      status: "not-started",
    });
    expect(notStarted.map((c) => c.id).sort()).toEqual([
      "dsa-javascript",
      "ui-ux-fundamentals",
    ]);
    const completedFilter = filterCourses(COURSES, seed, {
      query: "",
      category: "all",
      status: "completed",
    });
    expect(completedFilter).toEqual([]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(
      filterCourses(COURSES, completed, {
        query: "zzz-no-such-course",
        category: "all",
        status: "all",
      }),
    ).toEqual([]);
  });
});

describe("duration helpers", () => {
  it("sums lesson durations", () => {
    expect(totalDurationMinutes(makeCourse())).toBe(100);
  });

  it("formats minutes as hours/minutes", () => {
    expect(formatDuration(45)).toBe("45 min");
    expect(formatDuration(60)).toBe("1h");
    expect(formatDuration(100)).toBe("1h 40m");
  });
});
