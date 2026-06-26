import React from "react";
import { TAG_CATEGORIES } from "../data/projectsData";

// Map tag names to CSS color variables
const TAG_COLOR_MAP = {
  Software: "var(--color-tag-software)",
  Hardware: "var(--color-tag-hardware)",
  Research: "var(--color-tag-research)",
  Game: "var(--color-tag-game)",
};

function TagFilter({ activeTags, onToggleTag }) {
  return (
    <div className="tag-filter" id="tag-filter">
      {Object.entries(TAG_CATEGORIES).map(([category, tags]) => (
        <div key={category} className="tag-filter__group">
          <span className="tag-filter__label">{category}</span>
          <div className="tag-filter__tags">
            {tags.map((tag) => {
              const isActive = activeTags.includes(tag);
              const accentColor =
                TAG_COLOR_MAP[tag] || "var(--color-tag-tech)";

              return (
                <button
                  key={tag}
                  id={`tag-${tag.toLowerCase().replace(/[\s#]/g, "-")}`}
                  className={`tag-filter__btn ${isActive ? "tag-filter__btn--active" : ""}`}
                  onClick={() => onToggleTag(tag)}
                  style={{
                    "--tag-color": accentColor,
                  }}
                  aria-pressed={isActive}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {activeTags.length > 0 && (
        <button
          className="tag-filter__clear"
          id="tag-clear-all"
          onClick={() => activeTags.forEach((tag) => onToggleTag(tag))}
        >
          ✕ クリア
        </button>
      )}
    </div>
  );
}

export default TagFilter;
