import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export const Layout = () => {
  return (
    <div className="h-[150vh] bg-cream">
      <Navbar />
      <main className="pt-24">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
