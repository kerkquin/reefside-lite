import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Course } from "@/content/schema";
import { formatPrice } from "@/lib/format";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <Badge variant="secondary" className="w-fit">{course.level}</Badge>
        <CardTitle className="break-words text-lg"><h3>{course.name}</h3></CardTitle>
        <CardDescription>{course.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {course.includes.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto flex justify-between text-sm">
        <span>{course.days} {course.days === 1 ? "day" : "days"}</span>
        <span className="font-semibold text-primary">{formatPrice(course.priceUsd)}</span>
      </CardFooter>
    </Card>
  );
}
