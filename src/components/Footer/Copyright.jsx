import { Link } from "react-router-dom";

function Copyright() {
  return (
    <span className="text-sm text-body sm:text-center">
      © 2023{" "}
      <Link to="/" className="hover:underline">
        Signet™
      </Link>
      . All Rights Reserved.
    </span>
  );
}

export default Copyright;
