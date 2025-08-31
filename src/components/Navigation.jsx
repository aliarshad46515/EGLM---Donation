import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { cn } from "../lib/utils";
import Logo from "./Logo";

const Navigation = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Logo />
            <span
              className={cn(
                "hidden md:block font-serif text-lg transition-colors duration-300",
                isScrolled ? "text-foreground" : "text-white"
              )}
            >
              EGLM
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={cn(
                "font-medium transition-all duration-300 relative",
                isActive("/")
                  ? "text-ocean"
                  : isScrolled
                  ? "text-foreground hover:text-ocean"
                  : "text-white hover:text-ocean-light",
                "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-ocean after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100",
                isActive("/") && "after:scale-x-100"
              )}
            >
              {t.nav.home}
            </Link>
            <Link
              to="/projects"
              className={cn(
                "font-medium transition-all duration-300 relative",
                isActive("/projects")
                  ? "text-ocean"
                  : isScrolled
                  ? "text-foreground hover:text-ocean"
                  : "text-white hover:text-ocean-light",
                "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-ocean after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100",
                isActive("/projects") && "after:scale-x-100"
              )}
            >
              {t.nav.projects}
            </Link>
            <Link
              to="/mission"
              className={cn(
                "font-medium transition-all duration-300 relative",
                isActive("/mission")
                  ? "text-ocean"
                  : isScrolled
                  ? "text-foreground hover:text-ocean"
                  : "text-white hover:text-ocean-light",
                "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-ocean after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100",
                isActive("/mission") && "after:scale-x-100"
              )}
            >
              {t.nav.mission}
            </Link>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={cn(
                "flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all duration-300",
                isScrolled
                  ? "border-ocean/20 hover:border-ocean hover:bg-ocean/10 text-foreground"
                  : "border-white/30 hover:border-white hover:bg-white/10 text-white"
              )}
            >
              <Globe className="w-4 h-4" />
              <span className="font-medium">{language.toUpperCase()}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors duration-300",
              isScrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border/20 animate-fade-in">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "block py-2 font-medium transition-colors",
                isActive("/")
                  ? "text-ocean"
                  : "text-foreground hover:text-ocean"
              )}
            >
              {t.nav.home}
            </Link>
            <Link
              to="/projects"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "block py-2 font-medium transition-colors",
                isActive("/projects")
                  ? "text-ocean"
                  : "text-foreground hover:text-ocean"
              )}
            >
              {t.nav.projects}
            </Link>
            <Link
              to="/mission"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "block py-2 font-medium transition-colors",
                isActive("/mission")
                  ? "text-ocean"
                  : "text-foreground hover:text-ocean"
              )}
            >
              {t.nav.mission}
            </Link>
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg border-2 border-ocean/20 hover:border-ocean hover:bg-ocean/10 text-foreground transition-all duration-300"
            >
              <Globe className="w-4 h-4" />
              <span className="font-medium">{language.toUpperCase()}</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
