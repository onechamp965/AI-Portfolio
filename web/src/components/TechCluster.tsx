import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function TechCluster() {
  const { language } = useLanguage();
  const clusters = language === "ko" ? [
    { title: "기획과 리뷰", subtitle: "문제를 명확한 작업과 품질 기준으로 전환", items: ["사용자 문제 정의", "기능 범위와 흐름 설계", "코드 리뷰 체크리스트", "트러블슈팅 문서화"] },
    { title: "웹 UI", subtitle: "브라우저에서 바로 쓰는 제품 구현", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"] },
    { title: "제품 기능", subtitle: "유료 API 없이 작동하는 기본 기능", items: ["localStorage", "Clipboard API", "Markdown 내보내기", "반응형 레이아웃"] },
  ] : [
    { title: "Planning & review", subtitle: "Turn problems into scope and quality checks", items: ["User problem framing", "Feature flow and scope", "Code review checklists", "Troubleshooting notes"] },
    { title: "Web UI", subtitle: "Build products that run in a browser", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"] },
    { title: "Product features", subtitle: "Useful workflows without paid APIs", items: ["localStorage", "Clipboard API", "Markdown export", "Responsive layouts"] },
  ];

  return (
    <section id="tech-cluster" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">04.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{language === "ko" ? "일하는 방식과 스택" : "How I work & stack"}</h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {clusters.map((cluster) => (
            <article key={cluster.title} className="p-6 glass bg-[#062A3A]/10 border border-slate-800/80 rounded-2xl">
              <h3 className="font-bold text-[#00D9FF]">{cluster.title}</h3>
              <p className="text-xs text-slate-400 mt-2">{cluster.subtitle}</p>
              <ul className="mt-5 space-y-2">
                {cluster.items.map((item) => <li key={item} className="flex items-center gap-2 text-xs font-mono text-slate-300"><span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
