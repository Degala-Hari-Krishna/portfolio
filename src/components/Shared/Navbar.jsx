
// src/components/Shared/Navbar.jsx
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { siteConfig } = useContext(AppContext);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-[72px] z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-300
      ${scrolled ? "bg-black/90 backdrop-blur-sm shadow-lg" : "bg-transparent"}`}
      aria-label="Primary"
    >
      <img
        src="/profile.jpg"
        alt="Logo"
        className={`h-9 w-9 rounded-full object-cover ${scrolled ? "ring-1 ring-white/20" : ""}`}
      />
      <div className="flex gap-8 md:gap-12 items-center text-white font-medium text-sm md:text-base">
        <a href="#about" className="hover:underline underline-offset-4">About</a>
        <a href="#skills" className="hover:underline underline-offset-4">Skills</a>
        <a href="#projects" className="hover:underline underline-offset-4">Projects</a>
        <a
          href="#contact"
          className="border border-white/80 px-5 py-2 rounded-full hover:bg-white hover:text-black transition-colors"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
