import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function PostCard({
    title,
    excerpt,
    featuredImage,
}) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={featuredImage}
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
        <CardAction>
        </CardAction>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {excerpt}
        </CardDescription>
      </CardHeader>
    </Card>
  )
}


export default PostCard;