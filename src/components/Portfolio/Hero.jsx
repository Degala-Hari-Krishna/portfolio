// src/components/Portfolio/Hero.jsx
import React, { useContext } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { AppContext } from "../../context/AppContext";

export default function Hero() {
  const { siteConfig } = useContext(AppContext) || {};

  // Destructure with safe defaults
  const fullName = siteConfig?.fullName || "Your Name";
  const profileImg = siteConfig?.profileImg || "./profile.jpg";
  const resumeUrl = siteConfig?.resumeUrl || "";
  const email = siteConfig?.email || "";
  const socials = siteConfig?.socialLinks || {};
  const taglines = siteConfig?.taglines || [
    "Frontend Developer",
    "Backend Enthusiast",
    "MERN Stack Specialist",
    "React | Node.js | Firebase",
  ];

  // Ensure keys are exact lowercase or camelCase as stored in Firestore
  const githubLink = socials.github || "";
  const linkedinLink = socials.linkedin || "";
  const twitterLink = socials.twitter || "";

  const dynamicSocials = [
    { icon: <FaEnvelope />, link: `mailto:${email}`, label: "Email" },
    { icon: <FaGithub />, link: githubLink, label: "GitHub" },
    { icon: <FaLinkedin />, link: linkedinLink, label: "LinkedIn" },
  ];

  return (
    <section className="relative w-full min-h-[100vh] bg-gray-100 overflow-hidden">
      <div
        className="absolute top-0 right-0 h-full w-[62vw] bg-black z-0"
        style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)" }}
      />
      <div className="relative flex w-full max-w-7xl mx-auto min-h-[80vh] items-center z-10 pt-24 px-4 md:px-0">
        <motion.div
          className="flex-1 flex flex-col justify-center pl-6 pr-8"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mb-2 text-base md:text-lg text-gray-600">Hi, I am</div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-2 text-gray-900 leading-tight">
            {fullName}
          </h1>
          <div className="text-lg md:text-xl text-gray-600 font-medium tracking-wide h-8">
            <Typewriter
              words={taglines}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </div>

          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="mt-6 inline-flex items-center gap-2 px-3 w-[12rem] py-3 bg-cyan-600 text-white font-semibold rounded-md hover:bg-cyan-700 transition text-sm"
              aria-label="Download Resume"
            >
              <FaDownload className="w-4 h-4" /> Download Resume
            </a>
          )}

          <div className="flex gap-4 mt-6">
            {dynamicSocials.map(
              (s, i) =>
                s.link && (
                  <a
                    href={s.link}
                    key={i}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white ring-1 ring-gray-300 hover:ring-black hover:scale-[1.03] transition text-xl text-gray-800"
                  >
                    {s.icon}
                  </a>
                )
            )}
          </div>
        </motion.div>

        <motion.div
          className="flex-1 flex items-center justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <img
            src={profileImg}
            alt={`Portrait of ${fullName}`}
            className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-xl ring-8 ring-white shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
