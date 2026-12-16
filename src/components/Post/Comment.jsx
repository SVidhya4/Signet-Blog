import AuthorCard from "./AuthorCard";

function formatCommentDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function Comment({ comment }) {
  const formattedDate = formatCommentDate(comment?.$createdAt);

  return (
    <div className="flex gap-4 py-5">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <AuthorCard author={comment.author} />

          {formattedDate && (
            <span className="text-xs text-muted-foreground">
              {formattedDate}
            </span>
          )}
        </div>

        <p className="whitespace-pre-wrap text-sm leading-7 text-foreground">
          {comment.content}
        </p>
      </div>
    </div>
  );
}

export default Comment;