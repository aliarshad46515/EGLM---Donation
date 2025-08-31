import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { ChevronDown, Play } from "lucide-react";
import { cn } from "../lib/utils";
import ProgressCircle from "./ProgressCircle";
import DonationWidget from "./DonationWidget";

const ProjectPage = ({ project }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("land");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30" />
        </div>

        <div className="relative z-10 text-center text-white px-4 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl mb-2 flex items-center justify-center space-x-2">
            <span className="inline-block w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span>{project.location}</span>
          </p>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            {project.description}
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/70" />
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-8 animate-fade-in">
            {project.video.title}
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video bg-muted rounded-xl overflow-hidden shadow-medium">
              {project.video.url ? (
                <iframe
                  src={project.video.url}
                  className="w-full h-full"
                  allowFullScreen
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full space-y-4">
                  <div className="w-20 h-20 bg-ocean/10 rounded-full flex items-center justify-center">
                    <Play className="w-10 h-10 text-ocean" />
                  </div>
                  <p className="text-muted-foreground text-center px-4">
                    {project.video.placeholder}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Need & Impact Section */}
      <section className="py-16 bg-gradient-to-b from-muted/30 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-soft card-hover animate-fade-in">
              <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">
                {project.need.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.need.content}
              </p>
            </div>

            <div className="bg-gradient-to-br from-ocean/5 to-ocean/10 rounded-xl p-8 shadow-soft card-hover animate-fade-in">
              <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">
                {project.impact.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {project.impact.content}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fundraising Goals & Donation */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Progress Tracking */}
              <div className="lg:col-span-2 space-y-8">
                <h2 className="font-serif text-3xl font-bold text-center lg:text-left">
                  Fundraising Goals & Transparency
                </h2>

                {/* Tabs */}
                <div className="flex space-x-4 border-b border-border">
                  <button
                    onClick={() => setActiveTab("land")}
                    className={cn(
                      "pb-3 px-1 font-medium transition-all duration-300 relative",
                      activeTab === "land"
                        ? "text-ocean after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-ocean"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {project.tabs.land}
                  </button>
                  <button
                    onClick={() => setActiveTab("construction")}
                    className={cn(
                      "pb-3 px-1 font-medium transition-all duration-300 relative",
                      activeTab === "construction"
                        ? "text-ocean after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-ocean"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {project.tabs.construction}
                  </button>
                </div>

                {/* Progress Content */}
                <div className="space-y-8 animate-fade-in">
                  <div className="flex justify-center lg:justify-start">
                    <ProgressCircle
                      raised={
                        activeTab === "land"
                          ? project.landRaised
                          : project.constructionRaised
                      }
                      goal={
                        activeTab === "land"
                          ? project.landGoal
                          : project.constructionGoal
                      }
                      label={activeTab === "land" ? "Land" : "Construction"}
                      size="lg"
                    />
                  </div>

                  {/* Cost Breakdown */}
                  <div className="bg-muted/30 rounded-xl p-6">
                    <h4 className="font-semibold text-lg mb-4">
                      Cost Breakdown
                    </h4>
                    <div className="space-y-3">
                      {project.costs.map((cost, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center py-2 border-b border-border/30 last:border-0"
                        >
                          <span className="text-muted-foreground">
                            {cost.title}
                          </span>
                          <span className="font-semibold text-foreground">
                            {cost.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Donation Widget */}
              <div className="lg:col-span-1">
                <DonationWidget
                  projectId={project.id}
                  projectName={project.title}
                />
              </div>
            </div>

            {/* Testimonial */}
            <blockquote className="mt-12 text-center max-w-3xl mx-auto">
              <p className="font-serif text-xl md:text-2xl text-muted-foreground italic mb-4">
                {project.testimonial}
              </p>
              <cite className="text-gold font-semibold">
                {project.testimonialAuthor}
              </cite>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectPage;
