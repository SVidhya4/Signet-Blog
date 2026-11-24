import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function CommentForm({ onSubmit, loading = false }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent || loading) return;

    await onSubmit(trimmedContent);
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        placeholder="Share your thoughts..."
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={4}
        maxLength={2000}
        disabled={loading}
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {content.length}/2000
        </span>

        <Button
          type="submit"
          disabled={!content.trim() || loading}
        >
          {loading ? "Posting..." : "Post comment"}
        </Button>
      </div>
    </form>
  );
}

export default CommentForm;