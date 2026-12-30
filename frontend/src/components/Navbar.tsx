import logo from "../assets/logo.svg";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { useLocation, Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { getOrders } from "../services/api/orders";
import { useQuery } from "@tanstack/react-query";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = location.pathname === "/";

  // On Home the bar is see-through, but never while the mobile menu is open
  const overHero = isHome && !menuOpen;
  const navBg = overHero ? "backdrop-blur-[2px]" : "bg-cream dark:bg-page";
  const textColor = overHero ? "text-white" : "text-ink";

  // Close the mobile menu when the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const cartBadge = (path: string) =>
    path === "/cart" && count > 0 ? (
      <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-white">
        {count}
      </span>
    ) : null;

  const ordersQuery = useQuery({
    queryKey: ["my-orders"],
    queryFn: getOrders,
    enabled: isAuthenticated,
  });

  const hasOrders =
    !ordersQuery.isLoading && (ordersQuery.data?.length ?? 0) > 0;

  return (
    <nav
      className={`fixed top-0 z-50 w-full shadow-sm ${navBg} dark:shadow-lg`}
    >
      <div className="mx-auto flex items-center justify-between px-6 py-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 xl:px-16">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src={logo} alt="BookHaven" className="h-10 w-auto" />
        </Link>

        {/* Desktop links (laptops and up) */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `whitespace-nowrap font-sans ${textColor} cursor-pointer transition-opacity duration-200 hover:opacity-80 dark:hover:text-white/80 ${
                  isActive && link.path !== "/"
                    ? "border-b-2 border-gold dark:border-navy"
                    : ""
                }`
              }
            >
              {link.name}
              {cartBadge(link.path)}
            </NavLink>
          ))}
          {hasOrders && (
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `whitespace-nowrap font-sans ${textColor} transition-opacity duration-200 hover:opacity-80 ${
                  isActive ? "border-b-2 border-gold dark:border-navy" : ""
                }`
              }
            >
              Orders
            </NavLink>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center justify-end gap-4">
          {/* Wait for Keycloak so the buttons don't flash on page load */}
          {!isLoading && (
            <div className="hidden items-center gap-4 lg:flex">
              {isAuthenticated ? (
                <>
                  <span
                    className={`hidden max-w-32 truncate font-sans xl:block ${textColor}`}
                  >
                    Hi, {user?.username}
                  </span>
                  <button
                    onClick={logout}
                    className="cursor-pointer rounded-full bg-gold px-4 py-2.5 font-sans text-sm text-white transition-colors duration-200 hover:bg-gold/80 dark:bg-navy dark:hover:bg-navy/80"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => login()}
                    className={`font-sans ${textColor} cursor-pointer transition-all duration-200 hover:opacity-80 dark:hover:text-white/80`}
                  >
                    Login
                  </button>
                  <button
                    onClick={register}
                    className="cursor-pointer rounded-full bg-gold px-4 py-2.5 font-sans text-sm text-white transition-colors duration-200 hover:bg-gold/80 dark:bg-navy dark:hover:bg-navy/80"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="hidden h-8 w-px bg-gray-300 lg:block"></div>

          {/* Theme switch */}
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

          {/* Hamburger (phones and tablets) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`lg:hidden ${textColor}`}
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu
                className={`h-6 w-6 ${
                  isHome && theme === "dark" ? "text-navy!" : ""
                }`}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile and tablet menu panel */}
      {menuOpen && (
        <div className="border-t border-gold/20 px-6 pb-6 pt-2 text-ink lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `block border-b border-gold/10 py-3 font-sans ${isActive ? "text-gold" : ""}`
              }
            >
              {link.name}
              {cartBadge(link.path)}
            </NavLink>
          ))}
          {hasOrders && (
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `block border-b border-gold/10 py-3 font-sans ${
                  isActive ? "text-gold" : ""
                }`
              }
            >
              Orders
            </NavLink>
          )}

          {!isLoading && (
            <div className="mt-4 flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <span className="font-sans">Hi, {user?.username}</span>
                  <button
                    onClick={logout}
                    className="rounded-full bg-gold px-4 py-2.5 text-sm text-white dark:bg-navy"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => login()} className="font-sans">
                    Login
                  </button>
                  <button
                    onClick={register}
                    className="rounded-full bg-gold px-4 py-2.5 text-sm text-white dark:bg-navy"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
