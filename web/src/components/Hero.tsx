import React from "react";
import { motion } from "motion/react";
import { Compass, Network, Activity, Cpu, Database, CpuIcon } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { language } = useLanguage();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-36 pb-20 flex flex-col justify-center overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Main Panel matching the Immersive UI hero-panel layout */}
        <div className="glass glow-border p-8 md:p-12 relative overflow-hidden bg-[#062A3A]/20 rounded-2xl">
          
          {/* Decorative background orbits exactly from mockup */}
          <div className="absolute w-[400px] h-[400px] rounded-full border border-[#00D9FF]/5 -top-24 -left-24 pointer-events-none" />
          <div className="absolute w-[600px] h-[600px] rounded-full border border-[#00D9FF]/5 -top-36 -left-36 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Side: System Information & Call to Actions */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6">
              
              {/* Version Badge */}
              <div className="space-y-1">
                <div className="label font-mono text-[#38BDF8] text-xs font-bold tracking-widest uppercase">
                  {language === "ko" ? "개인용 AI 배포 터미널" : "PERSONAL AI DEPLOYMENT TERMINAL"}
                </div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#062A3A]/60 border border-[#00D9FF]/20 text-[10px] font-mono text-[#00D9FF]">
                  <span className="w-2 h-2 rounded-full bg-[#00D9FF] pulse-glow" />
                  <span className="tracking-widest">
                    {language === "ko" ? "코스믹 V3.14 배포 완료" : "COSMIC V3.14 DEPLOYED"}
                  </span>
                </div>
              </div>

              {/* Main Displays */}
              <div className="space-y-4">
                <h1 className="font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-white leading-none">
                  NEXUS
                </h1>
                <div className="flex items-center space-x-3 text-[#00D9FF] text-lg font-mono">
                  <Compass className="w-5 h-5 text-[#00D9FF] animate-spin-slow" />
                  <span className="tracking-wide">
                    {language === "ko" ? "AI 및 데이터 엔지니어링 포트폴리오" : "AI & DATA ENGINEERING PORTFOLIO"}
                  </span>
                </div>
                <p className="max-w-xl text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                  {language === "ko" ? (
                    <>
                      <strong className="text-white">신경망 아키텍처</strong>, <strong className="text-[#38BDF8]">RAG 시스템</strong>, 그리고 <strong className="text-white">자율형 데이터 파이프라인</strong>을 설계하며, 오프라인 상의 초고성능 로컬 추론 기술의 발전을 개척하고 있습니다.
                    </>
                  ) : (
                    <>
                      Designing <strong className="text-white">Neural Architectures</strong>, <strong className="text-[#38BDF8]">RAG Systems</strong>, and <strong className="text-white">Autonomous Data Pipelines</strong>, pioneering high-performance local offline inference.
                    </>
                  )}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => scrollToSection("missions")}
                  className="inline-flex items-center space-x-2 bg-[#00D9FF] hover:bg-[#38BDF8] text-slate-950 font-mono text-xs font-bold px-6 py-3 rounded-lg shadow-[0_0_15px_rgba(0,217,255,0.4)] transition-all cursor-pointer uppercase tracking-wider"
                >
                  <span>{language === "ko" ? "미션 탐색" : "EXPLORE MISSIONS"}</span>
                  <Compass className="w-4 h-4" />
                </button>
              </div>
            </div>


            {/* Right Side: Animated Celestial Gravity Engine / Solar System */}
            <div className="lg:col-span-5 flex justify-center items-center relative h-[380px] w-full" style={{ perspective: "1000px" }}>
              {/* Tilted 3D Orbit Board */}
              <div 
                className="absolute w-[380px] h-[380px] flex items-center justify-center"
                style={{ 
                  transform: "rotateX(60deg) rotateY(-15deg)", 
                  transformStyle: "preserve-3d" 
                }}
              >
                
                {/* Vertical Core Data Transmission Axis */}
                <div 
                  className="absolute w-[2px] h-[320px] bg-gradient-to-b from-transparent via-[#00D9FF] to-transparent pointer-events-none"
                  style={{ 
                    transform: "rotateX(-60deg) rotateY(15deg)",
                    zIndex: 20
                  }} 
                />

                {/* Vertical Core Ring (Gyroscope style) */}
                <div 
                  className="absolute w-[180px] h-[180px] rounded-full border border-[#00D9FF]/20 pointer-events-none"
                  style={{ 
                    transform: "rotateY(90deg) rotateX(15deg)",
                    borderStyle: "dashed"
                  }} 
                />

                {/* Secondary diagonal orbit plane for multi-axis depth */}
                <div 
                  className="absolute w-[290px] h-[290px] rounded-full border border-[#38BDF8]/10 pointer-events-none"
                  style={{ 
                    transform: "rotateY(-45deg) rotateX(30deg)",
                    borderStyle: "dashed"
                  }} 
                />

                {/* Core Star (Sun / AI CPU Core) - Counter-rotated to face the viewer */}
                <div 
                  className="relative z-10 w-24 h-24 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fef08a_0%,#f59e0b_35%,#ea580c_65%,#7c2d12_100%)] flex flex-col items-center justify-center shadow-[0_0_60px_rgba(251,191,36,0.95),inset_-4px_-4px_12px_rgba(0,0,0,0.6)]"
                  style={{ 
                    transform: "rotateX(-60deg) rotateY(15deg)",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <span className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-20" />
                  <span className="font-mono text-[10px] font-bold text-amber-950 tracking-tighter z-10 drop-shadow-md">AI CORE</span>
                  <span className="font-mono text-[8.5px] text-amber-950/90 font-extrabold z-10 uppercase tracking-wide drop-shadow-md">v3.14</span>
                </div>

                {/* Orbit 1: Inner Planet (FastAPI Node) */}
                <div 
                  className="absolute w-[170px] h-[170px] rounded-full border border-[#00D9FF]/20 orbit-container"
                  style={{ 
                    "--period": "10s",
                    transformStyle: "preserve-3d"
                  } as React.CSSProperties}
                >
                  {/* Planet with counter-rotation so it stays vertical */}
                  <div 
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#cbd5e1_40%,#64748b_75%,#1e293b_100%)] shadow-[0_0_15px_rgba(255,255,255,0.7),inset_-2px_-2px_6px_rgba(0,0,0,0.8)]"
                    style={{ transform: "rotateX(-60deg) rotateY(15deg)" }}
                  />
                </div>

                {/* Orbit 2: RAG Nodes (Ollama / Local Inference) */}
                <div 
                  className="absolute w-[240px] h-[240px] rounded-full border border-[#38BDF8]/25 orbit-container"
                  style={{ 
                    "--period": "18s",
                    transformStyle: "preserve-3d"
                  } as React.CSSProperties}
                >
                  <div 
                    className="absolute top-1/4 right-0 w-7 h-7 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fed7aa_0%,#f97316_40%,#c2410c_75%,#431407_100%)] shadow-[0_0_18px_rgba(249,115,22,0.75),inset_-2px_-2px_6px_rgba(0,0,0,0.8)]"
                    style={{ transform: "rotateX(-60deg) rotateY(15deg)" }}
                  />
                </div>

                {/* Orbit 3: Data Vector Planet (Qdrant Vector DB) */}
                <div 
                  className="absolute w-[320px] h-[320px] rounded-full border border-[#00D9FF]/30 orbit-container"
                  style={{ 
                    "--period": "28s",
                    transformStyle: "preserve-3d"
                  } as React.CSSProperties}
                >
                  {/* Glowing Vector Planet with its own mini orbiting moon */}
                  <div 
                    className="absolute bottom-1/4 left-0 w-10 h-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,#e0f7fa_0%,#00d9ff_35%,#0284c7_70%,#082f49_100%)] shadow-[0_0_26px_rgba(0,217,255,0.9),inset_-3px_-3px_8px_rgba(0,0,0,0.8)] flex items-center justify-center"
                    style={{ transform: "rotateX(-60deg) rotateY(15deg)", transformStyle: "preserve-3d" }}
                  >
                    {/* Ring around the planet */}
                    <div className="absolute w-16 h-16 border-2 border-[#00D9FF]/40 rounded-full opacity-70" style={{ transform: "rotateX(75deg)" }} />
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_8px_#ffffff]" />
                  </div>
                </div>

                {/* Orbit 4: Deep Storage Node (PostgreSQL Cluster) */}
                <div 
                  className="absolute w-[390px] h-[390px] rounded-full border border-dashed border-slate-700/60 orbit-container"
                  style={{ 
                    "--period": "45s",
                    transformStyle: "preserve-3d"
                  } as React.CSSProperties}
                >
                  <div 
                    className="absolute top-2/3 right-1/4 w-7 h-7 rounded-full bg-[radial-gradient(circle_at_30%_30%,#93c5fd_0%,#3b82f6_40%,#1d4ed8_75%,#1e3a8a_100%)] shadow-[0_0_18px_rgba(59,130,246,0.7),inset_-2px_-2px_6px_rgba(0,0,0,0.8)]"
                    style={{ transform: "rotateX(-60deg) rotateY(15deg)" }}
                  />
                </div>

              </div>
            </div>

          </div>

          {/* Bottom metadata panel exactly from Immersive UI specification */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-6 relative z-10">
            <div className="font-mono text-xs">
              <div className="label text-[#38BDF8] font-bold text-[9px] uppercase tracking-widest">
                {language === "ko" ? "코어 모델" : "CORE MODEL"}
              </div>
              <span className="text-white font-medium">Qwen2.5 32B Instruct</span>
            </div>
            <div className="font-mono text-xs">
              <div className="label text-[#38BDF8] font-bold text-[9px] uppercase tracking-widest">
                {language === "ko" ? "데이터베이스" : "DATABASE"}
              </div>
              <span className="text-white font-medium">Qdrant Vector DB</span>
            </div>
            <div className="font-mono text-xs">
              <div className="label text-[#38BDF8] font-bold text-[9px] uppercase tracking-widest">
                {language === "ko" ? "지역 노드" : "LOCAL NODE"}
              </div>
              <span className="text-white font-medium">Local Mac M4 Studio</span>
            </div>
            <div className="font-mono text-xs">
              <div className="label text-[#38BDF8] font-bold text-[9px] uppercase tracking-widest">
                {language === "ko" ? "신호 강도" : "SIGNAL STRENGTH"}
              </div>
              <span className="text-emerald-400 font-bold">
                {language === "ko" ? "94% 정상 (NOMINAL)" : "94% NOMINAL"}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
