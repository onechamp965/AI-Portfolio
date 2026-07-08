export interface Mission {
  id: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  technology: string[];
  result: string;
  status: string;
  version: string;
  pipeline?: string[];
  anomaly?: string;
  yield?: string;
}

export interface TransmissionLog {
  id: string;
  date: string;
  title: string;
  description: string;
  topics: string[];
  readTime: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  isRAG?: boolean;
  ragNode?: string;
}

export interface TechCategory {
  title: string;
  subtitle: string;
  techs: string[];
}

export interface SystemMetrics {
  cpu: number;
  memory: number;
  latency: number;
  throughput: number;
}
