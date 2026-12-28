import {
  FaFacebook,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import logo from "../assets/logo2.svg";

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

        <div className="relative flex flex-col gap-2 md:justify-center md:pl-6 md:self-center md:before:absolute md:before:-left-12 md:before:top-1/2 md:before:h-6 md:before:-translate-y-1/2 md:before:border-l md:before:border-white/20">
          <h3 className="font-serif text-lg font-semibold text-white">
            Contact Us
          </h3>
          <p className="text-sm text-white/80">
            Email: zeyaddwael932006@gmail.com
          </p>
          <p className="text-sm text-white/80">Phone: +201093804007</p>
        </div>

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
