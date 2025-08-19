import React, { useEffect, useState } from "react";
import { addSkill, updateSkill } from "../../services/skillService";

export default function SkillForm({ skillGroup = {}, onClose, onSuccess }) {
  const [category, setCategory] = useState("");
  const [iconInput, setIconInput] = useState("");
  const [icons, setIcons] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setCategory(skillGroup.category || "");
    setIcons(skillGroup.icons || []);
    setSkills(skillGroup.skills || []);
    setIconInput("");
    setSkillInput("");
  }, [skillGroup]);

  const addIcon = () => {
    const trimmed = iconInput.trim();
    if (trimmed && !icons.includes(trimmed)) {
      setIcons([...icons, trimmed]);
      setIconInput("");
    }
  };

  const removeIcon = (icon) => {
    setIcons(icons.filter((i) => i !== icon));
  };

  const addSkillTag = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setSkillInput("");
    }
  };

  const removeSkillTag = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!category.trim()) {
      setError("Category is required.");
      return;
    }
    setLoading(true);

    const data = {
      category: category.trim(),
      icons,
      skills,
    };

    try {
      if (skillGroup.id) {
        await updateSkill(skillGroup.id, data);
      } else {
        await addSkill(data);
      }
      onSuccess();
    } catch (err) {
      setError("Failed to save skill group.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
        aria-label={skillGroup.id ? "Edit Skill Group" : "Add Skill Group"}
      >
        <h3 className="text-xl font-semibold mb-4">
          {skillGroup.id ? "Edit Skill Group" : "Add New Skill Group"}
        </h3>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <label className="block mb-4">
          <span className="block mb-1 font-medium">Category</span>
          <input
            type="text"
            placeholder="e.g. Frontend"
            className="w-full border border-gray-300 rounded p-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
            required
          />
        </label>

        <label className="block mb-4">
          <span className="block mb-1 font-medium">Icons (React Icon names)</span>
          <div className="flex gap-2 items-center mb-2">
            <input
              type="text"
              placeholder="e.g. FaReact, FaNodeJs"
              className="flex-1 border border-gray-300 rounded p-2"
              value={iconInput}
              onChange={(e) => setIconInput(e.target.value)}
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addIcon();
                }
              }}
            />
            <button
              type="button"
              onClick={addIcon}
              disabled={loading || !iconInput.trim()}
              className="px-3 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {icons.map((icon) => (
              <div
                key={icon}
                className="flex items-center gap-1 bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm"
              >
                {icon}
                <button
                  type="button"
                  onClick={() => removeIcon(icon)}
                  className="text-cyan-600 hover:text-cyan-900 font-bold"
                  aria-label={`Remove ${icon}`}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </label>

        <label className="block mb-6">
          <span className="block mb-1 font-medium">Skills</span>
          <div className="flex gap-2 items-center mb-2">
            <input
              type="text"
              placeholder="Add skill"
              className="flex-1 border border-gray-300 rounded p-2"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkillTag();
                }
              }}
            />
            <button
              type="button"
              onClick={addSkillTag}
              disabled={loading || !skillInput.trim()}
              className="px-3 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-sm"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkillTag(skill)}
                  className="text-cyan-600 hover:text-cyan-900 font-bold ml-1"
                  aria-label={`Remove ${skill}`}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </label>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
          >
            {loading ? (skillGroup.id ? "Saving..." : "Adding...") : skillGroup.id ? "Save" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
