
export type RepoRiskLevel = 'low' | 'medium' | 'high';
export type TaskCategory = 'quality' | 'security' | 'delivery' | 'maintenance';
export type TaskStatus = 'pending' | 'running' | 'success' | 'failure';
export type LogLevel = 'info' |'success'| 'warning' | 'error';


export interface Repository {    
    id: number;   
    name: string;
    owner: string;
    description: string;
    language: string;
    branch: string;
    lastCommit: string;
    openPRs: number;
    healthScore: number;
    riskLevel: RepoRiskLevel;
    dependenciesOutdated: number;
    testCoverage: number;
    url: string;
}

export interface AgentTask {
    id: string;
    name: string;
    description: string;
    category: TaskCategory;
}

export interface AgentTaskLog {
    id: number;
    timestamp: string;
    level: LogLevel
    message: string;
}

export interface AgentTaskRun {
    id: number;
    taskId: number;
    repositoryId: number;
    progress: number; 
    startTime: string;
    endTime: string;
    status: TaskStatus;
    logs: AgentTaskLog[];
}

];

export interface AgentLog {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
}

export interface AgentRun {
  id: string;
  repoId: string;
  taskId: string;
  status: TaskStatus;
  progress: number;
  startedAt: string;
  completedAt?: string;
  logs: AgentLog[];
  summary?: string;
  error?: string;
}