import { Link, NavLink, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import logo from "../assets/logo.svg";
import { useState } from "react";

const links = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Cart", path: "/cart" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  const [isDark, setDark] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const navBg = isHome ? "bg-transparent" : "bg-cream";
  const textColor = isHome ? "text-white" : "text-navy"; // change white later tocream

  return (
    <nav className={`fixed top-0 z-50 w-full shadow-sm ${navBg}`}>
      <div className="mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link to="/" className="ml-20">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `font-sans ${textColor} hover:text-gold transition-colors duration-200 ${
                  isActive ? "border-b-2 border-gold" : ""
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right side: Login, Register, Theme */}
        <div className="flex items-center mr-20 gap-4">
          <Link
            to="/login"
            className={`font-sans ${textColor} hover:text-gold transition-colors duration-200`}
          >
            Login
          </Link>
          <Link
            to="/register"
            className={
              "bg-gold text-white px-4 py-2.5 rounded-full font-sans text-sm hover:bg-navy transition-colors duration-200"
            }
          >
            Register
          </Link>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-300"></div>

          {/* Theme Icon */}
          <button onClick={() => setDark(!isDark)}>
            {isDark ? (
              <Moon size={30} className="text-navy" fill="currentColor" />
            ) : (
              <Sun size={30} className="text-gold" fill="currentColor" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
