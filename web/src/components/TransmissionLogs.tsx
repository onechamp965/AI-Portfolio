import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function TransmissionLogs() {
  const { language } = useLanguage();
  const items = language === "ko" ? [
    { project: "SONORA", title: "클립보드 권한이 없는 환경에서도 복사 흐름 유지", problem: "브라우저 정책에 따라 Clipboard API가 실패할 수 있었습니다.", solution: "대체 복사 경로와 완료·실패 안내를 추가해 사용자가 다음 행동을 알 수 있게 했습니다." },
    { project: "Review Ready", title: "체크리스트와 초안의 새로고침 복원", problem: "작성 중 페이지를 다시 열면 진행 내용을 잃을 수 있었습니다.", solution: "입력과 체크 상태를 로컬 저장하고, 저장 데이터 오류도 안전하게 처리했습니다." },
    { project: "Last Light", title: "자원 고갈과 턴 종료 상태 정리", problem: "자원이 0 아래로 내려가면 게임 상태가 모순될 수 있었습니다.", solution: "자원 하한과 즉시 종료 조건을 적용하고 행동 결과를 로그에 연결했습니다." },
  ] : [
    { project: "SONORA", title: "Keep copy usable when clipboard access is blocked", problem: "Browser policy can prevent Clipboard API access.", solution: "Added a fallback path and clear success or failure feedback." },
    { project: "Review Ready", title: "Restore checklist and draft after reload", problem: "A refresh could otherwise discard review progress.", solution: "Persisted inputs and checks locally, with safe handling for invalid saved data." },
    { project: "Last Light", title: "Keep resource depletion and game state consistent", problem: "Resources below zero could leave the game in an invalid state.", solution: "Added resource lower bounds, a terminal state, and action-linked event logs." },
  ];

  return (
    <section id="logs" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">03.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{language === "ko" ? "문제 해결 기록" : "Problem-solving notes"}</h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item) => (
            <article key={item.project} className="p-6 glass bg-[#062A3A]/15 border border-slate-800/80 rounded-2xl">
              <span className="font-mono text-xs tracking-widest text-[#38BDF8]">{item.project}</span>
              <h3 className="text-white font-bold text-lg mt-3 leading-snug">{item.title}</h3>
              <p className="text-xs text-slate-400 mt-5 leading-relaxed"><strong className="text-slate-200">{language === "ko" ? "문제" : "Problem"} · </strong>{item.problem}</p>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed"><strong className="text-[#00D9FF]">{language === "ko" ? "해결" : "Fix"} · </strong>{item.solution}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
