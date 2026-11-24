
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock3, Eye } from "lucide-react";

function PostMeta({ author, createdAt, readingTime = 0, views }) {
  const formattedDate = new Date(createdAt).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  const initials = author?.name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-4">
      <div className="flex items-center gap-3">
        <Avatar className="size-11">
          <AvatarImage src={author?.avatarUrl} alt={author?.name} />
          <AvatarFallback>{initials || "U"}</AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold">
            {author?.name || "Unknown author"}
          </span>
          <span className="text-xs text-muted-foreground">
            {formattedDate}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-5 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <Clock3 className="size-4" />
          {readingTime} min read
        </span>

        <span className="flex items-center gap-2">
          <Eye className="size-4" />
          {views} views
        </span>
      </div>
    </div>
  );
}

export default PostMeta;
