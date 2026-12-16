import { Clock3, Eye, CalendarDays } from "lucide-react";

function formatPostDate(value) {
  if (!value) return "Draft";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unpublished";

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function PostMeta({ createdAt, readingTime = 0, views = 0 }) {
  const formattedDate = formatPostDate(createdAt);

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/80">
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