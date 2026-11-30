import React from "react";
import { Github, Mail } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();
  return (
    <section id="contact" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">05.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{language === "ko" ? "연락처" : "Contact"}</h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a href="mailto:onechamp965@gmail.com" className="p-6 glass bg-[#062A3A]/15 border border-slate-800 rounded-xl flex items-center gap-4 hover:border-[#00D9FF]/50 transition-colors">
            <Mail className="w-6 h-6 text-[#00D9FF]" />
            <span><span className="block text-xs text-slate-500">EMAIL</span><span className="text-sm text-white">onechamp965@gmail.com</span></span>
          </a>
          <a href="https://github.com/onechamp965" target="_blank" rel="noreferrer" className="p-6 glass bg-[#062A3A]/15 border border-slate-800 rounded-xl flex items-center gap-4 hover:border-[#00D9FF]/50 transition-colors">
            <Github className="w-6 h-6 text-[#00D9FF]" />
            <span><span className="block text-xs text-slate-500">GITHUB</span><span className="text-sm text-white">github.com/onechamp965</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
