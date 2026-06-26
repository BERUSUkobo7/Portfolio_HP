import React from "react";

// Map tag names to CSS color variables
const TAG_COLOR_MAP = {
  Software: "var(--color-tag-software)",
  Hardware: "var(--color-tag-hardware)",
  Research: "var(--color-tag-research)",
  Game: "var(--color-tag-game)",
};

function ProjectCard({ project, onTagClick, onCardClick }) {
  return (
    <article
      className="project-card"
      id={`card-${project.id}`}
      onClick={() => onCardClick(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCardClick(project);
        }
      }}
    >
      {/* Thumbnail */}
      <div className="project-card__image-wrapper">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="project-card__image"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="project-card__content">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        {/* Tags */}
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="project-card__tag"
              style={{
                "--tag-color":
                  TAG_COLOR_MAP[tag] || "var(--color-tag-tech)",
              }}
              onClick={(e) => {
                e.stopPropagation();
                onTagClick(tag);
              }}
              role="button"
              tabIndex={0}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Date */}
        <span className="project-card__date">{project.date}</span>
      </div>
    </article>
  );
}

export default ProjectCard;
