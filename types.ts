export interface Developer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  // Feature Engineering Metrics
  workloadCount: number; // Number of active tasks
  avgDelayHours: number; // Rolling average of delay
  activityScore: number; // 0-100% based on commit/jira activity
  // AI Output
  riskScore: number; // 0-100
  predictedRiskScore: number; // Predicted 24h score
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
  xaiReasoning?: string;
}

export interface Team {
  id: string;
  name: string;
  memberCount: number;
}

export interface RiskLog {
  id: string;
  timestamp: string;
  type: 'WARNING' | 'REASSIGNMENT' | 'INFO';
  developerId: string;
  developerName: string;
  message: string;
  aiReasoning: string; // The XAI component
  reassignmentFrom?: string;
  reassignmentTo?: string;
  taskCount?: number;
}

export interface Task {
  id: string;
  title: string;
  assigneeId: string;
  assigneeName: string;
  assigneeAvatar: string;
  status: 'TODO' | 'IN_PROGRESS' | 'COMPLETED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate: string; // relative string for demo e.g. "2d left"
}

export type View = 'DASHBOARD' | 'TEAMS' | 'TASKS' | 'RISK_LOGS' | 'AI_ADVISOR' | 'DATASET';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface AppState {
  developers: Developer[];
  logs: RiskLog[];
  tasks: Task[];
  teams: Team[];
  isSimulating: boolean;
  systemHealth: number;
}