import { useEffect, useRef } from "react";
import { parseFeaturedImage } from "@/lib/imagePosition";
import PostAuthor from "./PostAuthor";
import PostMeta from "./PostMeta";

function PostHero({ post }) {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const { url: featuredImageUrl, x, y } = parseFeaturedImage(post.featuredImage);

  useEffect(() => {
    const updatePerspective = () => {
      if (!sectionRef.current || !imageRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();

      const progress = Math.min(
        Math.max(-rect.top / (rect.height * 0.85), 0),
        1,
      );

      const rotation = progress * 35;
      const scale = 1.25 - progress * 0.12;

      imageRef.current.style.transform = `
  perspective(750px)
  rotateX(${rotation}deg)
  scale(${scale})
`;
    };

    updatePerspective();

    window.addEventListener("scroll", updatePerspective, {
      passive: true,
    });

    window.addEventListener("resize", updatePerspective);

    return () => {
      window.removeEventListener("scroll", updatePerspective);
      window.removeEventListener("resize", updatePerspective);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
    >
      <div
        className="
  relative isolate
  h-110 sm:h-120 lg:h-115
  overflow-hidden rounded-2xl
  border border-white/15 bg-black
  shadow-[0_25px_70px_-25px_rgba(0,0,0,0.5)]
"
      >
        <div
          ref={imageRef}
          className="absolute inset-0 will-change-transform"
          style={{
  backgroundImage: featuredImageUrl ? `url("${featuredImageUrl}")` : undefined,
  backgroundSize: "cover",
  backgroundPosition: `${post.imagePositionX ?? x}% ${post.imagePositionY ?? y}%`,
  transformOrigin: "center top",
}}
        />

        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/15" />

        <div className="absolute left-6 top-6 z-10 sm:left-10 sm:top-10">
          {post.category && (
            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-sm">
              {post.category}
            </span>
          )}
        </div>

        {/* Article details */}
        <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/15 bg-black/20 p-6 backdrop-blur-[2px] sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            {/* Title and author */}
            <div className="max-w-2xl space-y-6">
              <div className="space-y-3">
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {post.title}
                </h1>

                {post.excerpt && (
                  <p className="max-w-xl text-base leading-7 text-white/80 sm:text-lg">
                    {post.excerpt}
                  </p>
                )}
              </div>

              <PostAuthor author={post.author} />
            </div>

            {/* Date, reading time and views */}
            <div className="shrink-0 rounded-xl border border-white/15 bg-black/35 p-4 backdrop-blur-md">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/55">
                Article details
              </p>

              <PostMeta
                createdAt={post.$createdAt}
                readingTime={post.readingTime}
                views={post.views}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PostHero;
