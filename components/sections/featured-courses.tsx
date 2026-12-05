import Link from "next/link";
import { CourseCard } from "@/components/cards/course-card";
import { site } from "@/content/site";
import { Section } from "./section";

export function FeaturedCourses() {
  const courses = site.courses.slice(0, 3);
  if (courses.length === 0) return null;
  return (
    <Section title={site.featured.coursesTitle} intro={site.featured.coursesIntro}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => <CourseCard key={c.slug} course={c} />)}
      </div>
      <Link href="/courses/" className="mt-6 inline-block font-medium text-primary underline-offset-4 hover:underline">All courses</Link>
    </Section>
  );
}
