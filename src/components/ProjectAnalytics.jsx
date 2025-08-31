import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { TrendingUp, Users, DollarSign } from "lucide-react";
import { cn } from "../lib/utils";

const ProjectAnalytics = () => {
  const { t } = useLanguage();

  const projectStats = [
    {
      id: "argentina",
      name: t.projects.argentina.title,
      clicks: 1234,
      raised: 115000,
      goal: 350000,
      trend: 12.5,
    },
    {
      id: "mexico",
      name: t.projects.mexico.title,
      clicks: 2156,
      raised: 165000,
      goal: 548000,
      trend: 8.3,
    },
    {
      id: "brazil",
      name: t.projects.brazil.title,
      clicks: 987,
      raised: 95000,
      goal: 406000,
      trend: 15.7,
    },
  ];

  const totalRaised = projectStats.reduce(
    (sum, project) => sum + project.raised,
    0
  );
  const totalClicks = projectStats.reduce(
    (sum, project) => sum + project.clicks,
    0
  );
  const totalGoal = projectStats.reduce(
    (sum, project) => sum + project.goal,
    0
  );

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            Project Analytics
          </h2>
          <p className="text-xl text-muted-foreground">
            Real-time tracking of our fundraising progress
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <div className="bg-white rounded-xl p-6 shadow-soft card-hover animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-ocean/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-ocean" />
              </div>
              <span className="text-sm text-green-600 font-semibold">
                +{((totalRaised / totalGoal) * 100).toFixed(1)}%
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">
              ${totalRaised.toLocaleString()}
            </h3>
            <p className="text-muted-foreground">Total Raised</p>
            <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-ocean to-ocean-light transition-all duration-1000"
                style={{ width: `${(totalRaised / totalGoal) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-soft card-hover animate-fade-up animation-delay-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-gold" />
              </div>
              <span className="text-sm text-green-600 font-semibold">
                Active
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">
              {totalClicks.toLocaleString()}
            </h3>
            <p className="text-muted-foreground">Total Engagements</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-soft card-hover animate-fade-up animation-delay-400">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm text-green-600 font-semibold">
                +12.2%
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">3</h3>
            <p className="text-muted-foreground">Active Projects</p>
          </div>
        </div>

        {/* Individual Project Stats */}
        <div className="max-w-6xl mx-auto">
          <h3 className="font-serif text-2xl font-bold mb-6">
            Project Breakdown
          </h3>
          <div className="space-y-4">
            {projectStats.map((project, index) => (
              <div
                key={project.id}
                className="bg-white rounded-xl p-6 shadow-soft animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <h4 className="font-serif text-xl font-bold mb-2">
                      {project.name}
                    </h4>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="font-semibold">
                          {project.clicks.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">clicks</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="font-semibold">
                          ${project.raised.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">raised</span>
                      </span>
                      <span
                        className={cn(
                          "flex items-center gap-1",
                          project.trend > 0 ? "text-green-600" : "text-red-600"
                        )}
                      >
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-semibold">
                          {project.trend > 0 ? "+" : ""}
                          {project.trend}%
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="w-full md:w-64">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">
                        {((project.raised / project.goal) * 100).toFixed(0)}%
                        Complete
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ${project.goal.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-ocean to-ocean-light transition-all duration-1000"
                        style={{
                          width: `${(project.raised / project.goal) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectAnalytics;
