import React from "react";
import { Github } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  return (
    <footer className="border-t border-slate-900 bg-[#020617] py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <span>{language === "ko" ? "AI 개발자 포트폴리오 · 2026" : "AI Developer Portfolio · 2026"}</span>
        <a href="https://github.com/onechamp965" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#00D9FF] transition-colors"><Github className="w-4 h-4" />github.com/onechamp965</a>
      </div>
    </footer>
  );
}
