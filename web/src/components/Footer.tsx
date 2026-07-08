import React from "react";
import { Github, Linkedin, Shield } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="border-t border-slate-900 bg-[#020617] py-12 z-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-slate-500">
          
          {/* Logo & Legal block */}
          <div className="flex items-center space-x-3">
            <span className="font-display font-bold text-white tracking-wider text-sm">NEXUS</span>
            <span className="text-slate-700">|</span>
            <span className="text-[11px]">
              {language === "ko" ? "© 2026 NEXUS 궤도 엔지니어링" : "© 2026 NEXUS Orbital Engineering"}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-8">
            <a 
              href="https://github.com" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center space-x-1.5 hover:text-[#00D9FF] transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center space-x-1.5 hover:text-[#38BDF8] transition-all"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Location terminal indicator (replicated from image 5) */}
          <div className="flex items-center space-x-2 text-emerald-500/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="tracking-widest font-mono text-[10px] uppercase">
              {language === "ko" ? "노드 위치: 127.0.0.1" : "NODE_LOCATION: 127.0.0.1"}
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
