import React, { useEffect, useCallback } from "react";

/* ─── Link Icon Components ─── */
const GitHubSmall = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const YouTubeSmall = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const ZennSmall = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M.264 23.771h4.984c.264 0 .498-.147.645-.352L19.614.874c.176-.293-.029-.645-.381-.645h-4.72c-.235 0-.44.117-.557.323L.03 23.361c-.088.176.029.41.234.41zM17.445 23.419l6.479-10.408c.176-.293-.029-.645-.381-.645h-4.691c-.235 0-.44.117-.557.323l-6.45 10.408c-.176.293.029.645.381.645h4.691c.235 0 .44-.117.528-.323z" />
  </svg>
);

const XSmall = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const ExternalLink = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const LINK_ICONS = {
  github: { icon: <GitHubSmall />, label: "GitHub" },
  youtube: { icon: <YouTubeSmall />, label: "YouTube" },
  zenn: { icon: <ZennSmall />, label: "Zenn" },
  x: { icon: <XSmall />, label: "X" },
};

const TAG_COLOR_MAP = {
  Software: "var(--color-tag-software)",
  Hardware: "var(--color-tag-hardware)",
  Research: "var(--color-tag-research)",
  Game: "var(--color-tag-game)",
};

function ProjectModal({ project, onClose }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  if (!project) return null;

  const linkEntries = Object.entries(project.links || {}).filter(
    ([, url]) => url
  );

  return (
    <div
      className="modal-overlay"
      id="project-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="modal"
        id="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="modal__close"
          id="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Image */}
        <div className="modal__image-wrapper">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="modal__image"
          />
        </div>

        {/* Content */}
        <div className="modal__content">
          <div className="modal__meta">
            <span className="modal__date">{project.date}</span>
          </div>

          <h2 className="modal__title" id="modal-title">
            {project.title}
          </h2>

          <p className="modal__description">{project.description}</p>

          {/* Tags */}
          <div className="modal__tags">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="modal__tag"
                style={{
                  "--tag-color":
                    TAG_COLOR_MAP[tag] || "var(--color-tag-tech)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          {linkEntries.length > 0 && (
            <div className="modal__links">
              {linkEntries.map(([platform, url]) => {
                const linkInfo = LINK_ICONS[platform] || {
                  icon: <ExternalLink />,
                  label: platform,
                };
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal__link"
                    id={`modal-link-${platform}`}
                  >
                    {linkInfo.icon}
                    <span>{linkInfo.label}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
