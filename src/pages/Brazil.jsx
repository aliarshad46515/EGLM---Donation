import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import ProjectPage from "../components/ProjectPage";
import brazilImage from "../assets/ibarra-dininghall.png";

const Brazil = () => {
  const { t } = useLanguage();
  const project = t.projects.brazil;

  const projectData = {
    id: "PROJ-BRA-001",
    heroImage: brazilImage,
    title: project.title,
    location: project.location,
    description: project.description,
    video: project.video,
    need: project.need,
    impact: project.impact,
    tabs: project.tabs,
    landGoal: 41000,
    landRaised: 15000,
    constructionGoal: 365000,
    constructionRaised: 80000,
    costs: Object.values(project.costs),
    testimonial: project.testimonial,
    testimonialAuthor: project.testimonialAuthor,
  };

  return <ProjectPage project={projectData} />;
};

export default Brazil;
