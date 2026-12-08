import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects, { projectsData, ProjectCaseStudyPage } from "./components/Projects";
import Designs from "./components/Designs";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

export default function App() {
  const [activeProjectSlug, setActiveProjectSlug] = useState(() => {
    const hash = window.location.hash;
    return hash.startsWith("#/projects/") ? hash.replace("#/projects/", "") : null;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#/projects/")) {
        setActiveProjectSlug(hash.replace("#/projects/", ""));
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        setActiveProjectSlug(null);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const openProjectPage = (slug) => {
    window.location.hash = `#/projects/${slug}`;
    setActiveProjectSlug(slug);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const closeProjectPage = () => {
    window.history.pushState("", document.title, window.location.pathname + window.location.search);
    setActiveProjectSlug(null);
    setTimeout(() => {
      const el = document.getElementById("projects");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const activeProject = projectsData.find((p) => p.id === activeProjectSlug);

  if (activeProject) {
    return (
      <div className="min-h-screen w-full bg-white text-gray-900 antialiased">
        <ProjectCaseStudyPage
          project={activeProject}
          onBack={closeProjectPage}
          onSwitchProject={openProjectPage}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#FAFAFC] text-gray-900 antialiased selection:bg-purple-600 selection:text-white">
      <Navbar />
      <main className="w-full">
        <Hero />
        <Projects onOpenProject={openProjectPage} />
        <Designs />
        <Certificates />
        <Contact />
      </main>
    </div>
  );
}