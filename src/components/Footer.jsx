import React from "react";
import { Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import Logo from "./Logo";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-b from-muted/50 to-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Organization Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Logo />
              <span className="font-serif text-lg font-bold text-foreground">
                EGLM
              </span>
            </div>
            <p className="text-muted-foreground">{t.footer.legal}</p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-ocean transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-ocean transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-ocean transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@eglm.org"
                  className="text-muted-foreground hover:text-ocean transition-colors flex items-center space-x-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.footer.contact}</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-ocean transition-colors"
                >
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-ocean transition-colors"
                >
                  {t.footer.terms}
                </a>
              </li>
            </ul>
          </div>

          {/* Bible Verse */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Scripture
            </h3>
            <blockquote className="italic text-muted-foreground border-l-4 border-gold/30 pl-4">
              <p className="mb-2">{t.footer.verse}</p>
              <cite className="text-sm font-semibold text-gold">
                {t.footer.verseRef}
              </cite>
            </blockquote>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30">
          <p className="text-center text-sm text-muted-foreground">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
