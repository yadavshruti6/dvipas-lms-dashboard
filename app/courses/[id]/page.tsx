import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSES, getCourseById } from "@/lib/data";
import CourseDetailPage from "./CourseDetailPage";

export function generateStaticParams() {
  return COURSES.map((course) => ({ id: course.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getCourseById(id);
  return {
    title: course
      ? `${course.title} — Mini LMS`
      : "Course not found — Mini LMS",
    description: course?.description,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) notFound();
  return <CourseDetailPage courseId={course.id} />;
}
