import React from "react";
import { Github, Mail, MapPin, Radio, Shield, Terminal } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();

  return (
    <section id="contact" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center space-x-3 mb-16">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">05.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {language === "ko" ? "관제 통신망 업링크" : "Control Terminal Uplink"}
          </h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>

        {/* Centered Sci-Fi Terminal Coordinates Deck */}
        <div className="rounded-2xl glass glow-border overflow-hidden shadow-2xl bg-[#062A3A]/10 border-slate-900">
          
          {/* Mock Console Topbar */}
          <div className="bg-[#030d16] border-b border-[#00D9FF]/10 px-6 py-4 flex items-center justify-between font-mono text-xs text-slate-500">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-[#00D9FF]" />
              <span className="text-slate-400">NEXUS_UPLINK_STATION_v2.5</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>TERMINAL_ONLINE</span>
            </div>
          </div>

          <div className="p-8 sm:p-12 space-y-10 text-center">
            
            {/* Header Description */}
            <div className="max-w-2xl mx-auto space-y-4">
              <h3 className="font-display text-2xl font-extrabold text-white tracking-wide">
                {language === "ko" ? "보안 궤도 통신 주파수" : "Secure Orbital Frequency"}
              </h3>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                {language === "ko"
                  ? "포트폴리오 설계, 인공지능 에이전트 모델 수립 및 다양한 시스템 아키텍처 연동 문의를 위한 보안 게이트웨이 주소입니다. 상시 업링크가 연결되어 있어 전송된 텔레메트리 신호는 로컬 메인프레임으로 즉각 동기화됩니다."
                  : "Secure gateway coordinates for portfolio reviews, AI Agent system integration, and software engineering consultations. Our uplink frequency is constantly active for receiving telemetry signals directly into our local mainframe."}
              </p>
            </div>

            {/* Coordinates Grid (4 centered cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs text-left">
              
              {/* Direct Uplink Email */}
              <div className="flex flex-col justify-between p-5 rounded-xl bg-[#020617]/70 border border-slate-850 hover:border-[#00D9FF]/30 transition-all group">
                <div className="space-y-3">
                  <span className="p-2 w-9 h-9 rounded-lg bg-[#062A3A]/40 border border-slate-800 flex items-center justify-center text-[#00D9FF] group-hover:bg-[#00D9FF]/10 transition-all">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] font-bold">
                      {language === "ko" ? "직통 업링크 이메일" : "Uplink Email"}
                    </span>
                    <a 
                      href="mailto:onechamp965@gmail.com" 
                      className="text-white hover:text-[#00D9FF] transition-colors text-xs font-bold break-all"
                    >
                      onechamp965@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* GitHub Link */}
              <div className="flex flex-col justify-between p-5 rounded-xl bg-[#020617]/70 border border-slate-850 hover:border-[#00D9FF]/30 transition-all group">
                <div className="space-y-3">
                  <span className="p-2 w-9 h-9 rounded-lg bg-[#062A3A]/40 border border-slate-800 flex items-center justify-center text-[#00D9FF] group-hover:bg-[#00D9FF]/10 transition-all">
                    <Github className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] font-bold">
                      {language === "ko" ? "깃허브 터미널" : "GitHub Terminal"}
                    </span>
                    <a 
                      href="https://github.com/onechamp965" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#00D9FF] transition-colors text-xs font-bold break-all"
                    >
                      github.com/onechamp965
                    </a>
                  </div>
                </div>
              </div>

              {/* Node Ground Location */}
              <div className="flex flex-col justify-between p-5 rounded-xl bg-[#020617]/70 border border-slate-850 hover:border-[#00D9FF]/30 transition-all group">
                <div className="space-y-3">
                  <span className="p-2 w-9 h-9 rounded-lg bg-[#062A3A]/40 border border-slate-800 flex items-center justify-center text-[#38BDF8] group-hover:bg-[#38BDF8]/10 transition-all">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] font-bold">
                      {language === "ko" ? "노드 고유 위치" : "Node Ground Location"}
                    </span>
                    <span className="text-white font-bold text-xs leading-relaxed">
                      {language === "ko" ? "경북소프트웨어마이스터고등학교" : "Gyeongbuk Software Meister HS"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Encryption Status (TLS_1.3_AES_256_GCM) */}
              <div className="flex flex-col justify-between p-5 rounded-xl bg-[#020617]/70 border border-slate-850 hover:border-[#00D9FF]/30 transition-all group">
                <div className="space-y-3">
                  <span className="p-2 w-9 h-9 rounded-lg bg-[#062A3A]/40 border border-slate-800 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/10 transition-all">
                    <Radio className="w-4 h-4 animate-pulse" />
                  </span>
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] font-bold">
                      {language === "ko" ? "통신 보안 암호화 상태" : "Encryption Status"}
                    </span>
                    <span className="text-emerald-400 font-bold text-xs">
                      TLS_1.3_AES_256_GCM
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Telemetry Note */}
            <div className="border-t border-slate-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between font-mono text-[10px] text-slate-500 gap-2">
              <span className="flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5 text-[#00D9FF]" />
                <span>{language === "ko" ? "기밀 보안 인증 세션 수립 완료" : "CONFIDENTIAL SECURITY AUTH ESTABLISHED"}</span>
              </span>
              <span className="text-emerald-400 uppercase">
                ● TLS_v1.3_ACTIVE
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
