
import Header from "../components/Header/Header"
import Footer from "../components/Footer/Footer"
import { Outlet } from "react-router-dom"

function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />

      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

export default MainLayout