import { Clock3, Eye, CalendarDays } from "lucide-react";

function PostMeta({ createdAt, readingTime = 0, views }) {
  const formattedDate = new Date(createdAt).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
      <span className="flex items-center gap-2">
        <CalendarDays className="size-4" />
        {formattedDate}
      </span>

      <span className="flex items-center gap-2">
        <Clock3 className="size-4" />
        {readingTime} min read
      </span>

      <span className="flex items-center gap-2">
        <Eye className="size-4" />
        {views} views
      </span>
    </div>
  );
}

export default PostMeta;