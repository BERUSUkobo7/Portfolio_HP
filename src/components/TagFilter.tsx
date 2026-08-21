import React, { CSSProperties, Fragment } from "react";
import { TagCategories } from "../types";
import { TAG_COLOR_MAP } from "./ProjectCard";

interface CustomCSSProperties extends CSSProperties {
  "--tag-color"?: string;
}

interface TagFilterProps {
  categories: TagCategories;
  activeTags: string[];
  onToggleTag: (tag: string) => void;
}

const TagFilter: React.FC<TagFilterProps> = ({
  categories,
  activeTags,
  onToggleTag,
}) => {
  const categoryEntries = Object.entries(categories).filter(
    ([, tags]) => tags && tags.length > 0
  );

  if (categoryEntries.length === 0) return null;

  return (
    <div className="tag-filter" id="tag-filter">
      {categoryEntries.map(([category, tags], index) => (
        <Fragment key={category}>
          {index > 0 && <div className="tag-filter__divider" role="separator" />}
          <div className="tag-filter__group">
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
                    style={
                      {
                        "--tag-color": accentColor,
                      } as CustomCSSProperties
                    }
                    aria-pressed={isActive}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </Fragment>
      ))}

      {activeTags.length > 0 && (
        <button
          className="tag-filter__clear"
          id="tag-clear-all"
          onClick={() => activeTags.forEach((tag) => onToggleTag(tag))}
        >
          ✕ フィルター解除
        </button>
      )}
    </div>
  );
};

export default TagFilter;
