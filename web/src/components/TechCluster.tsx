import React from "react";
import { TechCategory } from "../types";
import { useLanguage } from "../context/LanguageContext";

export default function TechCluster() {
  const { language } = useLanguage();

  const clusters: TechCategory[] = [
    {
      title: language === "ko" ? "백엔드 개발 // BACKEND" : "BACKEND",
      subtitle: language === "ko" ? "서버 로직 및 관계형 DB 설계" : "Server core & RDBMS design",
      techs: ["FastAPI (Python)", "PostgreSQL", "Pydantic Validation", "RESTful API Core", "SQLAlchemy ORM", "Secure Session Auth"],
    },
    {
      title: language === "ko" ? "프론트엔드 // FRONTEND" : "FRONTEND",
      subtitle: language === "ko" ? "인터랙티브 웹 대시보드 구축" : "Interactive web dashboards",
      techs: ["React 18+", "TypeScript", "Tailwind CSS", "Vite Bundler", "Lucide Icons", "Responsive UI State"],
    },
    {
      title: language === "ko" ? "인공지능 모델 // A.I." : "A.I. MODELS & AGENTS",
      subtitle: language === "ko" ? "거대 언어 모델 & 다중 에이전트" : "LLMs & Multi-Agent systems",
      techs: ["GPT-4o / GPT-4", "Claude 3.5 Sonnet", "Qwen 2.5-3B (Local)", "Llama 3 8B (Local)", "Sana 1.6B DiT (Local)", "LangGraph (Agent Work)"],
    },
    {
      title: language === "ko" ? "우주 인프라 // INFRA" : "INFRASTRUCTURE",
      subtitle: language === "ko" ? "컨테이너 배포 및 배포 시스템" : "Container operations & CI/CD",
      techs: ["Docker Engine", "Nginx Proxy", "Linux (Ubuntu/Bash)", "GitHub Actions CI/CD", "AWS / Cloud Run", "Grafana Monitoring"],
    },
    {
      title: language === "ko" ? "데이터 흐름 // DATA FLOW" : "DATA FLOW & VECTOR DB",
      subtitle: language === "ko" ? "수집 파이프라인 & 벡터 임베딩" : "Scraping, ETL & Vector embedding",
      techs: ["Web Crawling (BS4)", "Selenium Automation", "ChromaDB / Qdrant", "FAISS / Vector Index", "RAG Pipeline Orchestrator", "Semantic / Hybrid Search"],
    },
  ];

  return (
    <section id="tech-cluster" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-16">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">04.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {language === "ko" ? "기술 클러스터" : "Technology Clusters"}
          </h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>

        {/* Technology Cluster Cards - Responsive grid to fit all 5 clusters beautifully */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {clusters.map((cluster, index) => (
            <div 
              key={index}
              className="p-5 glass hover:glow-border bg-[#062A3A]/10 hover:bg-[#062A3A]/25 transition-all duration-300 group shadow-lg border-slate-900 flex flex-col justify-between"
            >
              <div>
                {/* Category Title */}
                <div className="border-b border-slate-800/80 pb-3 mb-4">
                  <h3 className="font-mono text-xs font-bold text-[#00D9FF] tracking-widest uppercase truncate">
                    {cluster.title}
                  </h3>
                  <span className="text-[10px] text-slate-500 font-sans block mt-1 leading-snug">
                    {cluster.subtitle}
                  </span>
                </div>

                {/* Technologies List */}
                <ul className="space-y-2.5 font-mono text-[11px] text-slate-400">
                  {cluster.techs.map((tech, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] group-hover:bg-[#00D9FF] transition-colors shrink-0" />
                      <span className="group-hover:text-white transition-colors truncate">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Little telemetry accent for sci-fi mood */}
              <div className="mt-6 border-t border-slate-900/40 pt-2 font-mono text-[8px] text-slate-600 flex justify-between uppercase">
                <span>NODE_SECURE</span>
                <span>CLUSTER_0{index + 1}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
