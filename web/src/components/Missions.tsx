import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  CheckCircle2, 
  RefreshCw, 
  Compass, 
  Brain, 
  BookOpen, 
  FileText, 
  PenTool, 
  Search, 
  Database, 
  HelpCircle, 
  Users, 
  Cpu, 
  Activity, 
  Sparkles,
  ArrowRight,
  Shield
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Missions() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("project1");
  const [pipelineStep, setPipelineStep] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: "project1",
      name: language === "ko" ? "AI 자격시험 일정 매니저" : "AI Exam Schedule Manager",
      subtitle: "AI Exam Schedule Manager",
      icon: <Search className="w-5 h-5" />,
      desc: language === "ko"
        ? "분산된 시험 일정 및 공고를 자동 파싱하여 인공지능 기반의 시맨틱(자연어) 통합 검색과 정보 요약을 제공하는 자격시험 전문 비서 서비스."
        : "Automates the parsing of fragmented exam schedules, providing AI-powered natural language semantic search and information summarization.",
      motivation: language === "ko"
        ? "수십 개의 공공기관 및 자격시험 운영 사이트에 파편화되어 흩어져 있는 일정과 합격 요건을 파악하기 위해 수험생들이 겪는 탐색 비용을 비약적으로 줄이고자 개발하였습니다."
        : "Developed to drastically reduce the exploration cost students face when navigating fragmented schedules and qualification rules across dozens of public portals.",
      target: language === "ko"
        ? "취업 및 역량 강화를 위해 IT 자격증이나 어학, 전문 자격시험을 준비하는 취업 준비생, 대학생, 직장인 수험생."
        : "Job seekers, college students, and professional examinees preparing for IT certifications, languages, or licensed exam schedules.",
      techStack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Qdrant Vector DB", "BeautifulSoup", "Docker"],
      aiModels: [
        {
          name: "GPT-4o / Claude 3.5 Sonnet",
          maker: "OpenAI / Anthropic",
          role: language === "ko" ? "복잡한 시험 공고문 핵심 요약 및 지능형 직무 연동 추천 추론" : "Exam document summaries & personalized job recommendation reasoning",
          why: language === "ko" 
            ? "대형 문서에서 조건에 맞는 접수일, 과목, 응시 제한을 빠뜨리지 않고 완벽히 정리하고, 고차원 직무 역량 분석에서 뛰어난 성능을 발휘하기 때문입니다."
            : "Chosen for its outstanding semantic extraction capabilities in summarizing massive legal-like exam announcements without missing key dates and requirements."
        },
        {
          name: "Qwen 2.5-3B (Local Mode)",
          maker: "Alibaba",
          role: language === "ko" ? "실시간 자연어 쿼리 분석 및 빠른 하이브리드 인텐트 필터링" : "Realtime query parsing & rapid hybrid intent filtering",
          why: language === "ko"
            ? "M4 Mac 로컬 환경에 탑재되어 대량의 단순 검색 요구나 일일 쿼리 파싱 작업을 클라우드 API 호출 요금 없이 초고속(10ms 이하)으로 분석하기 위함입니다."
            : "Hosted locally on a private M4 Mac node to handle massive daily query intents with zero cloud overhead and sub-10ms parsing latency."
        },
        {
          name: "BGE-M3 (Embedding)",
          maker: "BAAI",
          role: language === "ko" ? "한국어/영어 교차 의미 기반 다국어 임베딩 검색" : "Cross-lingual semantic embedding vectors",
          why: language === "ko"
            ? "완벽한 다국어 시맨틱 매핑 및 희소-밀집 하이브리드 검색(Hybrid Search) 지원을 통해 '데이터 엔지니어용 시험' 같은 구문에도 완벽한 자격증을 검색하기 때문입니다."
            : "Enables robust cross-lingual semantic matching and sparse-dense hybrid searches, yielding accurate exam recommendations for vague search queries."
        }
      ],
      features: language === "ko" ? [
        "AI 자연어 시맨틱 검색: 정확한 자격 명칭을 몰라도 목표 키워드를 통해 문맥 기반 맞춤형 시험 도출",
        "AI 시험 공고 자동 요약: 길고 복잡한 법적 시험 규칙에서 원클릭으로 핵심 일정 및 조건 요약 제공",
        "AI Exam Recommendation: 사용자의 관심 기술 스택 및 직무 정보를 기반으로 연계 자격증 및 수험 로드맵 추천",
        "자동 크롤링 파이프라인: BeautifulSoup 및 Selenium 스케줄러를 활용해 일정 및 접수 사이트 변동 감지 및 PostgreSQL 정규화 수집"
      ] : [
        "AI Semantic Search: Retrieve relevant exams using context keywords even without knowing the official title.",
        "AI Official Announcement Summarizer: Extract key dates, eligibility, and subjects from heavy legal PDF files.",
        "AI Exam Recommendation: Tailor learning roadmaps based on personal target skills and historical exam metrics.",
        "Automated Data Scraping: Reliable BeautifulSoup/Selenium scheduler pipelines syncing live schedules into normalized PostgreSQL structures."
      ]
    },
    {
      id: "project2",
      name: language === "ko" ? "AI CBT 기출문제 학습 플랫폼" : "AI CBT Learning Platform",
      subtitle: "AI CBT Learning Platform",
      icon: <BookOpen className="w-5 h-5" />,
      desc: language === "ko"
        ? "CBT 기출문제 풀이 서비스를 넘어서, 학생이 틀린 문제의 오답 개념을 RAG 시스템으로 추출해 주고 취약점에 최적화된 맞춤형 문항 해설을 자동 조율하는 고기능성 AI 과외 플랫폼."
        : "Beyond static CBT solvers, this advanced platform uses RAG to construct hyper-personalized wrong-answer study guides and automated generative problem explanations.",
      motivation: language === "ko"
        ? "단순히 해답만 외우는 기존의 기출문제 풀이 형태에서 벗어나, 학습자가 '왜 틀렸는지' 본질적인 원인을 탐색하고 연동 개념에 RAG 지식 기반의 설명을 맞춤형으로 제공하여 학습 속도를 극대화하고자 기획했습니다."
        : "Aimed to transition from rote memorization to contextual understanding by analyzing user mistakes and serving RAG-driven concept explanations automatically.",
      target: language === "ko"
        ? "시간이 촉박하여 기출문제를 전략적으로 마스터하고 맞춤형 오답 관리를 원하는 IT/공학 및 전문 자격시험 응시생."
        : "Time-constrained examinees in IT, engineering, and certifications who require optimized mistake-tracking and semantic question guidance.",
      techStack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "ChromaDB", "Pydantic", "Docker"],
      aiModels: [
        {
          name: "Llama 3 8B (Local)",
          maker: "Meta",
          role: language === "ko" ? "오답 원인 분석 및 RAG 기반 지식 소스 연동 맞춤 해설 생성" : "Mistake analysis & RAG-augmented detailed answer explanation generation",
          why: language === "ko"
            ? "기출 해설의 지식 무결성을 높이기 위해 로컬 데이터베이스의 개념 전문(Textbook/Doc)을 컨텍스트로 결합하여 환각 현상(Hallucination) 없이 정교하고 깊이 있는 학술적 해설을 실시간으로 도출하기 때문입니다."
            : "Leverages an 8B parameters context window to inject local textbook context, completely eliminating hallucinations in critical exam answers."
        },
        {
          name: "Qwen 2.5-3B (Local Mode)",
          maker: "Alibaba",
          role: language === "ko" ? "오답노트 개념 분류 및 관련 개념 추천 키워드 매핑" : "Concept classification & metadata keyphrase matching",
          why: language === "ko"
            ? "학생의 풀이 데이터가 수없이 밀려들 때, 가벼운 키워드 라벨링 및 유사도 키 분류를 서버 비용 누수 없이 무제한으로 고속 연산하기 위해 선택했습니다."
            : "Handles non-stop categorization and student wrong-answer grouping without cloud cost spikes, running completely in-memory."
        }
      ],
      features: language === "ko" ? [
        "AI Wrong Answer Note Generator: 학생의 오답 시퀀스를 면밀히 분석하여, 취약 영역에 적합한 오답 패턴과 집중 학습 제안",
        "AI Explanation Generator: 문제, 정답, 선택지 오답 구조를 RAG 데이터베이스와 융합하여 실시간 명쾌한 선택지 해설 가공",
        "인터랙티브 CBT 풀이 타이머: 실제 시험장과 동일한 시간 타이밍 조건으로 채점 및 세그먼트별 성적 추이 제공",
        "개념 RAG 인클로저: 수집된 교재 전문과 오답 문제 유사도를 비교 검색하여 빗나간 개념을 정확히 매핑"
      ] : [
        "AI Wrong Answer Note Generator: Deep-dives into user's error patterns to generate exact concept gaps, weaknesses, and recovery steps.",
        "AI Explanation Generator: Automatically generates logical explanations for each distractor and option based on verified RAG textbook data.",
        "Interactive CBT Mode: Live exam simulator with smart timers, automated marking, and statistical progress dashboards.",
        "RAG Document Enclosure: Seamlessly queries localized reference manuals to build accurate exam keys and avoid logical gaps."
      ]
    },
    {
      id: "project3",
      name: language === "ko" ? "AI 자율 멀티 에이전트 소설가" : "AI Multi-Agent Story Writer",
      subtitle: "AI Multi-Agent Story Writer",
      icon: <PenTool className="w-5 h-5" />,
      desc: language === "ko"
        ? "사용자가 단 한 줄의 핵심 아이디어만 입력해도 기획, 리서치, 본문 집필, SEO 키워드 분석, 삽화 일러스트 생성까지의 전 과정을 전문화된 5개 인공지능 자율 대리인(Agent)들이 협업하여 완성하는 완전 자동화 소설 작가 플랫폼."
        : "A completely automated content workstation. Five specialized autonomous AI Agents collaborate on content planning, research, text generation, SEO, and visual frame design based on a single core prompt.",
      motivation: language === "ko"
        ? "단일 LLM 호출의 한계(문맥 누수, 일관성 결여)를 극복하기 위해, 비즈니스 역할군을 정밀히 나눈 지능형 에이전트들이 비동기적으로 상호 검증하며 고도로 구조화된 장문 콘텐츠를 작성할 수 있는 멀티 에이전트 아키텍처를 입증하기 위해 개발했습니다."
        : "Built to demonstrate how specialized Multi-Agent architectures can overcome single-LLM boundaries (context drift, repetitive structures) by collaborating asynchronously.",
      target: language === "ko"
        ? "고유한 고품질 웹소설, 시나리오, 테크니컬 콘텐츠 초안을 빠르게 제작하고 자동 고해상도 삽화까지 매칭하고 싶은 1인 크리에이터, 디지털 작가, 마케팅 엔지니어."
        : "Solo creators, digital authors, and marketing engineers seeking high-quality draft novels, scenarios, and matching high-definition illustrative assets.",
      techStack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "LangGraph", "Sana Diffusion", "Stable Diffusion", "Docker"],
      aiModels: [
        {
          name: "GPT-4o / Claude 3.5 Sonnet",
          maker: "OpenAI / Anthropic",
          role: language === "ko" ? "멀티 에이전트 오케스트레이션 및 메인 본문 문학 작문 제어" : "Multi-agent coordination & core creative writing orchestration",
          why: language === "ko"
            ? "고도의 논리적 협업 조율 및 복잡한 인물 동선과 설정을 일관되게 끝까지 유지하는 고급 문맥 통제 능력을 보유했기 때문입니다."
            : "Chosen for its elite task planning, agent state management, and creative literature generation to maintain a coherent storyline."
        },
        {
          name: "Sana Diffusion 1.6B (Local)",
          maker: "NVIDIA / Huawei",
          role: language === "ko" ? "초고해상도 소설 삽화 및 비주얼 이미지 실시간 생성" : "Ultra-fast high-definition illustrative image generation",
          why: language === "ko"
            ? "단 1.6B의 극도로 정밀하고 최적화된 DiT 아키텍처를 통해 로컬 맥북 환경에서도 단 1.4초 만에 고품질 1024x1024 삽화를 즉각 렌더링하기 때문입니다."
            : "Utilizes a highly optimized 1.6B Diffusion Transformer (DiT) architecture, enabling rich 1024px illustration renders in just 1.4 seconds on localized client hardware."
        },
        {
          name: "Qwen 2.5-3B (Local)",
          maker: "Alibaba",
          role: language === "ko" ? "웹 리서치 내용 압축 요약 및 에이전트 간 중간 상태 파싱" : "Research consolidation & agent message state parsing",
          why: language === "ko"
            ? "상용 모델 호출을 최소화하여 인메모리 간 발생하는 간단한 텍스트 데이터 정제와 키워드 통계를 비용 소모 없이 실시간 처리하기 위함입니다."
            : "Efficiently parses raw web data and manages message states between agent loops, ensuring low execution cost and rapid speed."
        }
      ],
      features: language === "ko" ? [
        "Planner Agent: 입력 주제 분석, 목차 스케치 및 타겟 독자 취향 데이터셋에 맞는 세부 키워드 생성",
        "Research Agent: 구글 등 외부 웹 검색 툴과 결합하여 신뢰도 높은 RAG 지식 데이터를 백업하고 거짓 정보를 예방",
        "Writer Agent: 설계된 목차를 기반으로 문장 일관성, 극적인 전개 룰을 탑재한 대량 스토리 라인 집필",
        "SEO Optimization & Sana Frame: 메타 데이터 키워드를 자동 매핑하여 검색 유입을 설계하고, Sana Diffusion을 활용해 씬 매칭 일러스트 자동 믹싱"
      ] : [
        "Planner Agent: Deeply analyzes raw themes to craft high-impact chapter tables of content tailored for targeted reader profiles.",
        "Research Agent: Integrates directly with real-time web search nodes to retrieve historical facts, protecting drafts from misinformation.",
        "Writer Agent: Automatically writes long-form chapters, following literary pacing constraints and keeping character bios consistent.",
        "SEO Optimizer & Sana Frame: Formats markdown headers for search index optimization, blending fast 1024px image graphics into chapter breaks."
      ]
    },
    {
      id: "project4",
      name: language === "ko" ? "AI 맞춤형 이력서 & 자기소개서 빌더" : "AI Resume & Personal Statement Builder",
      subtitle: "AI Resume & Personal Statement Builder",
      icon: <FileText className="w-5 h-5" />,
      desc: language === "ko"
        ? "사용자의 파편화된 원본 경험 글자들을 직무 역량(Action-Result) 단위로 분해 분석하고, 타겟 채용공고와의 RAG 임베딩 매칭을 통해 STAR 기법 기반의 고품질 자기소개서 자동 생성과 채용관점 감점을 즉각 보완해 주는 인텔리전트 빌더."
        : "An intelligent platform that breaks raw experience bullet points into action-result tokens and cross-references live JD data using RAG to generate high-quality STAR-structured resumes.",
      motivation: language === "ko"
        ? "대다수의 구직자들이 본인의 성과를 기술적으로 정리하는 법을 겪고 있는 것에 착안하여, 구체적인 수치(Result)와 개발 기술(Action)을 정확히 추출하고 인재상과 채용공고 요구사항에 맞춰 서류의 승률을 비약적으로 늘려주기 위해 탄생했습니다."
        : "Designed to help job seekers overcome the difficulty of framing achievements. Focuses on extracting numeric results and specific action keywords aligned with exact Job Descriptions.",
      target: language === "ko"
        ? "IT 및 다차원 공학 직군 취업을 준비하거나, 기술적 수치 성과를 면접관 관점에 맞춰 명확히 개편하고 싶은 주니어 개발자 및 구직자."
        : "Junior developers and job seekers preparing for IT and tech-heavy positions, aiming to convert raw text into high-impact performance metrics.",
      techStack: ["React", "TypeScript", "FastAPI", "Python", "FAISS", "ChromaDB", "Pydantic", "Docker", "Nginx"],
      aiModels: [
        {
          name: "Claude 3.5 Sonnet",
          maker: "Anthropic",
          role: language === "ko" ? "문장 수려화, STAR 논리구조 주입 작문 및 정밀 채용 담당자 관점 감점 평가" : "STAR-structured copy writing & recruiter-style resume evaluations",
          why: language === "ko"
            ? "풍부한 자연어 표현력과 엄격하고 차가운 논리적 추론력이 가미되어, 실제 인사담당자의 채점 가이드라인을 가장 완벽하게 모사하기 때문입니다."
            : "Chosen for its unmatched copy formatting and strict logical grading rules to mimic real-world executive HR resume evaluations."
        },
        {
          name: "Qwen 2.5-3B / Llama 3 8B (Local)",
          maker: "Alibaba / Meta",
          role: language === "ko" ? "경험 데이터 엔티티 개체 분석(NER) 및 채용 공고(JD) 임베딩 벡터화" : "Experience raw NER extraction & JD embedding vector processing",
          why: language === "ko"
            ? "텍스트 문장에서 기술 단어와 숫자를 기계적으로 분리하고, 대량의 합격 자소서 데이터셋 속 유사 단어 분포도를 내부 보안 노드로 고속 계산하여 개인정보의 안전을 지키기 때문입니다."
            : "Perfect for extracting technical skill entities (NER) and offline local embedding processing, ensuring personal resume details never leak outside."
        }
      ],
      features: language === "ko" ? [
        "Experience Analyzer (NER): 사용자가 흘려 쓴 짧은 글에서 'FastAPI', '배포 시간 40% 감축' 등 기술 스택과 수치 성과를 지능적으로 색출",
        "Company Matching RAG: 기업의 인재상 데이터, 합격 자기소개서, 채용공고 텍스트를 벡터 데이터베이스와 연동해 최상의 시너지 매칭률 계산",
        "STAR Writing Agent: 상황(Situation), 업무(Task), 대책(Action), 성과(Result) 구조를 강제 적용하여 면접관이 매력을 느낄 이력 작문 자동 제어",
        "AI Resume Evaluator: 종합 직무 매칭 지수, 감점 요소 분석, 기술 성과 가시성 스코어 및 문단 단위의 상세 개선 조언 피드백 도출"
      ] : [
        "Experience Analyzer: Uses NER parsing to capture technical keys (e.g., FastAPI) and achievements (e.g., 40% latency reduction) from raw notes.",
        "Company Matching RAG: Computes semantic distance against targeted corporate JDs, approved resumes, and core values utilizing Vector databases.",
        "STAR Writing Agent: Constrains the generative flow to enforce Situation, Task, Action, and Result structures optimized for recruiter screening.",
        "AI Resume Evaluator: Generates diagnostic scoring sheets detailing weakness points, missing technologies, and specific bullet-by-bullet rewrites."
      ]
    }
  ];

  const pipeline = [
    { 
      name: language === "ko" ? "Planner Agent: 소설 기획" : "Planner Agent: Story Outline", 
      tech: "GPT-4o Planner Controller", 
      desc: language === "ko" 
        ? "주제를 인지하고 세계관, 등장인물 및 완벽한 목차 시놉시스를 생성합니다."
        : "Analyzes prompt themes to craft highly coherent story synopses and chapter outlines."
    },
    { 
      name: language === "ko" ? "Research Agent: RAG 리서치" : "Research Agent: RAG Validation", 
      tech: "Qwen 2.5 local-RAG & Web Search", 
      desc: language === "ko"
        ? "실시간 데이터 및 RAG 전문 서적을 기반으로 고증 오류 및 역사 사실 매칭을 검증합니다."
        : "Verifies historical facts and background lore utilizing localized vector search buffers."
    },
    { 
      name: language === "ko" ? "Writer Agent: 장문 집필" : "Writer Agent: Text Compilation", 
      tech: "Claude 3.5 Sonnet Storyteller", 
      desc: language === "ko"
        ? "수려한 문체와 긴 장문 일관성을 조율해 나가며 실제 씬과 챕터 텍스트를 자동 작성합니다."
        : "Injects emotional flow and consistent writing style to draft detailed chapter contents."
    },
    { 
      name: language === "ko" ? "SEO Optimizer: 키워드 정교화" : "SEO Optimizer: Semantic Polish", 
      tech: "Qwen NLP Optimizer", 
      desc: language === "ko"
        ? "검색 노출 최적화를 위한 최적의 소설 제목과 장치 키워드를 자동 매핑합니다."
        : "Extracts search tags and semantic keywords to maximize digital metadata exposure."
    },
    { 
      name: language === "ko" ? "AI Image Generator: Sana 1.6B 삽화" : "AI Image Generator: Sana 1.6B", 
      tech: "Sana Diffusion 1.6B (Local)", 
      desc: language === "ko"
        ? "작성 완료된 챕터 본문을 기반으로 1024x1024 고화질 책 표지 및 삽화를 1.4초 만에 즉각 생성합니다."
        : "Renders ultra-fast 1024px illustration cover arts directly on localized node hardware in 1.4 seconds."
    },
    { 
      name: language === "ko" ? "Content Assembly: 최종 패키지 완료" : "Content Assembly: Packaging", 
      tech: "Markdown File Compiler", 
      desc: language === "ko"
        ? "모든 마크다운 글과 Sana 이미지 자산을 묶어 발행 가능한 포맷으로 조립합니다."
        : "Muxes parsed chapter texts and rendered Sana graphic files into published Markdown packages."
    },
  ];

  const simulationLogs = language === "ko" ? [
    "[시스템 정보] AI 스토리 라이터 멀티 에이전트 노드 오케스트레이터 가동 중...",
    "[Planner 에이전트] 사용자가 주입한 코어 프롬프트 감지: '사이버펑크 서울에서 살아가며 인공지능 해커와 싸우는 궤도 엔지니어'",
    "[Planner 에이전트] 챕터 구성 완료: 총 5개 에피소드 목차 수립 및 캐릭터 설정 데이터셋 생성.",
    "[Research 에이전트] 사이버네틱스 및 서울 지리 데이터 벡터 검색 버퍼 가동...",
    "[Research 에이전트] 완료: 지식 사실 부합도 99.4% 매핑 완료 (고증 오류 0건 발견).",
    "[Writer 에이전트] Claude 3.5 Sonnet 스토리 작문 모듈 실행 중...",
    "[Writer 에이전트] 에피소드 1화 실시간 장문 생성 진행 (문맥 일관성 필터 적용, 1800자 작성).",
    "[SEO 에이전트] 디지털 최적화 제목 도출: '궤도의 망령: 사이버 서울의 지배자'",
    "[SEO 에이전트] 완료: 검색 가치 최상급 태그 8개 자동 주입 완료.",
    "[Image 에이전트] 로컬 Sana Diffusion 1.6B 신경망 가동...",
    "[Image 에이전트] 사이버 서울 거리를 묘사하는 DiT 1024px 삽화 렌더 완료 (생성 소요 1.45초).",
    "[조립 컴파일러] 완성된 본문 텍스트와 Sana 삽화 미디어 자산 임베디드 융합...",
    "[성공] AI 멀티 에이전트 완전 협업 사이클 완료! 최종 스토리 파일 빌드 통과: cyberpunk_seoul_ep1.md"
  ] : [
    "[SYSTEM INFO] Launching Multi-Agent Story Writer Orchestrator nodes...",
    "[Planner Agent] User seed theme detected: 'An orbital engineer battling AI hackers in Cyberpunk Seoul'",
    "[Planner Agent] Structure established: 5 chapters outlines generated with coherent character settings.",
    "[Research Agent] Searching cyberpunk lore & Seoul geo-coordinates vector buffers...",
    "[Research Agent] Complete: Fact check index 99.4% passed (0 historical conflicts detected).",
    "[Writer Agent] Initializing Claude 3.5 Sonnet Storyteller creative module...",
    "[Writer Agent] Ep.1 text compiled utilizing active character context parameters (1800 words written).",
    "[SEO Agent] Title optimization complete: 'Wraith of Orbit: Lords of Cyber Seoul'",
    "[SEO Agent] Complete: Appended 8 highly visible indexing tags.",
    "[Image Agent] Loading local Sana Diffusion 1.6B transformer weights...",
    "[Image Agent] Renders 1024px cyberpunk illustration frame in 1.45s successfully.",
    "[Assembly Compiler] Combining chapter markdown logs and Sana image frame assets...",
    "[SUCCESS] Collaborative Agent execution finished! Built final asset: cyberpunk_seoul_ep1.md"
  ];

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const runForgeSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setPipelineStep(0);
    setLogs([language === "ko" ? "[시스템 정보] 자율 에이전트 스토리 작성기 엔진 부팅..." : "[SYSTEM INFO] Booting Autonomous Agent Story-generation core..."]);

    let currentStep = 0;
    let logIndex = 0;

    const interval = setInterval(() => {
      if (currentStep < pipeline.length) {
        const stepLogs = simulationLogs.slice(logIndex, logIndex + 2);
        setLogs(prev => [...prev, ...stepLogs]);
        logIndex += 2;
        
        setPipelineStep(currentStep);
        currentStep += 1;
      } else {
        setLogs(prev => [...prev, simulationLogs[simulationLogs.length - 1]]);
        setPipelineStep(pipeline.length);
        setIsSimulating(false);
        clearInterval(interval);
      }
    }, 1500);
  };

  const selectedProj = projects.find(p => p.id === activeTab) || projects[0];

  return (
    <section id="missions" className="py-24 relative border-t border-slate-900 z-10 bg-[#020617]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex items-center space-x-3 mb-12">
          <span className="text-[#00D9FF] font-mono font-bold text-lg">02.</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {language === "ko" ? "미션 및 프로젝트" : "Missions & Projects"}
          </h2>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00D9FF]/20 to-transparent ml-4" />
        </div>

        {/* Sci-Fi Navigation Project Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => {
                setActiveTab(proj.id);
                // Reset simulation states if switching tab
                setPipelineStep(-1);
                setLogs([]);
                setIsSimulating(false);
              }}
              className={`p-4 rounded-xl border font-mono text-left transition-all duration-300 flex items-center space-x-3 cursor-pointer ${
                activeTab === proj.id
                  ? "bg-[#062A3A]/60 border-[#00D9FF] text-[#00D9FF] shadow-[0_0_15px_rgba(0,217,255,0.2)]"
                  : "bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:bg-[#062A3A]/20"
              }`}
            >
              <span className={`p-2 rounded-lg border ${
                activeTab === proj.id ? "bg-[#00D9FF]/10 border-[#00D9FF]/30" : "bg-slate-900 border-slate-850"
              }`}>
                {proj.icon}
              </span>
              <div className="truncate">
                <span className="block text-[8px] text-slate-500 uppercase tracking-widest">
                  {proj.id.toUpperCase()}
                </span>
                <span className="text-xs font-bold block truncate">{proj.name}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Project Dynamic Showcase */}
        <div className="rounded-2xl glass glow-border overflow-hidden shadow-2xl bg-[#062A3A]/15 border-slate-900">
          
          {/* Mock Console Topbar */}
          <div className="bg-[#030d16] border-b border-[#00D9FF]/10 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between font-mono text-xs text-slate-500 gap-2">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block animate-pulse" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              <span className="pl-3 text-slate-400">NEXUS_CORE // {selectedProj.subtitle} // active_node</span>
            </div>
            <div className="flex items-center space-x-2 text-[#00D9FF]">
              <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-ping" />
              <span className="tracking-widest">STATUS: SYSTEM_COMPILED // MVP_READY</span>
            </div>
          </div>

          <div className="p-8 space-y-10">
            {/* Top overview layout: Name and Motivation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Main Overview Block */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[#00D9FF] font-mono text-xs uppercase tracking-widest font-bold">
                    {language === "ko" ? "미션 분석 기지 // CORE ARCHITECTURE" : "MISSION ARCHITECTURE OVERVIEW"}
                  </span>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-white mt-1">
                    {selectedProj.name}
                  </h3>
                </div>

                <p className="text-sm text-slate-300 font-sans leading-relaxed">
                  {selectedProj.desc}
                </p>

                {/* Core Features bullets */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {language === "ko" ? "핵심 기능 요약" : "Key Inbuilt Capabilities"}
                  </h4>
                  <ul className="space-y-2">
                    {selectedProj.features.map((feat, i) => (
                      <li key={i} className="flex items-start text-xs text-slate-400 font-sans">
                        <span className="p-1 text-[#00D9FF] mr-2 font-mono text-xs select-none">✦</span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Side Info Cards: Why and Who */}
              <div className="lg:col-span-5 space-y-4 font-mono text-xs">
                
                {/* Motivation Box */}
                <div className="p-5 rounded-xl bg-[#020617]/70 border border-slate-850/80 hover:border-[#00D9FF]/20 transition-all">
                  <span className="text-[#38BDF8] block uppercase text-[10px] tracking-wider mb-1.5 font-bold">
                    {language === "ko" ? "■ 제작한 핵심 이유 (Motivation)" : "■ Project Motivation"}
                  </span>
                  <p className="text-slate-300 font-sans leading-relaxed text-xs">
                    {selectedProj.motivation}
                  </p>
                </div>

                {/* Target Audience Box */}
                <div className="p-5 rounded-xl bg-[#020617]/70 border border-slate-850/80 hover:border-[#00D9FF]/20 transition-all">
                  <span className="text-[#00D9FF] block uppercase text-[10px] tracking-wider mb-1.5 font-bold">
                    {language === "ko" ? "■ 핵심 타겟층 (Target Audience)" : "■ Target Audience"}
                  </span>
                  <p className="text-slate-300 font-sans leading-relaxed text-xs">
                    {selectedProj.target}
                  </p>
                </div>

                {/* Tech Stack Box */}
                <div className="p-5 rounded-xl bg-[#020617]/70 border border-slate-850/80 hover:border-[#00D9FF]/20 transition-all space-y-2">
                  <span className="text-emerald-400 block uppercase text-[10px] tracking-wider font-bold">
                    {language === "ko" ? "■ 전체 사용 기술스택 (Tech Stack)" : "■ Technology Stack"}
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProj.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded bg-[#062A3A]/30 border border-slate-850 text-[10px] text-white">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>

            {/* AI Models Comparison Table specific to this project */}
            <div className="border-t border-slate-850/60 pt-10">
              <div className="flex items-center space-x-2.5 mb-6">
                <Brain className="w-5 h-5 text-[#00D9FF]" />
                <h4 className="font-display text-lg font-bold text-white tracking-wide">
                  {language === "ko" ? "인프라 AI 모델 서빙 구조 & 선택 모델" : "AI Core Serving Architecture & Chosen Models"}
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {selectedProj.aiModels.map((model, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-[#03131c]/50 border border-slate-850 flex flex-col justify-between hover:glow-border transition-all">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20 uppercase">
                          {model.maker}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 font-bold">0{idx + 1}</span>
                      </div>
                      <h5 className="font-mono text-sm font-extrabold text-white tracking-wide">
                        {model.name}
                      </h5>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed">
                        <span className="text-[#38BDF8] font-mono font-bold block text-[10px] uppercase mb-1">
                          {language === "ko" ? "임무 가중치 (Role):" : "SYSTEM ROLE:"}
                        </span>
                        {model.role}
                      </p>
                    </div>

                    <div className="border-t border-slate-900 pt-3 mt-4">
                      <span className="text-emerald-400 font-mono font-bold block text-[10px] uppercase mb-1">
                        {language === "ko" ? "이 모델을 선택한 결정적 이유 (Why):" : "CHOSEN REASONING:"}
                      </span>
                      <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                        {model.why}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* If tab is "project3" (AI Story Writer), show the incredible multi-agent interactive simulator! */}
            {activeTab === "project3" && (
              <div className="border-t border-slate-850/60 pt-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-3">
                  <div className="flex items-center space-x-2.5">
                    <Cpu className="w-5 h-5 text-emerald-400 animate-pulse" />
                    <div>
                      <h4 className="font-display text-lg font-bold text-white tracking-wide">
                        {language === "ko" ? "실시간 멀티 에이전트 소설 집필 파이프라인 시뮬레이션" : "Realtime Multi-Agent Fiction Pipeline Simulator"}
                      </h4>
                      <p className="text-xs text-slate-500 font-sans">
                        {language === "ko" 
                          ? "5개의 인공지능 에이전트가 비동기로 작동하여 텍스트 및 Sana 1.6B 일러스트를 생성하는 워크스페이스 제어 시뮬레이터입니다."
                          : "Interact with our active localized orchestrator to observe collaborative agent states in real-time."}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded bg-[#062A3A]/40 border border-[#00D9FF]/25 font-mono text-xs text-[#00D9FF] flex items-center space-x-1">
                    <Activity className="w-3.5 h-3.5 animate-spin" />
                    <span>LOCAL_M4_NODE</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Pipeline Steps Flow Chart */}
                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {pipeline.map((step, idx) => (
                      <div 
                        key={idx}
                        className={`p-4 rounded-xl border transition-all text-left ${
                          pipelineStep === idx
                            ? "bg-[#062A3A]/85 border-[#00D9FF] shadow-[0_0_15px_rgba(0,217,255,0.2)]"
                            : pipelineStep > idx
                            ? "bg-emerald-950/10 border-emerald-500/20 text-slate-400"
                            : "bg-slate-950/40 border-slate-900 text-slate-500"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-mono text-[9px] text-[#00D9FF] font-bold">AGENT 0{idx + 1}</span>
                          {pipelineStep > idx && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                          {pipelineStep === idx && <RefreshCw className="w-4 h-4 text-[#00D9FF] animate-spin" />}
                        </div>
                        <div className={`font-display font-bold text-xs ${pipelineStep >= idx ? "text-white" : "text-slate-500"}`}>
                          {step.name}
                        </div>
                        <p className="text-[10px] text-slate-500 font-sans mt-1.5 leading-relaxed">
                          {step.desc}
                        </p>
                        <div className="font-mono text-[8px] text-[#00D9FF]/60 uppercase tracking-widest mt-2 border-t border-slate-900 pt-1">
                          {step.tech}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Terminal log logs */}
                  <div className="lg:col-span-6 flex flex-col space-y-4">
                    <div className="h-56 rounded-xl bg-slate-950 border border-slate-850 p-5 font-mono text-[10px] text-slate-400 overflow-y-auto space-y-1.5">
                      <div className="flex justify-between border-b border-slate-900 pb-2 mb-3 text-slate-500 uppercase text-[8px] tracking-wider">
                        <span>{language === "ko" ? "지능형 터미널 로그: nexus_story_node" : "TERMINAL CONSOLE: nexus_story_node"}</span>
                        <span>{language === "ko" ? "시간: 로컬" : "TIME: LOCAL"}</span>
                      </div>
                      {logs.length === 0 ? (
                        <div className="text-slate-600 italic">
                          {language === "ko" 
                            ? "에이전트 조율 장치 오프라인. 아래 '시뮬레이션 가동' 단추를 마우스로 눌러 주십시오."
                            : "Agent orchestration system offline. Press 'START MULTI-AGENT PIPELINE' below."}
                        </div>
                      ) : (
                        logs.map((log, i) => (
                          <div 
                            key={i} 
                            className={
                              log.startsWith("[성공]") || log.startsWith("[SUCCESS]")
                                ? "text-emerald-400 font-bold" 
                                : log.startsWith("[시스템 정보]") || log.startsWith("[SYSTEM INFO]")
                                ? "text-[#38BDF8]" 
                                : log.includes("에이전트") || log.includes("Agent")
                                ? "text-[#00D9FF]"
                                : "text-slate-300"
                            }
                          >
                            &gt; {log}
                          </div>
                        ))
                      )}
                      <div ref={terminalEndRef} />
                    </div>

                    <button
                      onClick={runForgeSimulation}
                      disabled={isSimulating}
                      className={`w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-2 ${
                        isSimulating
                          ? "bg-[#062A3A]/40 border border-[#00D9FF]/30 text-[#00D9FF] cursor-not-allowed"
                          : "bg-slate-950 hover:bg-[#062A3A] border border-[#00D9FF]/40 text-white hover:shadow-[0_0_15px_rgba(0,217,255,0.2)] active:scale-[0.98] cursor-pointer"
                      }`}
                    >
                      {isSimulating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{language === "ko" ? "에이전트 오케스트레이션 실행 중..." : "ORCHESTRATING AGENTS..."}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 text-[#00D9FF]" />
                          <span>{language === "ko" ? "시뮬레이션 가동 (Run Pipeline)" : "START MULTI-AGENT PIPELINE"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
