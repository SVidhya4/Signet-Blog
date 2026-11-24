import parse from "html-react-parser";
import DOMPurify from "dompurify";

function PostContent({ content }) {
  const cleanHTML = DOMPurify.sanitize(content, {
    FORBID_ATTR: ["style"],
  });

  return (
    <article className="post-content">
      {parse(cleanHTML)}
    </article>
  );
}

export default PostContent;