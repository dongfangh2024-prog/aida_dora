export type PageType = 'DIKW' | 'DASHBOARD' | 'DECISIONS' | 'INTERVIEW' | 'GENERATOR';

export interface Ontology {
  id: string;
  name: string;
  description: string;
  code: string;
  isPublished: boolean;
  decisionPointsCount: number;
}

export interface DecisionPoint {
  id: string;
  ontologyId: string;
  name: string;
  description: string;
  category: string;
  isCompleted: boolean; // 是否点亮（通过访谈）
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  metricTarget: string; // 关联的 DORA 效能指标，如 MTTR, Deployment Frequency 等
}

export interface ChatMessage {
  id: string;
  role: 'interviewer' | 'interviewee' | 'system';
  content: string;
  timestamp: string;
}

export interface StorySlice {
  id: string;
  title: string;
  source: string;
  content: string;
  tag: string;
}
