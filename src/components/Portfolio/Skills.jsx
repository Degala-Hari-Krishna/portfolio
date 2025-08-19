
// src/components/Portfolio/Skills.jsx
import React, { useEffect, useState } from "react";
import { fetchSkills } from "../../services/skillService";
import SectionHeader from "../Shared/SectionHeader";
import { motion } from "framer-motion";

// Import your icons for mapping
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaGitAlt, FaJava } from "react-icons/fa";

const iconMap = {
  FaReact: <FaReact className="text-cyan-600" />,
  FaNodeJs: <FaNodeJs className="text-green-600" />,
  FaPython: <FaPython className="text-blue-500" />,
  FaDatabase: <FaDatabase className="text-emerald-700" />,
  FaGitAlt: <FaGitAlt className="text-orange-600" />,
  FaJava: <FaJava className="text-blue-500" />,
};

const Skills = () => {
  const [skillsData, setSkillsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSkills = async () => {
      const data = await fetchSkills();
      setSkillsData(data);
      setLoading(false);
    };
    getSkills();
  }, []);

  if (loading) return <div>Loading skills...</div>;

  return (
    <section id="skills" className="relative w-full py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 md:px-10 ">
        <SectionHeader eyebrow="My Expertise" title="Skills & Technologies" center />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillsData.map(({ category, skills, icons, id }) => (
            <motion.div
              key={id}
              className="p-5 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-5">
                {icons?.length ? (
                  <div className="flex gap-2 text-2xl">
                    {icons.map((iconName, ix) => (
                      <span key={ix}>{iconMap[iconName] || null}</span>
                    ))}
                  </div>
                ) : null}
                <h3 className="text-sm md:text-base font-semibold text-gray-900 uppercase tracking-wide">
                  {category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 text-sm font-medium bg-white border border-gray-300 rounded-full
                      text-gray-700 hover:bg-cyan-50 hover:border-cyan-400 hover:text-cyan-700 transition"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
