import React, { useState, useEffect } from "react";
import { Shield, Radio, Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: language === "ko" ? "홈" : "Home", id: "hero" },
    { label: language === "ko" ? "프로젝트" : "Missions", id: "missions" },
    { label: language === "ko" ? "로그" : "Logs", id: "logs" },
    { label: language === "ko" ? "연락처" : "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 rounded-xl ${
        scrolled
          ? "glass glow-border py-3 shadow-2xl bg-[#062A3A]/70"
          : "glass border border-[#00D9FF]/20 py-4 bg-[#062A3A]/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => scrollToSection("hero")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <span className="font-display text-2xl font-bold tracking-wider text-white group-hover:text-glow-cyan transition-all">
              AI PORTFOLIO
            </span>
            <span className="w-2 h-2 rounded-full bg-[#00D9FF] pulse-glow shadow-[0_0_8px_#00D9FF]" />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-sans text-sm font-medium text-slate-400 hover:text-white hover:text-glow-cyan transition-all cursor-pointer relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00D9FF] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Status Indicator & Language Toggle */}
          <div className="hidden sm:flex items-center space-x-4">
            <div className="flex items-center px-3 py-1.5 rounded-full bg-[#062A3A]/60 border border-[#00D9FF]/20 text-xs text-[#00D9FF] font-mono tracking-wider">
              <Shield className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
              {language === "ko" ? "시스템 상태: 온라인" : "SYS_STATUS: ONLINE"}
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping ml-2 inline-block" />
            </div>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-[#00D9FF]/40 bg-[#062A3A]/40 hover:bg-[#00D9FF]/15 transition-all text-xs font-mono text-[#00D9FF] cursor-pointer group shadow-[0_0_10px_rgba(0,217,255,0.1)] hover:shadow-[0_0_15px_rgba(0,217,255,0.4)]"
            >
              <Globe className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform duration-300" />
              <span className={language === "ko" ? "text-white font-extrabold" : "text-slate-500 font-medium"}>KO</span>
              <span className="text-[#00D9FF]/30">/</span>
              <span className={language === "en" ? "text-white font-extrabold" : "text-slate-500 font-medium"}>EN</span>
            </button>
          </div>

          {/* Mobile Menu Toggle & Mobile Language Toggle (if sm is hidden) */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={toggleLanguage}
              className="sm:hidden flex items-center justify-center p-2 rounded-lg border border-[#00D9FF]/20 bg-[#062A3A]/30 text-[#00D9FF]"
            >
              <Globe className="w-4 h-4" />
              <span className="ml-1 text-[10px] font-mono font-bold uppercase">{language === "ko" ? "KO" : "EN"}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-400 hover:text-white transition-colors p-1"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#020617]/95 backdrop-blur-lg border-b border-white/10 px-4 pt-2 pb-6 space-y-4 font-mono">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left py-2 text-base font-medium text-slate-300 hover:text-[#00D9FF] transition-colors"
            >
              &gt; {link.label.toUpperCase()}
            </button>
          ))}
          <div className="pt-2 space-y-3">
            <div className="flex items-center px-3 py-2 rounded bg-[#062A3A]/40 border border-[#00D9FF]/20 text-xs text-[#00D9FF] justify-center">
              <Radio className="w-4 h-4 mr-2 animate-pulse" />
              {language === "ko" ? "시스템 활성화됨 // 지연 시간 안정적" : "SYSTEM ACTIVE // LATENCY STABLE"}
            </div>
            
            {/* Inline Language Selector for Mobile Drawer */}
            <button
              onClick={toggleLanguage}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF] hover:text-slate-950 transition-colors text-sm font-bold tracking-wider"
            >
              <Globe className="w-4 h-4" />
              <span>{language === "ko" ? "SWITCH TO ENGLISH (EN)" : "한국어로 변경 (KO)"}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
