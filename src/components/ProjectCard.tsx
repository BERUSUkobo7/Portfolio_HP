import React, { useState, CSSProperties } from "react";
import { Project } from "../types";

// Map tag names to CSS color variables
export const TAG_COLOR_MAP: Record<string, string> = {
  // 作成対象・ジャンル
  "PCゲーム": "var(--color-tag-game)",
  "電子工作": "var(--color-tag-hardware)",
  "CGモデリング": "var(--color-tag-research)",
  "モデリング": "var(--color-tag-research)",
  "機構設計": "var(--color-tag-hardware)",
  "WEBサイト": "var(--color-tag-software)",
  "動画作成": "var(--color-tag-software)",
  Software: "var(--color-tag-software)",
  Hardware: "var(--color-tag-hardware)",
  Research: "var(--color-tag-research)",
  Game: "var(--color-tag-game)",

  // 活用分野・技術スタック
  Blender: "#ea7600",
  UE5: "#0070e0",
  Unity: "#22d3ee",
  Kicad: "#314cb0",
  GitHub: "#a855f7",
  SOLIDWORKS: "#ef4444",
  Arduino: "#00979d",
  M5StackAtomLite: "#10b981",
  ESP32: "#f97316",
  "C#": "#8b5cf6",
  Flutter: "#38bdf8",
  "3D Print": "#ec4899",
};

interface CustomCSSProperties extends CSSProperties {
  "--tag-color"?: string;
}

interface ProjectCardProps {
  project: Project;
  onTagClick: (tag: string) => void;
  onCardClick: (project: Project) => void;
}

/* Stylish Placeholder Component when thumbnail is missing */
export const NoImagePlaceholder: React.FC<{ title: string; isModal?: boolean }> = ({
  title,
  isModal,
}) => (
  <div className={`no-image-placeholder ${isModal ? "no-image-placeholder--modal" : ""}`}>
    <div className="no-image-placeholder__glow" />
    <svg
      className="no-image-placeholder__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
    <span className="no-image-placeholder__text">NO IMAGE</span>
    <span className="no-image-placeholder__sub">{title}</span>
  </div>
);

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onTagClick,
  onCardClick,
}) => {
  const [imgError, setImgError] = useState(false);
  const targetTags = project.targetTypes || [];
  const techTags = project.technologies || [];
  const hasSplitTags = targetTags.length > 0 || techTags.length > 0;

  const hasValidThumbnail =
    Boolean(project.thumbnail && project.thumbnail.trim()) && !imgError;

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
      {/* Thumbnail or Dummy Placeholder */}
      <div className="project-card__image-wrapper">
        {hasValidThumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="project-card__image"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <NoImagePlaceholder title={project.title} />
        )}
      </div>

      {/* Content */}
      <div className="project-card__content">
        {/* Title Header with Year Tag Badge on the right */}
        <div className="project-card__header">
          <h3 className="project-card__title">{project.title}</h3>
          {project.date && (
            <span
              className="project-card__year-badge"
              onClick={(e) => {
                const yearMatch = project.date.match(/^(\d{4})/);
                if (yearMatch) {
                  e.stopPropagation();
                  onTagClick(yearMatch[1]);
                }
              }}
              role="button"
              tabIndex={0}
            >
              {project.date}
            </span>
          )}
        </div>

        {project.description && (
          <p className="project-card__description">{project.description}</p>
        )}

        {/* 2-Row Tag Sections */}
        <div className="project-card__tag-section">
          {hasSplitTags ? (
            <>
              {/* Row 1: Target Types / Genre */}
              {targetTags.length > 0 && (
                <div className="project-card__tag-row">
                  {targetTags.map((tag) => (
                    <span
                      key={tag}
                      className="project-card__tag project-card__tag--target"
                      style={
                        {
                          "--tag-color":
                            TAG_COLOR_MAP[tag] || "var(--color-tag-game)",
                        } as CustomCSSProperties
                      }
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
              )}

              {/* Row 2: Technologies / Tools */}
              {techTags.length > 0 && (
                <div className="project-card__tag-row">
                  {techTags.map((tag) => (
                    <span
                      key={tag}
                      className="project-card__tag project-card__tag--tech"
                      style={
                        {
                          "--tag-color":
                            TAG_COLOR_MAP[tag] || "var(--color-tag-tech)",
                        } as CustomCSSProperties
                      }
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
              )}
            </>
          ) : (
            /* Fallback single row if not split */
            <div className="project-card__tag-row">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="project-card__tag"
                  style={
                    {
                      "--tag-color":
                        TAG_COLOR_MAP[tag] || "var(--color-tag-tech)",
                    } as CustomCSSProperties
                  }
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
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
