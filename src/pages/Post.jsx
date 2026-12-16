import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import postService from "@/appwrite/post";
import PostHero from "@/components/Post/PostHero";
import PostContent from "@/components/Post/PostContent";
import TableOfContents from "@/components/Post/TableOfContents";
import PostActions from "@/components/Post/PostActions";
import AuthorCard from "@/components/Post/AuthorCard";
import Comments from "@/components/Post/Comments";

function Post() {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const navigate = useNavigate();

  const id = useParams().id;
  const slug = useParams().slug;

  const {
    data: post,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: () => postService.getPost(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (post && post.slug !== slug) {
      navigate(`/post/${id}/${post.slug}`, {
        replace: true,
      });
    }
  }, [post, slug, id,]);

  if (isPending) {
    return <div>Loading post...</div>;
  }

  if (isError) {
    console.error("Error fetching post:", error);
    return <div>Unable to load this post.</div>;
  }

  if (!post || post.status !== "public") {
    return <div>Post not found.</div>;
  }

  if (post.slug !== slug) {
    return <div>Loading post...</div>;
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <PostHero post={post} />

      <section className="mx-auto mt-12 max-w-6xl">
        <div className="mb-12 border-t border-border" />

        {/* Article and TOC */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          <div className="min-w-0">
            <PostContent content={post.content} />
          </div>

          <aside className="order-first self-start lg:order-last">
            <div className="rounded-xl border border-border p-5 lg:sticky lg:top-24">
              <TableOfContents headings={post.headings || []} />
            </div>
          </aside>
        </div>

        {/* Everything below is outside the sticky grid */}
        <div className="mt-12">
          <PostActions
            liked={liked}
            bookmarked={bookmarked}
            likes={(post.likes ?? 0) + (liked ? 1 : 0)}
            onLike={() => setLiked((prev) => !prev)}
            onBookmark={() => setBookmarked((prev) => !prev)}
          />
        </div>

        <section className="mt-12 rounded-xl border border-border p-6 sm:p-8">
          <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            About the author
          </p>

          <AuthorCard author={post.author} showBio />
        </section>

        <Comments
          comments={[]}
          onSubmitComment={async (content) => {
            console.log("Comment submitted:", content);
          }}
        />
      </section>
    </main>
  );
}

export default Post;
