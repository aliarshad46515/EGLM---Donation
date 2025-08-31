import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import ProjectPage from "../components/ProjectPage";
import argentinaImage from "../assets/argentina-classroom.png";

const Argentina = () => {
  const { t } = useLanguage();
  const project = t.projects.argentina;

  const projectData = {
    id: "PROJ-ARG-001",
    heroImage: argentinaImage,
    title: project.title,
    location: project.location,
    description: project.description,
    video: project.video,
    need: project.need,
    impact: project.impact,
    tabs: project.tabs,
    landGoal: 50000,
    landRaised: 25000,
    constructionGoal: 300000,
    constructionRaised: 90000,
    costs: Object.values(project.costs),
    testimonial: project.testimonial,
    testimonialAuthor: project.testimonialAuthor,
  };

  return <ProjectPage project={projectData} />;
};

export default Argentina;
