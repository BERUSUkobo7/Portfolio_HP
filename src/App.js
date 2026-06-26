import React, { useState, useMemo, useCallback } from "react";
import "./App.css";

import HeroSection from "./components/HeroSection";
import TagFilter from "./components/TagFilter";
import Gallery from "./components/Gallery";
import ProjectModal from "./components/ProjectModal";
import projectsData from "./data/projectsData";

function App() {
  const [activeTags, setActiveTags] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  // Toggle a tag in the active filters
  const handleToggleTag = useCallback((tag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  // Filter projects based on active tags (AND logic: project must have ALL active tags)
  const filteredProjects = useMemo(() => {
    if (activeTags.length === 0) return projectsData;
    return projectsData.filter((project) =>
      activeTags.every((tag) => project.tags.includes(tag))
    );
  }, [activeTags]);

  // Open project modal
  const handleCardClick = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  // Close project modal
  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="app" id="app-root">
      {/* Background Glow Effects */}
      <div className="app__bg-glow app__bg-glow--purple" aria-hidden="true" />
      <div className="app__bg-glow app__bg-glow--cyan" aria-hidden="true" />

      {/* Hero Section */}
      <HeroSection />

      {/* Main Content */}
      <main className="app__main">
        {/* Tag Filter */}
        <TagFilter activeTags={activeTags} onToggleTag={handleToggleTag} />

        {/* Product Gallery */}
        <Gallery
          projects={filteredProjects}
          onTagClick={handleToggleTag}
          onCardClick={handleCardClick}
        />
      </main>

      {/* Footer */}
      <footer className="footer" id="footer">
        <p className="footer__text">
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
