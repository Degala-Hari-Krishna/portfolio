import React, { useEffect, useState } from "react";
import { fetchAbout, updateAbout } from "../../services/aboutService";
import LoadingSpinner from "./LoadingSpinner";
import ConfirmDialog from "./ConfirmDialog";

export default function AboutEdit() {
  const [description, setDescription] = useState("");
  const [funFacts, setFunFacts] = useState("");
  const [goal, setGoal] = useState("");
  const [journey, setJourney] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  useEffect(() => {
    async function loadAbout() {
      try {
        const data = await fetchAbout();
        if (data) {
          setDescription(data.description || "");
          setFunFacts(data.funFacts || "");
          setGoal(data.goal || "");
          setJourney(data.journey || "");
        }
      } catch (err) {
        setError("Failed to load about data.");
        console.error(err);
      }
      setLoading(false);
    }
    loadAbout();
  }, []);

  const validateForm = () => {
    if (!description.trim() || !goal.trim() || !journey.trim()) {
      setError("Description, Goal and Journey are required.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;
    setIsConfirmOpen(true);
  };

  const handleConfirm = async () => {
    setIsConfirmOpen(false);
    setSaving(true);
    setError("");
    setSuccessMsg("");
    try {
      await updateAbout({
        description: description.trim(),
        funFacts: funFacts.trim(),
        goal: goal.trim(),
        journey: journey.trim(),
      });
      setSuccessMsg("About section updated successfully!");
    } catch (err) {
      setError("Failed to update about data.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading about you..." />;

  return (
    <div className="w-full p-6 bg-white rounded shadow">
      <h2 className="text-3xl font-bold mb-6">Edit About Section</h2>

      {error && <p className="mb-4 text-red-600">{error}</p>}
      {successMsg && <p className="mb-4 text-green-600">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="description" className="block font-medium mb-1">
            Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="description"
            rows="4"
            className="w-full p-3 border border-gray-300 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            disabled={saving}
          />
        </div>

        <div>
          <label htmlFor="funFacts" className="block font-medium mb-1">
            Fun Facts
          </label>
          <textarea
            id="funFacts"
            rows="3"
            className="w-full p-3 border border-gray-300 rounded"
            value={funFacts}
            onChange={(e) => setFunFacts(e.target.value)}
            disabled={saving}
          />
        </div>

        <div>
          <label htmlFor="goal" className="block font-medium mb-1">
            Goal <span className="text-red-600">*</span>
          </label>
          <textarea
            id="goal"
            rows="3"
            className="w-full p-3 border border-gray-300 rounded"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            required
            disabled={saving}
          />
        </div>

        <div>
          <label htmlFor="journey" className="block font-medium mb-1">
            Journey <span className="text-red-600">*</span>
          </label>
          <textarea
            id="journey"
            rows="4"
            className="w-full p-3 border border-gray-300 rounded"
            value={journey}
            onChange={(e) => setJourney(e.target.value)}
            required
            disabled={saving}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-cyan-600 text-white px-6 py-3 rounded hover:bg-cyan-700 transition"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>

      <ConfirmDialog
        open={isConfirmOpen}
        title="Confirm Save"
        message="Are you sure you want to save changes to your About section?"
        confirmLabel="Yes, Save"
        cancelLabel="Cancel"
        onConfirm={handleConfirm}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  );
}
