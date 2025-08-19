
// src/components/Shared/Footer.jsx
import React, { useContext } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { AppContext } from "../../context/AppContext";

const Footer = () => {
  const { siteConfig } = useContext(AppContext);
  const socials = siteConfig?.socials || {};
  const contact = siteConfig?.contact || {};

  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">{siteConfig?.fullName || "Portfolio"}</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Building impactful web apps, AI + IoT solutions, and exploring tech for real-world impact.
          </p>
        </div>
        <div className="flex justify-center space-x-8 text-sm">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
        <div className="flex justify-center md:justify-end space-x-6 text-lg">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          ><FaGithub /></a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          ><FaLinkedin /></a>
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-cyan-400 transition-colors"
          ><FaEnvelope /></a>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} {siteConfig?.fullName || "Portfolio"}. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
