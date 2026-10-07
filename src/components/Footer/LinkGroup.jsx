import { Link } from "react-router-dom";

function LinkGroup({ title, links }) {
  return (
    <div>
      <h2 className="mb-6 text-sm font-semibold uppercase text-foreground">
        {title}
      </h2>

      <ul className="space-y-4 text-sm font-medium text-muted-foreground">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              to={link.to}
              className="transition-colors hover:text-foreground hover:underline"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LinkGroup;