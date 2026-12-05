import type { Metadata } from "next";
import { CourseCard } from "@/components/cards/course-card";
import { EmptyState } from "@/components/sections/empty-state";
import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.pages.courses.title, description: site.pages.courses.description };

export default function CoursesPage() {
  return (
    <>
      <PageHeader title={site.pages.courses.title} intro={site.pages.courses.intro} />
      {site.courses.length === 0 ? <EmptyState /> : (
        <>
        <h2 className="sr-only">All courses</h2>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
          {site.courses.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
        </>
      )}
    </>
  );
}
