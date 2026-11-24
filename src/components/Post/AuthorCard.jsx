import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

function AuthorCard({ author, showBio = false }) {
  const initials = author?.name
    ?.trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-9">
        <AvatarImage
          src={author?.avatarUrl}
          alt={author?.name || "Author"}
        />
        <AvatarFallback>{initials || "U"}</AvatarFallback>
      </Avatar>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">
          {author?.name || "Unknown user"}
        </p>

        {showBio && author?.bio && (
          <p className="line-clamp-1 text-xs text-muted-foreground">
            {author.bio}
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthorCard;