import React, { useEffect, useState } from "react";
import { fetchSkills, deleteSkill } from "../../services/skillService";
import SkillForm from "./SkillForm";
import LoadingSpinner from "./LoadingSpinner";

export default function SkillsList() {
  const [skillsGroups, setSkillsGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSkill, setEditingSkill] = useState(null);

  const loadSkills = async () => {
    setLoading(true);
    try {
      const data = await fetchSkills();
      setSkillsGroups(data);
    } catch (error) {
      console.error("Error fetching skills:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this skill group?")) return;

    try {
      await deleteSkill(id);
      setSkillsGroups(skillsGroups.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Failed to delete skill group:", error);
      alert("Failed to delete skill group. Please try again.");
    }
  };

  const handleEdit = (skillGroup) => {
    setEditingSkill(skillGroup);
  };

  const handleFormClose = () => {
    setEditingSkill(null);
  };

  const handleFormSuccess = () => {
    loadSkills();
    setEditingSkill(null);
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">Skills</h2>
      <button
        onClick={() => setEditingSkill({})}
        className="mb-6 px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow hover:bg-cyan-700 transition"
      >
        Add New Skill Group
      </button>

      {editingSkill && (
        <SkillForm
          skillGroup={editingSkill}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      {loading ? (
        <LoadingSpinner message="Loading your skills..." />
      ) : skillsGroups.length === 0 ? (
        <p className="text-center text-gray-600 italic">No skill groups found.</p>
      ) : (
        <div className="space-y-6">
          {skillsGroups.map(({ id, category, skills, icons }) => (
            <div key={id} className="p-6 border rounded shadow bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-semibold">{category}</h3>
                <div className="space-x-3">
                  <button
                    onClick={() => handleEdit({ id, category, skills, icons })}
                    className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(id)}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-base"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
