import React, { useState, useRef, useEffect } from "react";
import { Send, Terminal, RefreshCw, Cpu, Database, Network, ArrowRight } from "lucide-react";
import { ChatMessage } from "../types";
import { useLanguage } from "../context/LanguageContext";

export default function AIAssistant() {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>("");
  const [isPending, setIsPending] = useState<boolean>(false);
  const [ragState, setRagState] = useState<"idle" | "embedding" | "search" | "inject" | "generate">("idle");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize message list depending on the selected language
  useEffect(() => {
    setMessages([
      {
        id: "init",
        role: "model",
        text: language === "ko" 
          ? "반갑습니다, 탐험가님. 저는 NEXUS 인공지능 인터페이스입니다. 오늘은 개발자의 어떤 기술적 스택에 관해 탐색해 보시겠습니까?"
          : "Welcome, explorer. I am the NEXUS AI interface. Which technical aspect of the developer's stack would you like to investigate today?",
        timestamp: new Date().toLocaleTimeString(),
      }
    ]);
  }, [language]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessageText = input.trim();
    setInput("");
    
    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsPending(true);

    try {
      setRagState("embedding");
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setRagState("search");
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setRagState("inject");
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setRagState("generate");

      const history = messages.map(msg => ({
         role: msg.role,
         content: msg.text
      }));

      const res = await fetch("/api/chat", {
         method: "POST",
         headers: {
            "Content-Type": "application/json"
         },
         body: JSON.stringify({
            message: userMessageText,
            history: history,
            language: language
         })
      });

      if (!res.ok) {
         throw new Error("Telemetry response failed.");
      }

      const data = await res.json();
      
      const botMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString(),
        isRAG: true,
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err: any) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        text: language === "ko"
          ? "오류: AI 코어와 데이터 질의 링크를 수집할 수 없습니다. 시스템 설정 또는 접속 상태를 검증해 주십시오."
          : "Error: Failed to establish link with the AI Core and data indexes. Please verify your system settings or connection status.",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsPending(false);
      setRagState("idle");
    }
  };

  const handleSuggestion = (question: string) => {
    setInput(question);
  };

  const suggestions = language === "ko" ? [
    "왜 로컬 AI 모델들을 사용하나요?",
    "은하계 비디오 제련소에 관해 들려주세요.",
    "개발자의 핵심 기술 역량은 무엇인가요?",
  ] : [
    "Why use local AI models?",
    "Tell me about Galactic Video Forge.",
    "What are the developer's core tech skills?",
  ];

  return (
    <section id="ai-assistant" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {language === "ko" ? "NEXUS 인공지능 질의" : "NEXUS AI Console"}
          </h2>
          <p className="mt-4 text-slate-400 font-sans text-sm">
            {language === "ko"
              ? "지능형 RAG 에이전트와 실시간 대화를 즐겨보세요. 개발자의 고유 데이터 인덱스를 실시간 탐색하며 정밀한 정보 검증을 수행합니다."
              : "Engage in real-time dialog with our intelligent RAG agent. Navigate the custom knowledge base with instant verification from real developer records."}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          
          {/* Chat Window terminal - Image 4 Reference */}
          <div className="flex flex-col rounded-2xl glass glow-border overflow-hidden shadow-2xl h-[520px] bg-[#062A3A]/20 w-full">
            
            {/* Terminal Header */}
            <div className="bg-[#030d16] border-b border-[#00D9FF]/10 px-6 py-4 flex items-center space-x-3 font-mono text-xs text-slate-500">
              <span className="w-4 h-4 rounded-full bg-[#00D9FF] flex items-center justify-center text-[10px] text-slate-950 font-bold">★</span>
              <div className="flex flex-col">
                <span className="text-slate-300 font-bold">
                  {language === "ko" ? "Nexus 인공지능 중앙 장치" : "Nexus Central Intelligence"}
                </span>
                <span className="text-[9px] text-[#00D9FF]">
                  {language === "ko" ? "연결 정보: LOCAL_QWEN_2.5" : "LINK: LOCAL_QWEN_2.5"}
                </span>
              </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 font-sans text-sm bg-slate-950/40">
              {messages.map((msg, idx) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className="flex items-start space-x-2 max-w-[85%]">
                    {msg.role === "model" && (
                      <div className="w-8 h-8 rounded-lg bg-[#062A3A]/80 border border-[#00D9FF]/20 flex items-center justify-center text-xs font-mono text-[#00D9FF] font-bold mt-1 shrink-0">
                        A.I.
                      </div>
                    )}
                    <div 
                      className={`p-4 rounded-xl leading-relaxed ${
                        msg.role === "user"
                          ? "bg-[#062A3A]/40 border border-[#00D9FF]/20 text-white rounded-tr-none"
                          : "bg-slate-950 border border-slate-800/80 text-slate-300 rounded-tl-none"
                      }`}
                    >
                      <div>{msg.text}</div>
                      <div className="text-[9px] text-slate-500 font-mono mt-2 text-right">
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {isPending && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-3 p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-500">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#00D9FF]" />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      {ragState === "embedding" && (language === "ko" ? "검색 벡터 수집 중..." : "Generating query embeddings...")}
                      {ragState === "search" && (language === "ko" ? "Qdrant 데이터 인덱스 조회 중..." : "Searching Qdrant database index...")}
                      {ragState === "inject" && (language === "ko" ? "컨텍스트 가공 및 통합 중..." : "Integrating context and guidelines...")}
                      {ragState === "generate" && (language === "ko" ? "로컬 신경망 추론 생성 중..." : "Synthesizing inference model answer...")}
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions list */}
            <div className="px-6 py-2.5 bg-[#030d16]/30 border-t border-slate-900/60 flex flex-wrap gap-2 text-xs">
              <span className="text-slate-500 font-mono self-center">
                {language === "ko" ? "추천 질문:" : "Suggestions:"}
              </span>
              {suggestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSuggestion(q)}
                  className="px-2.5 py-1 rounded bg-[#062A3A]/30 border border-slate-800 text-slate-400 hover:text-white hover:border-[#00D9FF]/40 transition-all cursor-pointer text-[11px]"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Terminal Input Form */}
            <form onSubmit={handleSend} className="p-4 bg-[#030d16] border-t border-[#00D9FF]/10 flex items-center space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={language === "ko" ? "명령어를 입력하십시오..." : "Enter uplink command..."}
                className="flex-1 bg-slate-950/80 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#00D9FF]/50 font-mono"
              />
              <button
                type="submit"
                disabled={isPending || !input.trim()}
                className="p-3 rounded-xl bg-[#00D9FF] hover:bg-[#38BDF8] text-slate-950 font-bold transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

