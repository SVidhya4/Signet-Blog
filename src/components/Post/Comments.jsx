import Comment from "./Comment";
import CommentForm from "./CommentForm";

function Comments({
  comments = [],
  onSubmitComment,
  loading = false,
}) {
  return (
    <section className="mt-16 space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Discussion
          <span className="ml-2 text-muted-foreground">
            ({comments.length})
          </span>
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Share your thoughts and join the conversation.
        </p>
      </div>

      <CommentForm
        onSubmit={onSubmitComment}
        loading={loading}
      />

      <div className="divide-y">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <Comment
              key={comment.$id}
              comment={comment}
            />
          ))
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No comments yet. Be the first to share your thoughts!
          </p>
        )}
      </div>
    </section>
  );
}

export default Comments;