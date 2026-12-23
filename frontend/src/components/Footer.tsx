import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import logo from "../assets/logo2.svg";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/cart", label: "Cart" },
  { to: "/about", label: "About" },
];

const socials = [
  { icon: FaFacebook, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaXTwitter, label: "X" },
  { icon: FaWhatsapp, label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 md:grid-cols-4 md:gap-0">
        <div>
          <img src={logo} alt="Logo" className="h-10 w-auto" />
          <p className="mt-1 font-serif text-sm italic text-white">
            Every book opens a new world.
          </p>
        </div>

        <nav className="flex gap-6 md:justify-center md:border-l md:border-white/20">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm hover:text-white/70 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-6 md:justify-center md:border-l md:border-white/20">
          {socials.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="hover:text-white/70 transition-colors duration-200"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>

        <p className="text-sm text-white/80 md:border-l md:border-white/20 md:text-right">
          &copy; 2027 BookHaven. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
