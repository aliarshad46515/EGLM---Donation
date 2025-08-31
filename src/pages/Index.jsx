import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { ChevronDown, Globe, Heart, Eye, ArrowRight } from "lucide-react";
import ProjectAnalytics from "../components/ProjectAnalytics";
import heroImage from "../assets/hero-aerial.png";
import argentinaImage from "../assets/argentina-classroom.png";
import mexicoImage from "../assets/milagro-orphanage.png";
import brazilImage from "../assets/ibarra-dininghall.png";

const Index = () => {
  const { t } = useLanguage();

  const scrollToProjects = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const projects = [
    {
      id: "argentina",
      title: t.projects.argentina.title,
      location: t.projects.argentina.location,
      description: t.projects.argentina.description,
      image: argentinaImage,
      path: "/project/argentina",
    },
    {
      id: "mexico",
      title: t.projects.mexico.title,
      location: t.projects.mexico.location,
      description: t.projects.mexico.description,
      image: mexicoImage,
      path: "/project/mexico",
    },
    {
      id: "brazil",
      title: t.projects.brazil.title,
      location: t.projects.brazil.location,
      description: t.projects.brazil.description,
      image: brazilImage,
      path: "/project/brazil",
    },
  ];

  const stats = [
    {
      icon: <Globe className="w-8 h-8 text-ocean" />,
      title: t.home.impact.countries,
      description: t.home.impact.countriesDesc,
    },
    {
      icon: <Heart className="w-8 h-8 text-gold" />,
      title: t.home.impact.lives,
      description: t.home.impact.livesDesc,
    },
    {
      icon: <Eye className="w-8 h-8 text-ocean" />,
      title: t.home.impact.transparency,
      description: t.home.impact.transparencyDesc,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 animate-fade-up">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-up animation-delay-200">
            {t.hero.subtitle}
          </p>
          <button
            onClick={scrollToProjects}
            className="inline-flex items-center space-x-2 btn-hero animate-scale-in animation-delay-400 cursor-pointer"
          >
            <span>{t.hero.cta}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm">{t.hero.scroll}</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-gradient-to-b from-white to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              {t.home.impact.title}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t.home.impact.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center shadow-soft card-hover animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex justify-center">{stat.icon}</div>
                <h3 className="font-serif text-2xl font-bold mb-2">
                  {stat.title}
                </h3>
                <p className="text-muted-foreground">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gradient-to-br from-ocean/5 to-ocean/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 animate-fade-in">
              {t.home.mission.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-up">
              {t.home.mission.content}
            </p>
          </div>
        </div>
      </section>

      {/* Project Analytics */}
      <ProjectAnalytics />

      {/* Projects Grid */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              {t.home.projects.title}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t.home.projects.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                to={project.path}
                className="group bg-white rounded-xl overflow-hidden shadow-medium card-hover animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-ocean transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gold font-medium mb-3">
                    {project.location}
                  </p>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  <div className="flex items-center space-x-2 text-ocean font-semibold group-hover:translate-x-2 transition-transform">
                    <span>{t.home.projects.viewProject}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
