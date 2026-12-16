import { Link } from "react-router-dom";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { parseFeaturedImage } from "@/lib/imagePosition";

function PostCard({ title, excerpt, featuredImage, to }) {
  const { url: imageUrl, x, y } = parseFeaturedImage(featuredImage);

  const cardContent = (
    <Card className="relative mx-auto h-full w-full max-w-sm overflow-hidden pt-0 transition-colors hover:border-primary/50">
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {imageUrl && (
          <>
            <img
              src={imageUrl}
              alt={title || "Article cover"}
              style={{ objectPosition: `${x}% ${y}%` }}
              className="h-full w-full object-cover brightness-75 transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/25" />
          </>
        )}
      </div>

      <CardHeader>
        <CardAction />
        <CardTitle className="line-clamp-2">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{excerpt}</CardDescription>
      </CardHeader>
    </Card>
  );

  if (!to) return cardContent;

  return (
    <Link to={to} className="group block h-full">
      {cardContent}
    </Link>
  );
}

export default PostCard;