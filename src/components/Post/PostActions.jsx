
import { useState } from "react";
import { Heart, Bookmark, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "@/lib/toast";

function PostActions({
  liked = false,
  bookmarked = false,
  likes = 0,
  onLike,
  onBookmark,
}) {
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    if (isSharing) return;

    setIsSharing(true);

    try {
      const shareData = {
        title: document.title,
        url: window.location.href,
      };

      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Link copied to clipboard!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share article:", error);
        toast.error("Unable to share or copy link.");
      }
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="flex items-center justify-between border-y py-4">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onLike}
          aria-label={liked ? "Unlike article" : "Like article"}
        >
          <Heart
            className={`size-5 ${
              liked ? "fill-red-500 text-red-500" : ""
            }`}
          />
          <span>{likes}</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onBookmark}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark article"}
        >
          <Bookmark
            className={`size-5 ${
              bookmarked ? "fill-current" : ""
            }`}
          />
        </Button>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={handleShare}
        disabled={isSharing}
      >
        <Share2 className="mr-2 size-4" />
        Share
      </Button>
    </div>
  );
}

export default PostActions;