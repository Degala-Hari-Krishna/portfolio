
// src/components/Shared/SectionHeader.jsx
import React from "react";

export default function SectionHeader({ eyebrow = "", title = "", center = false }) {
  return (
    <div className={`${center ? "text-center" : ""} mb-12`}>
      {eyebrow && (
        <span className="uppercase tracking-[0.25em] text-xs text-gray-500 block mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
    </div>
  );
}
