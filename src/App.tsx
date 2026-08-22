import React, { useState, useEffect, useMemo, useCallback } from "react";
import "./App.css";

import HeroSection from "./components/HeroSection";
import TagFilter from "./components/TagFilter";
import Gallery from "./components/Gallery";
import ProjectModal from "./components/ProjectModal";
import { fetchArticles, isMicroCMSConfigured } from "./lib/microcms";
import defaultProjectsData, { TAG_CATEGORIES as defaultTagCategories } from "./data/projectsData";
import { Project, TagCategories } from "./types";

// Helper: Extract 4-digit year from project date/year field
export const getProjectYear = (project: Project): string => {
  if (project.year) {
    const yStr = String(project.year).match(/^(\d{4})/);
    if (yStr) return yStr[1];
  }
  if (project.date) {
    const dMatch = project.date.match(/^(\d{4})/);
    if (dMatch) return dMatch[1];
  }
  return "";
};

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(defaultProjectsData);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Fetch articles on mount
  useEffect(() => {
    let isMounted = true;
    const loadProjects = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchArticles();
        if (isMounted) {
          setProjects(data);
        }
      } catch (err: any) {
        console.error("Error fetching projects:", err);
        if (isMounted) {
          setError("記事の読み込みに失敗しました。");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  // Compute tag categories dynamically from projects: Year (1st row) -> Target Types -> Technologies
  const tagCategories: TagCategories = useMemo(() => {
    const yearsSet = new Set<string>();
    const targetTypesSet = new Set<string>(defaultTagCategories["タグ"] || []);
    const technologiesSet = new Set<string>(defaultTagCategories["活用分野 / 使用技術"] || []);

    projects.forEach((p) => {
      // Extract Year
      const year = getProjectYear(p);
      if (year) {
        yearsSet.add(year);
      }

      if (p.targetTypes && p.targetTypes.length > 0) {
        p.targetTypes.forEach((t) => targetTypesSet.add(t));
      }
      if (p.technologies && p.technologies.length > 0) {
        p.technologies.forEach((t) => technologiesSet.add(t));
      }
      if (p.tags && p.tags.length > 0) {
        p.tags.forEach((t) => {
          if (
            ["PCゲーム", "電子工作", "CGモデリング", "モデリング", "機構設計", "WEBサイト", "動画作成", "Software", "Hardware", "Research", "Game"].includes(t)
          ) {
            targetTypesSet.add(t);
          } else {
            technologiesSet.add(t);
          }
        });
      }
    });

    // Sort years descending (e.g. 2026, 2025, 2024...)
    const sortedYears = Array.from(yearsSet).sort((a, b) => Number(b) - Number(a));

    const result: TagCategories = {};
    if (sortedYears.length > 0) {
      result["制作年"] = sortedYears;
    }
    result["タグ"] = Array.from(targetTypesSet);
    result["活用分野 / 使用技術"] = Array.from(technologiesSet);

    return result;
  }, [projects]);

  // Toggle a tag in the active filters
  const handleToggleTag = useCallback((tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  // Filter projects based on active tags (AND logic: project must match ALL selected filters)
  const filteredProjects = useMemo(() => {
    if (activeTags.length === 0) return projects;
    return projects.filter((project) => {
      const pYear = getProjectYear(project);
      return activeTags.every((tag) => {
        // If tag is a 4-digit year
        if (/^\d{4}$/.test(tag)) {
          return pYear === tag;
        }
        // Normal tag/tech match
        return project.tags.includes(tag);
      });
    });
  }, [projects, activeTags]);

  // Open project modal
  const handleCardClick = useCallback((project: Project) => {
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
        {!isMicroCMSConfigured && (
          <div className="app__notice">
            <span className="app__notice-badge">💡 Hint</span>
            <span>
              microCMS の API キーを設定すると、管理画面の記事がリアルタイムに表示されます。
            </span>
          </div>
        )}

        {/* Tag & Year Filter */}
        <TagFilter
          categories={tagCategories}
          activeTags={activeTags}
          onToggleTag={handleToggleTag}
        />

        {/* Loading / Error States */}
        {loading ? (
          <div className="gallery__loading">
            <div className="spinner" />
            <p>記事を読み込み中...</p>
          </div>
        ) : error ? (
          <div className="gallery__empty">
            <p className="gallery__empty-text">{error}</p>
          </div>
        ) : (
          /* Product Gallery */
          <Gallery
            projects={filteredProjects}
            onTagClick={handleToggleTag}
            onCardClick={handleCardClick}
          />
        )}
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
};

export default App;
