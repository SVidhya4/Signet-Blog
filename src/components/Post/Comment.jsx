import AuthorCard from "./AuthorCard";

function Comment({ comment }) {
  const formattedDate = new Date(
    comment.$createdAt
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex gap-4 py-5">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <AuthorCard author={comment.author} />

          <span className="text-xs text-muted-foreground">
            {formattedDate}
          </span>
        </div>

        <p className="whitespace-pre-wrap text-sm leading-7 text-foreground">
          {comment.content}
        </p>
      </div>
    </div>
  );
}

export default Comment;