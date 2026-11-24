
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

function PostAuthor({ author }) {
  const initials = author?.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-11">
        <AvatarImage
          src={author?.avatarUrl}
          alt={author?.name || "Author"}
        />
        <AvatarFallback>
          {initials || "U"}
        </AvatarFallback>
      </Avatar>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold">
          {author?.name || "Unknown author"}
        </span>
      </div>
    </div>
  );
}

export default PostAuthor;

{/* <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
  <PostAuthor author={post.author} />

  <PostMeta
    createdAt={post.$createdAt}
    readingTime={readingTime}
    views={post.views}
  />
</div> */}