// src/components/Portfolio/About.jsx
import React, { useEffect, useState } from "react";
import { fetchAbout } from "../../services/aboutService";
import { motion } from "framer-motion";
import { FaCode, FaBullseye, FaSmile } from "react-icons/fa";
import SectionHeader from "../Shared/SectionHeader";

const iconBgColors = [
  "bg-cyan-100 text-cyan-600",
  "bg-pink-100 text-pink-500",
  "bg-yellow-100 text-yellow-500",
];

export default function About() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAbout() {
      const data = await fetchAbout();
      setAboutData(data);
      setLoading(false);
    }
    loadAbout();
  }, []);

  if (loading) return <div>Loading About...</div>;
  if (!aboutData) return <div>About data not found!</div>;

  // Defensive checks: fallback to empty string if missing
  const highlights = [
    {
      icon: <FaCode />,
      title: "What I Do",
      content: aboutData.shortRole || "",
    },
    {
      icon: <FaBullseye />,
      title: "Mission",
      content: aboutData.goal || "",
    },
    {
      icon: <FaSmile />,
      title: "Fun Fact",
      content: aboutData.funFact || "",
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full py-16 bg-gray-100 overflow-hidden"
    >

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 flex flex-col items-center">
        <SectionHeader eyebrow="About Me" title="Get to Know Me" center />
        <div className="flex flex-col md:flex-row gap-8 w-full mt-8">
          {highlights.map(({ icon, title, content }, i) => (
            <motion.div
              key={title}
              className="flex-1 flex flex-col items-center text-center bg-white p-7 pt-10 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 shadow ${iconBgColors[i % iconBgColors.length]}`}
              >
                {icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
              <p className="text-gray-600 text-base">{content}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <span className="block mt-6 mx-auto w-20 h-1 bg-cyan-500 rounded-full shadow-md"></span>
    </section>
  );
}
