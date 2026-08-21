import React from "react";
import ProjectCard from "./ProjectCard";
import { Project } from "../types";

interface GalleryProps {
  projects: Project[];
  onTagClick: (tag: string) => void;
  onCardClick: (project: Project) => void;
}

const Gallery: React.FC<GalleryProps> = ({
  projects,
  onTagClick,
  onCardClick,
}) => {
  return (
    <section className="gallery" id="gallery-section">
      <div className="gallery__header">
        <h2 className="gallery__title">Products</h2>
        <span className="gallery__count">
          {projects.length} project{projects.length !== 1 ? "s" : ""}
        </span>
      </div>

      {projects.length > 0 ? (
        <div className="gallery__grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onTagClick={onTagClick}
              onCardClick={onCardClick}
            />
          ))}
        </div>
      ) : (
        <div className="gallery__empty">
          <div className="gallery__empty-icon">🔍</div>
          <p className="gallery__empty-text">
            該当するプロダクトが見つかりません
          </p>
          <p className="gallery__empty-hint">
            タグフィルタを変更してみてください
          </p>
        </div>
      )}
    </section>
  );
};

export default Gallery;
