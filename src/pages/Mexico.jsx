import { useLanguage } from "../contexts/LanguageContext";
import ProjectPage from "../components/ProjectPage";
import mexicoImage from "../assets/milagro-orphanage.png";

const Mexico = () => {
  const { t } = useLanguage();
  const project = t.projects.mexico;

  const projectData = {
    id: "PROJ-MEX-001",
    heroImage: mexicoImage,
    title: project.title,
    location: project.location,
    description: project.description,
    video: project.video,
    need: project.need,
    impact: project.impact,
    tabs: project.tabs,
    landGoal: 78000,
    landRaised: 45000,
    constructionGoal: 470000,
    constructionRaised: 120000,
    costs: Object.values(project.costs),
    testimonial: project.testimonial,
    testimonialAuthor: project.testimonialAuthor,
  };

  return <ProjectPage project={projectData} />;
};

export default Mexico;
