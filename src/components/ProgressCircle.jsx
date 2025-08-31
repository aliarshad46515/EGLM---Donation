import React, { useEffect, useState } from "react";
import { cn } from "../lib/utils";

const ProgressCircle = ({ raised, goal, label, size = "md" }) => {
  const [isAnimated, setIsAnimated] = useState(false);
  const percentage = Math.min((raised / goal) * 100, 100);

  const sizeMap = {
    sm: { width: 120, strokeWidth: 8, fontSize: "text-sm" },
    md: { width: 160, strokeWidth: 10, fontSize: "text-base" },
    lg: { width: 200, strokeWidth: 12, fontSize: "text-lg" },
  };

  const config = sizeMap[size];
  const radius = (config.width - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <svg
          className="transform -rotate-90"
          width={config.width}
          height={config.width}
        >
          {/* Background circle */}
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke="hsl(var(--muted))"
            strokeWidth={config.strokeWidth}
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke="url(#oceanGradient)"
            strokeWidth={config.strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isAnimated ? strokeDashoffset : circumference}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient
              id="oceanGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="hsl(var(--ocean))" />
              <stop offset="100%" stopColor="hsl(var(--ocean-light))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-bold text-gradient", config.fontSize)}>
            {Math.round(percentage)}%
          </span>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      </div>
      <div className="text-center space-y-1">
        <p className="font-semibold text-foreground">
          ${raised.toLocaleString()}
        </p>
        <p className="text-sm text-muted-foreground">
          of ${goal.toLocaleString()} goal
        </p>
      </div>
    </div>
  );
};

export default ProgressCircle;
