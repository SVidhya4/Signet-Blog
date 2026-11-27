
import Footer from "../components/Footer/Footer"
import { Outlet } from "react-router-dom"

function PostLayout() {
  return (
    <div className="flex min-h-svh flex-col">

      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

export default PostLayout