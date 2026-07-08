import React, { useState } from "react";
import { BookOpen, ExternalLink, X, Terminal, Clock, Eye, Cpu, Database, Award, Info } from "lucide-react";
import { TransmissionLog } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface DetailedModelLog extends TransmissionLog {
  company: string;
  projectsUsedIn: string;
  advantages: string[];
  gbUsed: string;
  architectureDetails: string;
}

export default function TransmissionLogs() {
  const [activeLog, setActiveLog] = useState<DetailedModelLog | null>(null);
  const { language } = useLanguage();

  const logs: DetailedModelLog[] = [
    {
      id: "qwen-25-3b",
      date: "ACTIVE // QWEN",
      title: language === "ko" ? "Qwen 2.5-3B: 초경량 고성능 로컬 추론 모델" : "Qwen 2.5-3B: Ultra-lightweight Local Inference",
      description: language === "ko"
        ? "M4 Mac 로컬 오프라인 환경에 탑재되어, 검색어 자연어 형태 및 키워드 파싱(NER), 빠른 하이브리드 인텐트 분류 연산을 비용 소모 없이 실시간 처리합니다."
        : "Hosted on a local M4 Mac node to process query intent parsing, entity extraction (NER), and hybrid keyword routing without cloud costs.",
      topics: ["Alibaba", "3.5 GB VRAM", "NER / NLP"],
      readTime: "3.5 GB MEMORY",
      company: "Alibaba Cloud Intelligence",
      projectsUsedIn: language === "ko" 
        ? "Project 1 (시험 일정 매니저), Project 2 (AI CBT 플랫폼), Project 4 (AI 이력서 빌더)"
        : "Project 1 (Exam Manager), Project 2 (CBT Platform), Project 4 (Resume Builder)",
      advantages: language === "ko" ? [
        "지연 시간 극대화 단축: 로컬 통신으로 REST API 호출 없이 10ms 이하 응답 보장",
        "우수한 다국어 처리: 한국어와 영어 엔티티 정보 추출 및 단어 유사도 분류에 최적화",
        "비용 효율적 오프라인 동작: 하루에 수만 건의 쿼리 분석이 밀려와도 무료 가동 가능"
      ] : [
        "Sub-10ms Latency: Zero cloud-network roundtrip delay thanks to localized memory deployment.",
        "Superb Multilingual NER: High accuracy in parsing Korean and English engineering jargon.",
        "Zero Cloud Overhead: Infinitely scalable query extraction without recurring cost per token."
      ],
      gbUsed: "3.5 GB (INT4 Quantized)",
      architectureDetails: language === "ko"
        ? "로컬 기기 메모리 최적화를 위해 Qwen 2.5-3B 가중치 레이어를 4비트(INT4) 정밀도로 양자화 로드하여, 실시간 컨텍스트 데이터 통계 분석에 사용됩니다."
        : "Utilizes a highly-optimized INT4 quantized weight matrix to operate reliably under a 4-bit memory envelope, performing swift context sanitization on input sequences."
    },
    {
      id: "llama-3-8b",
      date: "ACTIVE // LLAMA",
      title: language === "ko" ? "Llama 3 8B: 강력한 로컬 지식 RAG 챔피언" : "Llama 3 8B: Open-source RAG powerhouse",
      description: language === "ko"
        ? "학술 및 교재 전문 RAG(검색 증강 생성) 컨텍스트를 주입받아, 환각 현상을 억제하고 고정밀 문답 해설 및 기출 오답 요약을 실시간 합성해 냅니다."
        : "Processes dense context injections inside specialized RAG pipelines, eliminating hallucinations to synthesize high-precision explanations and answers.",
      topics: ["Meta AI", "8.2 GB VRAM", "RAG Core"],
      readTime: "8.2 GB MEMORY",
      company: "Meta AI",
      projectsUsedIn: language === "ko"
        ? "Project 2 (AI CBT 플랫폼), Project 4 (AI 이력서 빌더)"
        : "Project 2 (CBT Platform), Project 4 (Resume Builder)",
      advantages: language === "ko" ? [
        "RAG 지식 무결성: 컨텍스트 윈도우가 크고 로컬 지식 전문 서적을 주입해 깊이 있는 해설 도출",
        "오픈소스 생태계 결합: 내부 프라이빗 가동으로 사용자의 수험 이력 및 정보 보안 완벽 사수",
        "강력한 논리 추론 능력: 80억 개 파라미터 체급에서 나오는 매끄러운 원인 규명 해설 작문"
      ] : [
        "Rich Context Extraction: Ideal for absorbing localized textbook reference PDFs for detailed exams answers.",
        "Privacy-centric Local Processing: Secures private student mock results and resumes within local loops.",
        "Elite Logic Generation: 8B parameter logical inference delivering deep, educational reasoning."
      ],
      gbUsed: "8.2 GB (INT4 Quantized)",
      architectureDetails: language === "ko"
        ? "Meta의 오픈소스 거대 가중치를 로컬 에이전트 인코더 노드에 통합하여, 지식 기반 컨셉과 유사 오답 문항과의 시맨틱 매핑 추론에 최적화되었습니다."
        : "Meta's open-weights integrated closely with localized agent nodes, serving vector search mapping and complex concept explanation duties without commercial model dependency."
    },
    {
      id: "sana-16b",
      date: "ACTIVE // SANA",
      title: language === "ko" ? "Sana 1.6B: 초고해상도 실시간 이미지 생성기" : "Sana 1.6B: Lightning Fast DiT Image Generator",
      description: language === "ko"
        ? "극대화된 DiT 아키텍처를 기반으로 단 1.4초 만에 고품질 1024px 소설 삽화 및 마케팅 미디어 아트를 로컬 가속 노드에서 실시간 생성합니다."
        : "Utilizes an advanced Diffusion Transformer (DiT) structure to render high-fidelity 1024px illustration frames locally in just 1.4 seconds.",
      topics: ["NVIDIA Research", "1.6 GB VRAM", "DiT Synthesis"],
      readTime: "1.6 GB MEMORY",
      company: "NVIDIA / Huawei (Open Research Group)",
      projectsUsedIn: language === "ko"
        ? "Project 3 (AI 자율 스토리 라이터)"
        : "Project 3 (AI Story Writer)",
      advantages: language === "ko" ? [
        "비약적 시간 단축: 기존 SDXL(30초 이상) 대비 무려 1.4초 만에 완결되는 극도의 속도 개선",
        "극도로 컴팩트한 용량: 단 1.6 GB 비디오 메모리만을 점유해 백엔드 부하를 최소화",
        "정밀한 텍스트 얼라인먼트: 본문 챕터 메타 텍스트를 인지해 한글/영어 정황이 깃든 고품질 표지 매칭"
      ] : [
        "Extreme Speedup: Compiles standard layout backdrops in 1.4s, compared to 30s+ on legacy platforms.",
        "Ultra-lightweight RAM footprint: Demands only 1.6 GB memory allocation, preserving backend capacity.",
        "Contextual Detail Accuracy: Translates text narratives to beautiful graphics with high layout alignment."
      ],
      gbUsed: "1.6 GB (Optimized Weights)",
      architectureDetails: language === "ko"
        ? "고유한 DiT(Diffusion Transformer) 가속 레이아웃 칩 커널과 결합되어, 인쇄 출판이 가능한 수준의 화질을 적은 계산 자원으로 완성합니다."
        : "Leverages a state-of-the-art Diffusion Transformer pipeline combined with localized MPS kernel acceleration to yield highly beautiful publication-grade art frame layouts."
    },
    {
      id: "claude-gpt-cloud",
      date: "ACTIVE // CLOUD",
      title: language === "ko" ? "Claude 3.5 & GPT-4o: 지능 조율 최상위 컨트롤러" : "Claude 3.5 & GPT-4o: Ultimate Orchestrators",
      description: language === "ko"
        ? "멀티 에이전트 오케스트레이션 제어, STAR 구조 기반 자기소개서 초정밀 작문, 가치가 높은 최상위 논리 평가에 API로 탑재됩니다."
        : "Powers multi-agent graph state orchestration, strict STAR-structure resumes copy writing, and high-stakes logical evaluations via cloud endpoints.",
      topics: ["Anthropic / OpenAI", "Cloud API (0 GB)", "Orchestrator"],
      readTime: "CLOUD (0 GB LOCAL)",
      company: "Anthropic / OpenAI",
      projectsUsedIn: language === "ko"
        ? "Project 1 (시험 일정 매니저), Project 3 (AI 자율 소설가), Project 4 (AI 이력서 빌더)"
        : "Project 1 (Exam Manager), Project 3 (Story Writer), Project 4 (Resume Builder)",
      advantages: language === "ko" ? [
        "독보적인 논리 정합성: 기획자, 연구원, 작가 등 다양한 에이전트의 비동기 역할 분담 오케스트레이션 완벽 제어",
        "문학적/비즈니스 작문: 실무 전문가 수준의 톤앤매너로 다차원 서술 및 맞춤형 문맥 맞춤 가공",
        "인사담당자 수준 평가: 기업의 인재상에 비추어 자기소개서 감점을 잡아내는 면밀한 진단 점수표 도출"
      ] : [
        "Elite Orchestration: Coordinates complex asynchronous multi-agent communication paths in real-time.",
        "Professional Copy Writing: Crafts stunning literature prose and professional cover letter tone.",
        "Expert HR Grade Diagnostics: Simulates an experienced recruiter to find gaps and grade resumes."
      ],
      gbUsed: "0 GB (Serverless Cloud API)",
      architectureDetails: language === "ko"
        ? "로컬 리소스를 전혀 점유하지 않는 무제한 분산 웹 API 모델로서, 최상위 통제 타겟층의 논리 결정에 한해 하이브리드로 결합하여 최상의 품질을 선사합니다."
        : "Operates serverless on remote GPU superclusters, serving as the high-logical root controller in our hybrid deployment setup."
    }
  ];

  return (
    <section id="logs" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center space-x-3">
            <span className="text-[#00D9FF] font-mono font-bold text-lg">03.</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {language === "ko" ? "우주 전송 로그 (AI 모델 스펙)" : "Transmission Logs (AI Model Specs)"}
            </h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4 w-32 hidden sm:block" />
          </div>
          
          <button 
            onClick={() => setActiveLog(logs[0])}
            className="inline-flex items-center space-x-2 font-mono text-xs text-[#00D9FF] hover:text-[#38BDF8] transition-all cursor-pointer"
          >
            <span>{language === "ko" ? "상세 정보 분석" : "Analyze First Model"}</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {/* Models Grid with specific GB and detail layouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {logs.map((log) => (
            <div 
              key={log.id}
              onClick={() => setActiveLog(log)}
              className="p-6 glass hover:glow-border bg-[#062A3A]/15 hover:bg-[#062A3A]/45 transition-all duration-300 group cursor-pointer flex flex-col justify-between space-y-6 shadow-lg hover:shadow-[0_0_15px_rgba(0,217,255,0.05)] border-slate-900"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] text-emerald-400 font-bold block tracking-wider uppercase">
                    {log.date}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-mono text-[9px] text-slate-500 font-bold border border-slate-800">
                    {log.gbUsed.split(" ")[0]} GB
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold text-white leading-snug group-hover:text-[#00D9FF] transition-all duration-300">
                  {log.title.split(":")[0]}
                </h3>
                <p className="text-slate-400 font-sans text-xs leading-relaxed line-clamp-3">
                  {log.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/40 space-y-2">
                <div className="text-[10px] font-mono text-slate-500 flex items-center justify-between">
                  <span>{language === "ko" ? "제작사 // DEV" : "DEVELOPER"}</span>
                  <span className="text-white font-bold">{log.company.split(" ")[0]}</span>
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {log.topics.map((topic, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#062A3A]/30 border border-[#00D9FF]/10 text-[#00D9FF] text-[8px] font-mono"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Log Modal Viewport */}
        {activeLog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="glass glow-border w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] bg-[#04111C]/95 border-[#00D9FF]/20">
              
              {/* Modal Top Console Bar */}
              <div className="bg-[#030d16] border-b border-[#00D9FF]/10 px-6 py-4 flex items-center justify-between font-mono text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-[#00D9FF]" />
                  <span>MODEL_TRANSMISSION_SPECIFICATION_v2.5</span>
                </div>
                <button 
                  onClick={() => setActiveLog(null)}
                  className="p-1 rounded bg-slate-950/60 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content Frame */}
              <div className="p-8 overflow-y-auto space-y-6">
                
                <div className="border-b border-slate-800/80 pb-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20 uppercase">
                      {activeLog.company}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-950/20 text-emerald-400 border border-emerald-500/20 uppercase">
                      VRAM: {activeLog.gbUsed}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white tracking-tight">
                    {activeLog.title}
                  </h3>
                </div>

                {/* Grid model details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
                  <div className="p-4 rounded-lg bg-slate-950 border border-slate-850 space-y-1">
                    <span className="text-[#38BDF8] font-mono text-[9px] uppercase font-bold block">{language === "ko" ? "■ 탑재 프로젝트" : "■ INTEGRATED PROJECTS"}</span>
                    <p className="text-slate-300 font-semibold">{activeLog.projectsUsedIn}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-950 border border-slate-850 space-y-1">
                    <span className="text-[#00D9FF] font-mono text-[9px] uppercase font-bold block">{language === "ko" ? "■ 물리 메모리 가용량" : "■ SYSTEM CAPACITY"}</span>
                    <p className="text-slate-300 font-semibold">{activeLog.gbUsed}</p>
                  </div>
                </div>

                {/* Model advantages */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>{language === "ko" ? "모델 탑재 이점 및 강점" : "Key Serving Advantages"}</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {activeLog.advantages.map((adv, i) => (
                      <li key={i} className="flex items-start text-xs text-slate-300 leading-relaxed font-sans">
                        <span className="text-emerald-400 font-mono mr-2.5">✔</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech specifications details */}
                <div className="p-5 rounded-lg bg-[#062A3A]/10 border border-slate-850/50 space-y-2">
                  <h4 className="font-mono text-xs font-bold text-[#00D9FF] uppercase tracking-wider flex items-center space-x-1.5">
                    <Info className="w-4 h-4 text-[#00D9FF]" />
                    <span>{language === "ko" ? "하드웨어 아키텍처 세부 명세" : "Hardware Architecture Details"}</span>
                  </h4>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    {activeLog.architectureDetails}
                  </p>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="bg-[#030d16] border-t border-[#00D9FF]/10 px-6 py-4 flex items-center justify-between font-mono text-[10px] text-slate-500">
                <span>{language === "ko" ? "인프라 제어: 로컬 가속 스테이션 노드" : "INFRASTRUCTURE: LOCAL ACCELERATOR STATION"}</span>
                <span className="inline-flex items-center text-emerald-400 font-bold uppercase">
                  ● ACTIVE_SERVING
                </span>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
