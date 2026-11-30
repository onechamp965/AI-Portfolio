import React from "react";
import { ClipboardList, Code2, MessageSquareCode, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function StellarProfile() {
  const { language } = useLanguage();
  const focusAreas = [
    { title: language === "ko" ? "문제 기획" : "Product thinking", description: language === "ko" ? "사용자 불편을 구체적인 문제와 작업 흐름으로 정리합니다." : "Turn user friction into clear problems and workflows.", icon: <ClipboardList className="w-6 h-6 text-[#00D9FF]" /> },
    { title: language === "ko" ? "AI 프로토타이핑" : "AI prototyping", description: language === "ko" ? "AI를 제품의 실제 사용 흐름 안에 배치합니다." : "Place AI capabilities inside useful product flows.", icon: <Sparkles className="w-6 h-6 text-[#38BDF8]" /> },
    { title: language === "ko" ? "코드 리뷰" : "Code review", description: language === "ko" ? "요구사항, 예외 흐름, 유지보수 관점을 살핍니다." : "Review requirements, edge cases, and maintainability.", icon: <MessageSquareCode className="w-6 h-6 text-[#00D9FF]" /> },
    { title: language === "ko" ? "웹 구현" : "Web implementation", description: language === "ko" ? "브라우저에서 바로 쓸 수 있는 작은 제품을 만듭니다." : "Build small products that run directly in the browser.", icon: <Code2 className="w-6 h-6 text-[#38BDF8]" /> },
  ];

  return (
    <section id="profile" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">01.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{language === "ko" ? "프로필" : "Profile"}</h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 p-7 glass bg-[#062A3A]/20 rounded-2xl">
            <p className="text-slate-200 text-lg leading-relaxed">
              {language === "ko"
                ? "AI 개발자로서 기획과 코드 리뷰를 중심으로 일해왔습니다. 사용자가 겪는 불편을 작동하는 작은 제품으로 바꾸고, 구현 과정에서는 요구사항과 품질을 함께 챙기는 데 관심이 있습니다."
                : "I am an AI developer whose work has focused on planning and code review. I enjoy turning everyday friction into small working products and keeping requirements and quality visible during implementation."}
            </p>
            <p className="mt-5 text-xs font-mono tracking-widest text-[#38BDF8]">{language === "ko" ? "관심 역할 · AI 개발 / 프로덕트 엔지니어링" : "FOCUS · AI DEVELOPMENT / PRODUCT ENGINEERING"}</p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusAreas.map((area) => (
              <div key={area.title} className="p-6 glass bg-[#04111C]/25 rounded-xl border border-slate-800/70">
                <div className="mb-4 p-2.5 w-11 h-11 rounded-lg bg-[#062A3A]/40 border border-slate-800 flex items-center justify-center">{area.icon}</div>
                <h3 className="font-display text-base font-semibold text-white">{area.title}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
