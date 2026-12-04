import { render, screen, fireEvent } from "@testing-library/react";
import CourseCard from "@/components/CourseCard";
import LessonItem from "@/components/LessonItem";
import { COURSES } from "@/lib/data";

describe("CourseCard", () => {
  const course = COURSES[0]; // Full-Stack Web Development with React & Node.js

  it("renders the course title, description and lesson count", () => {
    render(<CourseCard course={course} completed={new Set()} />);
    expect(screen.getByText(course.title)).toBeInTheDocument();
    expect(screen.getByText(course.description)).toBeInTheDocument();
    expect(screen.getByText("6 lessons · 3h 2m · Intermediate")).toBeInTheDocument();
  });

  it("shows 0% progress and the Not Started badge when nothing is done", () => {
    render(<CourseCard course={course} completed={new Set()} />);
    expect(screen.getByText("Not Started")).toBeInTheDocument();
    expect(screen.getByText("0%")).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: `${course.title} progress` }),
    ).toHaveAttribute("aria-valuenow", "0");
  });

  it("shows the correct progress and In Progress badge for partial completion", () => {
    render(<CourseCard course={course} completed={new Set(["fs-1", "fs-2", "fs-3"])} />);
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(screen.getByText("3 of 6 lessons completed")).toBeInTheDocument();
  });

  it("links to the course detail page", () => {
    render(<CourseCard course={course} completed={new Set()} />);
    const link = screen.getByRole("link", {
      name: new RegExp(course.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    });
    expect(link).toHaveAttribute("href", `/courses/${course.id}`);
  });
});

describe("LessonItem", () => {
  const lesson = COURSES[0].lessons[0];

  it("renders the lesson title and duration, unchecked by default", () => {
    render(
      <LessonItem lesson={lesson} index={0} completed={false} onToggle={jest.fn()} />,
    );
    expect(screen.getByText(lesson.title)).toBeInTheDocument();
    expect(screen.getByText("18 min")).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("calls onToggle with the lesson id when the checkbox is clicked", () => {
    const onToggle = jest.fn();
    render(
      <LessonItem lesson={lesson} index={0} completed={false} onToggle={onToggle} />,
    );
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledWith(lesson.id);
  });

  it("shows a checked box and Done badge when completed", () => {
    render(
      <LessonItem lesson={lesson} index={0} completed={true} onToggle={jest.fn()} />,
    );
    expect(screen.getByRole("checkbox")).toBeChecked();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});
