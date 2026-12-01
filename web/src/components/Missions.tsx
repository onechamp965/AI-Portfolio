import React from "react";
import { ArrowUpRight, ClipboardCheck, Home, MoonStar, Music2, ScanSearch } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Missions() {
  const { language } = useLanguage();
  const projects = [
    {
      id: "01",
      title: "SONORA",
      subtitle: language === "ko" ? "무료 AI 음악 브리프 스튜디오" : "Free AI music brief studio",
      description: language === "ko"
        ? "가사, 감정, 장르와 보컬 특성을 정리해 음악 생성 도구에 전달할 프롬프트를 만듭니다. 초안은 브라우저에 저장됩니다."
        : "Shape lyrics, mood, genre, and vocal traits into a brief for a music generation tool. Drafts stay in the browser.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      features: language === "ko"
        ? ["곡 콘셉트와 가사 작성", "보컬·장르 디렉션 구성", "프롬프트 미리보기와 복사·내보내기"]
        : ["Write a song concept and lyrics", "Set vocal and genre direction", "Preview, copy, and export the prompt"],
      href: "./portfolio-projects/sonora/index.html",
      icon: <Music2 className="w-5 h-5" />,
    },
    {
      id: "02",
      title: "Review Ready",
      subtitle: language === "ko" ? "코드 리뷰 데스크" : "Code review desk",
      description: language === "ko"
        ? "변경 요약과 리뷰 관점을 한 화면에 모아 코멘트 초안을 작성하는 브라우저 기반 도구입니다."
        : "A browser-based workspace for collecting change notes, review checks, and comment drafts in one place.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage", "Clipboard API"],
      features: language === "ko"
        ? ["8개 리뷰 관점 체크리스트", "작성 내용과 진행률 자동 저장", "Markdown 복사 또는 다운로드"]
        : ["Eight review checklist items", "Automatic draft and progress saving", "Copy or download Markdown"],
      href: "./portfolio-projects/review-ready/index.html",
      icon: <ClipboardCheck className="w-5 h-5" />,
    },
    {
      id: "03",
      title: "집값표",
      subtitle: language === "ko" ? "부동산 매물 현금흐름 계산기" : "Property cash flow calculator",
      description: language === "ko"
        ? "매입 비용, 보증금, 월세, 공실, 유지비와 대출을 입력해 예상 현금흐름과 수익 지표를 비교합니다."
        : "Compare estimated cash flow and return metrics from purchase costs, rent, vacancy, upkeep, and financing.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage", "CSV"],
      features: language === "ko"
        ? ["월 현금흐름과 현금 수익률", "대출 상환액·DSCR·손익분기 공실률", "시나리오 저장과 CSV 내보내기"]
        : ["Monthly cash flow and cash yield", "Loan payment, DSCR, and break-even vacancy", "Save scenarios and export CSV"],
      href: "./portfolio-projects/landcalc/index.html",
      icon: <Home className="w-5 h-5" />,
    },
    {
      id: "04",
      title: "Spec Gap",
      subtitle: language === "ko" ? "요구사항 누락 탐지기" : "Requirements gap reviewer",
      description: language === "ko"
        ? "기획 초안의 모호한 표현과 누락된 사용자 상태를 원문 근거와 확인 질문으로 정리합니다."
        : "Surface ambiguous wording and missing user states with source evidence and review questions.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      features: language === "ko"
        ? ["모호한 표현과 완료 조건 점검", "예외·권한·저장·접근성 질문", "원문 행 번호와 Markdown 내보내기"]
        : ["Check ambiguous terms and acceptance criteria", "Review edge cases, access, persistence, and accessibility", "Source line references and Markdown export"],
      href: "./portfolio-projects/spec-gap/index.html",
      icon: <ScanSearch className="w-5 h-5" />,
    },
    {
      id: "05",
      title: "Last Light",
      subtitle: language === "ko" ? "다섯 밤의 생존 게임" : "A five-night survival game",
      description: language === "ko"
        ? "밤마다 행동을 선택하고 불씨와 체력을 관리해 등대에 도착하는 짧은 선택형 게임입니다."
        : "A short choice-driven game about managing warmth and health on a five-night journey to a lighthouse.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      features: language === "ko"
        ? ["자원 관리와 선택형 사건", "행동에 따라 달라지는 진행", "새로고침 후 이어하기"]
        : ["Resource management and events", "Choices shape each night", "Resume after reloading"],
      href: "./portfolio-projects/last-light/index.html",
      icon: <MoonStar className="w-5 h-5" />,
    },
  ];

  return (
    <section id="missions" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">02.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {language === "ko" ? "프로젝트" : "Projects"}
          </h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project) => (
            <article key={project.id} className="p-6 sm:p-7 glass bg-[#062A3A]/15 border border-slate-800/80 rounded-2xl flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-6">
                <span className="p-3 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/20 text-[#00D9FF]">{project.icon}</span>
                <span className="font-mono text-xs tracking-widest text-slate-500">PROJECT {project.id}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
              <p className="text-[#38BDF8] text-sm mt-1">{project.subtitle}</p>
              <p className="text-sm leading-relaxed text-slate-300 mt-5 min-h-20">{project.description}</p>
              <div className="mt-5">
                <h4 className="font-mono text-[10px] tracking-widest uppercase text-slate-500 mb-2">{language === "ko" ? "핵심 기능" : "FEATURES"}</h4>
                <ul className="space-y-2">
                  {project.features.map((feature) => <li key={feature} className="flex gap-2 text-xs text-slate-300"><span className="text-[#00D9FF]">✦</span><span>{feature}</span></li>)}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {project.stack.map((tech) => <span key={tech} className="px-2 py-1 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-300">{tech}</span>)}
              </div>
              <a href={project.href} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] hover:text-white transition-colors" target="_blank" rel="noreferrer">
                {language === "ko" ? "데모 실행" : "Open demo"}<ArrowUpRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
