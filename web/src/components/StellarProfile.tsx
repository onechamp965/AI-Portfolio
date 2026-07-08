import React from "react";
import { Brain, Database, Globe, Zap, Cpu, Compass } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function StellarProfile() {
  const { language } = useLanguage();

  const focusAreas = [
    {
      title: language === "ko" ? "LLM & RAG" : "LLM & RAG",
      description: language === "ko" 
        ? "지능형 에이전트 체인 및 시맨틱 검색 파이프라인 구축."
        : "Building intelligent agent chains and semantic search pipelines.",
      icon: <Brain className="w-6 h-6 text-[#00D9FF]" />,
    },
    {
      title: language === "ko" ? "엔진 코어" : "Engine Core",
      description: language === "ko"
        ? "고성능 벡터 데이터베이스 및 백엔드 파이프라인 설계."
        : "Designing high-performance vector database and backend pipelines.",
      icon: <Database className="w-6 h-6 text-[#38BDF8]" />,
    },
    {
      title: language === "ko" ? "멀티 클라우드" : "Multi Cloud",
      description: language === "ko"
        ? "쿠버네티스 분산 노드 제어 및 모델 부하 분산."
        : "Kubernetes distributed node control and model load balancing.",
      icon: <Globe className="w-6 h-6 text-[#00D9FF]" />,
    },
    {
      title: language === "ko" ? "데이터 흐름" : "Data Flow",
      description: language === "ko"
        ? "실시간 대용량 메시지 스트리밍 및 고성능 ETL 제어."
        : "Real-time large-scale message streaming and high-performance ETL.",
      icon: <Zap className="w-6 h-6 text-[#38BDF8]" />,
    },
  ];

  const missionLog = [
    {
      stardate: language === "ko" ? "연구 및 학계" : "ACADEMIC & RESEARCH",
      role: language === "ko" ? "인공지능과 전공생 // AI 에이전트 연구" : "AI Major Student & Agent Researcher",
      vessel: language === "ko" ? "경북소프트웨어마이스터고" : "Gyeongbuk Software Meister High School",
      details: language === "ko"
        ? "인공지능과를 전공 중이며, 자율적 다중 에이전트 시스템(Multi-Agent System), 실시간 검색 증강 생성(RAG), 고성능 임베딩 기반 검색 및 이메일/문서 에이전트 연동 연구에 깊은 열정을 쏟고 있습니다."
        : "Currently majoring in Artificial Intelligence. Passionate about autonomous Multi-Agent systems, Retrieval-Augmented Generation (RAG), high-performance embedding search, and automated agent pipelines.",
    },
    {
      stardate: language === "ko" ? "수상 경력 // AWARD" : "AWARD",
      role: language === "ko" ? "교내 아이디어 대회 동상 수상" : "Bronze Prize - In-School Idea Competition",
      vessel: language === "ko" ? "교내 공모전" : "School Idea Competition",
      details: language === "ko"
        ? "창의적이고 정교한 AI 기반 아키텍처 설계와 사용자 중심의 실질적 가치를 도출하여 교내 아이디어 대회 동상을 수상하였습니다."
        : "Recognized with a Bronze Prize for designing an innovative AI service architecture and delivering practical user-centric value in the school competition.",
    },
    {
      stardate: language === "ko" ? "수상 경력 // AWARD" : "AWARD",
      role: language === "ko" ? "방학 기간 레벨업 프로젝트 장려상 수상" : "Encouragement Prize - Level-up Project",
      vessel: language === "ko" ? "방학 스크럼 프로젝트" : "Vacation Intensive Dev Sprint",
      details: language === "ko"
        ? "방학 기간 내 고도화 개발 스프린트를 진행하여, 신속하고 안정적인 기능 통합과 AI 모델 서빙 능력을 인정받아 장려상을 수상하였습니다."
        : "Awarded the Encouragement Prize during the intensive vacation software project sprint, recognized for rapid feature integration and AI serving systems.",
    },
  ];

  return (
    <section id="profile" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">01.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {language === "ko" ? "스테이션 프로필" : "Station Profile"}
          </h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Brief and Expertise Deck */}
          <div className="lg:col-span-6 space-y-8">
            <div className="p-6 glass bg-[#062A3A]/20">
              <p className="text-slate-300 font-sans text-base leading-relaxed">
                {language === "ko" 
                  ? "현재 인공지능(AI)과를 전공하고 있으며, 실전성 높은 자율적 AI 에이전트 모델 개발과 혁신적인 기계 학습 연구에 큰 관심을 갖고 탐구하고 있습니다. 학술적 기초와 고성능 설계 프레임워크를 연동하여 가치 있는 엔지니어링 결과물을 만들어내는 것에 집중합니다."
                  : "Currently majoring in Artificial Intelligence, deeply focused on developing autonomous AI Agent models and exploring innovative machine learning research. Passionate about merging academic principles with high-performance engineering to build real-world systems."}
              </p>
            </div>
 
            {/* Expertise grid cards (Image reference 2) */}
            <div className="grid grid-cols-2 gap-4">
              {focusAreas.map((area, index) => (
                <div 
                  key={index}
                  className="p-6 glass hover:glow-border bg-[#04111C]/25 hover:bg-[#062A3A]/45 transition-all duration-300 group cursor-default"
                >
                  <div className="mb-4 p-2.5 w-11 h-11 rounded-lg bg-[#062A3A]/40 border border-slate-800 group-hover:border-[#00D9FF]/30 group-hover:bg-[#062A3A]/60 transition-all flex items-center justify-center">
                    {area.icon}
                  </div>
                  <h3 className="font-display text-base font-semibold text-white tracking-wide group-hover:text-[#00D9FF] transition-all">
                    {area.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-sans">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Mission Log / Experience Timeline */}
          <div className="lg:col-span-6 pl-0 lg:pl-8">
            <h3 className="font-display text-2xl font-bold text-white mb-8 tracking-wide">
              {language === "ko" ? "미션 로그 (연구 및 수상)" : "Mission Log (Studies & Awards)"}
            </h3>

            <div className="relative border-l border-[#00D9FF]/20 pl-6 ml-1 space-y-12">
              {missionLog.map((log, index) => (
                <div key={index} className="relative group">
                  
                  {/* Timeline bullet */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border border-[#00D9FF]/40 bg-[#020617] flex items-center justify-center group-hover:border-[#00D9FF] transition-all duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] animate-pulse" />
                  </span>

                  {/* Log Content */}
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-[#00D9FF]/80 tracking-widest block uppercase">
                      {log.stardate}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white tracking-wide group-hover:text-glow-sky transition-all duration-300">
                      {log.role} <span className="text-slate-500 text-sm font-medium">@ {log.vessel}</span>
                    </h4>
                    <p className="text-slate-400 font-sans text-sm leading-relaxed pt-1.5">
                      {log.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
