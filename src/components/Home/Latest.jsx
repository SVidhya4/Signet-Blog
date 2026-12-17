import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { postService } from "@/appwrite/post";
import PostCard from "@/components/Post/PostCard";

function Latest() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchLatestPosts = async () => {
      try {
        const response = await postService.getLatestPosts();

        if (isMounted) {
          setPosts(response.rows);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load the latest articles.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchLatestPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="latest" className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              The reading list
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Latest stories
            </h2>

            <p className="mt-3 text-muted-foreground">
              Fresh perspectives and ideas from our writers.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-muted-foreground"
          >
            View all articles
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {loading && (
          <p className="py-12 text-center text-muted-foreground">
            Loading articles...
          </p>
        )}

        {!loading && error && (
          <p className="py-12 text-center text-destructive">{error}</p>
        )}

        {!loading && !error && posts.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            No articles have been published yet. Check back soon!
          </p>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {
            posts.slice(0, 6).map((post) => (
              <PostCard key={post.$id} {...post} to={`/post/${post.$id}/${post.slug}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Latest;
