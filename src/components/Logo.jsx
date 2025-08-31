import React from "react";
import { Globe } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-ocean to-ocean-light rounded-lg shadow-soft">
      <Globe className="w-6 h-6 text-white" />
    </div>
  );
};

export default Logo;
