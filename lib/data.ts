/**
 * Sample course catalogue for the Mini Learning Management Dashboard.
 *
 * NOTE: All courses and lessons below are fictional sample content created
 * for this take-home assignment. They are not real Dvipas courses and do
 * not describe any real person.
 */

export interface Lesson {
  id: string;
  title: string;
  /** Length of the lesson in minutes. */
  durationMinutes: number;
  /** Short summary shown on the course detail page. */
  summary: string;
  /** Lessons flagged here start out completed on a first visit. */
  completedByDefault?: boolean;
}

export type CourseCategory =
  | "Web Development"
  | "Programming"
  | "Computer Science"
  | "Design";

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  /** Tailwind gradient classes used for the self-contained thumbnail. */
  gradient: string;
  /** Key of the inline SVG icon rendered on the thumbnail. */
  icon: "code" | "terminal" | "brackets" | "pen";
  instructor: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  lessons: Lesson[];
}

export const COURSES: Course[] = [
  {
    id: "full-stack-react-node",
    title: "Full-Stack Web Development with React & Node.js",
    description:
      "Build modern web applications from front to back: React interfaces, REST APIs with Node.js and Express, and deployment.",
    category: "Web Development",
    gradient: "from-indigo-600 via-violet-600 to-purple-600",
    icon: "code",
    instructor: "Sample Instructor",
    level: "Intermediate",
    lessons: [
      {
        id: "fs-1",
        title: "Introduction to Full-Stack Development",
        durationMinutes: 18,
        summary: "How the frontend, backend and database fit together.",
        completedByDefault: true,
      },
      {
        id: "fs-2",
        title: "React Components and Props",
        durationMinutes: 32,
        summary: "Build reusable UI with components, props and composition.",
        completedByDefault: true,
      },
      {
        id: "fs-3",
        title: "State Management with Hooks",
        durationMinutes: 41,
        summary: "useState, useEffect and lifting state up the tree.",
      },
      {
        id: "fs-4",
        title: "Building a REST API with Node.js & Express",
        durationMinutes: 38,
        summary: "Routes, middleware and JSON responses on the server.",
      },
      {
        id: "fs-5",
        title: "Connecting to a Database",
        durationMinutes: 29,
        summary: "Persisting data and modelling it for a real app.",
      },
      {
        id: "fs-6",
        title: "Deploying Your Full-Stack App",
        durationMinutes: 24,
        summary: "Ship the finished project and keep it running.",
      },
    ],
  },
  {
    id: "python-beginners",
    title: "Python Programming for Beginners",
    description:
      "Start coding from zero: variables, control flow, functions and a small project you can show off.",
    category: "Programming",
    gradient: "from-emerald-600 via-teal-600 to-cyan-600",
    icon: "terminal",
    instructor: "Sample Instructor",
    level: "Beginner",
    lessons: [
      {
        id: "py-1",
        title: "Setting Up Python and Your First Program",
        durationMinutes: 15,
        summary: "Install Python and print your first line of code.",
        completedByDefault: true,
      },
      {
        id: "py-2",
        title: "Variables and Data Types",
        durationMinutes: 22,
        summary: "Numbers, strings, booleans and how Python stores values.",
      },
      {
        id: "py-3",
        title: "Control Flow: Conditionals and Loops",
        durationMinutes: 28,
        summary: "Make decisions and repeat work with if, for and while.",
      },
      {
        id: "py-4",
        title: "Functions and Modules",
        durationMinutes: 26,
        summary: "Organise code into reusable, testable pieces.",
      },
      {
        id: "py-5",
        title: "Working with Lists and Dictionaries",
        durationMinutes: 30,
        summary: "Python's core collections and when to use each one.",
      },
      {
        id: "py-6",
        title: "Mini Project: Build a To-Do App",
        durationMinutes: 45,
        summary: "Put everything together in a small command-line app.",
      },
    ],
  },
  {
    id: "dsa-javascript",
    title: "Data Structures & Algorithms in JavaScript",
    description:
      "Master the fundamentals behind technical interviews: Big-O, linked lists, trees and sorting, all in JavaScript.",
    category: "Computer Science",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    icon: "brackets",
    instructor: "Sample Instructor",
    level: "Intermediate",
    lessons: [
      {
        id: "dsa-1",
        title: "Big-O Notation and Complexity",
        durationMinutes: 20,
        summary: "Measure how fast your code really is.",
      },
      {
        id: "dsa-2",
        title: "Arrays and Strings",
        durationMinutes: 27,
        summary: "Two pointers, sliding windows and common patterns.",
      },
      {
        id: "dsa-3",
        title: "Linked Lists",
        durationMinutes: 31,
        summary: "Singly and doubly linked lists, insertion and deletion.",
      },
      {
        id: "dsa-4",
        title: "Stacks and Queues",
        durationMinutes: 24,
        summary: "LIFO and FIFO structures and where they show up.",
      },
      {
        id: "dsa-5",
        title: "Trees and Binary Search",
        durationMinutes: 36,
        summary: "Traversals, BSTs and searching in logarithmic time.",
      },
      {
        id: "dsa-6",
        title: "Sorting Algorithms",
        durationMinutes: 33,
        summary: "Merge sort, quick sort and how to compare them.",
      },
    ],
  },
  {
    id: "ui-ux-fundamentals",
    title: "UI/UX Design Fundamentals",
    description:
      "Learn to design interfaces people enjoy using: design thinking, wireframes, colour, typography and prototyping.",
    category: "Design",
    gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    icon: "pen",
    instructor: "Sample Instructor",
    level: "Beginner",
    lessons: [
      {
        id: "ux-1",
        title: "What Is UX Design?",
        durationMinutes: 16,
        summary: "The design process and why user needs come first.",
      },
      {
        id: "ux-2",
        title: "Design Thinking in Practice",
        durationMinutes: 23,
        summary: "Empathise, define, ideate, prototype and test.",
      },
      {
        id: "ux-3",
        title: "Wireframing and Layout",
        durationMinutes: 25,
        summary: "Sketch screens before a single pixel is styled.",
      },
      {
        id: "ux-4",
        title: "Colour and Typography",
        durationMinutes: 21,
        summary: "Build a visual system that is readable and consistent.",
      },
      {
        id: "ux-5",
        title: "Prototyping in Figma",
        durationMinutes: 34,
        summary: "Turn static frames into a clickable prototype.",
      },
      {
        id: "ux-6",
        title: "Usability Testing Basics",
        durationMinutes: 19,
        summary: "Watch real users and learn from what they do.",
      },
    ],
  },
];

export const CATEGORIES: CourseCategory[] = [
  "Web Development",
  "Programming",
  "Computer Science",
  "Design",
];

/** Lesson ids that start out completed on a first visit (seed data). */
export const DEFAULT_COMPLETED_LESSON_IDS: string[] = COURSES.flatMap(
  (course) =>
    course.lessons
      .filter((lesson) => lesson.completedByDefault)
      .map((lesson) => lesson.id),
);

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((course) => course.id === id);
}
