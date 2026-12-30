import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo.svg";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const links = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Cart", path: "/cart" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, isLoading, login, register, logout } =
    useAuth();
  const { count } = useCart();
  const isHome = location.pathname === links[0].path;
  const navBg = isHome ? "backdrop-blur-[2px]" : "bg-cream dark:bg-page";
  const textColor = isHome ? "text-white" : "text-ink";

  return (
    <nav
      className={`fixed top-0 z-50 w-full shadow-sm ${navBg} dark:shadow-lg`}
    >
      <div className="mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link to="/" className="ml-20">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </Link>

        {/* Nav Links */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `font-sans ${textColor} hover:opacity-80 transition-colors duration-200 dark:hover:text-white/80 cursor-pointer ${
                  isActive && link.path !== "/"
                    ? "border-b-2 border-gold dark:border-navy"
                    : ""
                }`
              }
            >
              {link.name}
              {link.path === "/cart" && count > 0 && (
                <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-white">
                  {count}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right side: Login, Register, Theme */}
        <div className="flex items-center mr-20 gap-4">
          {/* wait for keycloak to load before showing login/register buttons, so the buttons don't flash on page load */}
          {!isLoading &&
            (isAuthenticated ? (
              <>
                <span className={`font-sans ${textColor} text-ink`}>
                  Hi, {user?.username}
                </span>
                <button
                  onClick={logout}
                  className={
                    "bg-gold text-white px-4 py-2.5 rounded-full font-sans text-sm hover:bg-gold/80 transition-colors duration-200 dark:bg-navy dark:hover:bg-navy/80 cursor-pointer"
                  }
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => login()}
                  className={`font-sans ${textColor} hover:opacity-80 transition-all duration-200 dark:hover:text-white/80 cursor-pointer`}
                >
                  Login
                </button>
                <button
                  onClick={register}
                  className="bg-gold text-white px-4 py-2.5 rounded-full font-sans text-sm hover:bg-gold/80 transition-colors duration-200 dark:bg-navy dark:hover:bg-navy/80 cursor-pointer"
                >
                  Register
                </button>
              </>
            ))}

          {/* Divider */}
          <div className="w-px h-8 bg-gray-300"></div>

          {/* Theme Icon */}
          <label htmlFor="theme-switch" className="switch">
            <input
              id="theme-switch"
              type="checkbox"
              checked={theme === "light"}
              onChange={toggleTheme}
            />
            <span className="slider" />
            <span className="decoration" />
          </label>
        </div>
      </div>
    </nav>
  );
}
