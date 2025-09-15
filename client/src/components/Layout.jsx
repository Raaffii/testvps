import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

const Layout = () => {
  return (
    <div className="min-h-screen w-auto">
      <Navbar />

      <main className="max-w-auto mx-auto px-4 py-2">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
