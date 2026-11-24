
import { useEffect, useState } from "react";
import { List } from "lucide-react";

function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top -
              b.boundingClientRect.top
          );

        if (visible.length) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-100px 0px -70% 0px",
      }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav aria-label="Table of contents" className="lg:sticky lg:top-24">
      <details open className="group rounded-lg border p-4 lg:border-0 lg:p-0">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-semibold lg:cursor-default">
          <span className="flex items-center gap-2">
            <List className="size-4" />
            On this page
          </span>
          <span className="text-muted-foreground lg:hidden">
            +
          </span>
        </summary>

        <ul className="mt-4 space-y-3">
          {headings.map((heading) => (
            <li
              key={heading.id}
              className={heading.level === 3 ? "pl-4" : ""}
            >
              <a
                href={`#${heading.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById(heading.id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className={`block text-sm transition-colors ${
                  activeId === heading.id
                    ? "font-semibold text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

export default TableOfContents;
