import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const Layout = () => {
  return (
    <main className="relative flex flex-1 flex-col bg-gray-50 min-h-screen">
      <Navbar />
      <div className="w-full min-h-screen pt-20">
        <Outlet />
      </div>
    </main>
  );
};

export default Layout;
