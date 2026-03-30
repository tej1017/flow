import { Developer, Team, Task } from './types';

export const INITIAL_DEVELOPERS: Developer[] = [
  {
    id: 'd1',
    name: 'Teja',
    role: 'Senior Backend',
    avatar: 'https://picsum.photos/100/100?random=1',
    workloadCount: 4,
    avgDelayHours: 2.1,
    activityScore: 92,
    riskScore: 12,
    predictedRiskScore: 15,
    riskLevel: 'LOW'
  },
  {
    id: 'd2',
    name: 'Pooja',
    role: 'Frontend Lead',
    avatar: 'https://picsum.photos/100/100?random=2',
    workloadCount: 6,
    avgDelayHours: 5.5,
    activityScore: 78,
    riskScore: 35,
    predictedRiskScore: 38,
    riskLevel: 'LOW'
  },
  {
    id: 'd3',
    name: 'Mehek',
    role: 'Full Stack',
    avatar: 'https://picsum.photos/100/100?random=3',
    workloadCount: 8,
    avgDelayHours: 18.2,
    activityScore: 45,
    riskScore: 78,
    predictedRiskScore: 82,
    riskLevel: 'HIGH'
  },
  {
    id: 'd4',
    name: 'Divya',
    role: 'DevOps',
    avatar: 'https://picsum.photos/100/100?random=4',
    workloadCount: 3,
    avgDelayHours: 0.5,
    activityScore: 98,
    riskScore: 5,
    predictedRiskScore: 4,
    riskLevel: 'LOW'
  }
];

export const INITIAL_TEAMS: Team[] = [
  { id: 't1', name: 'Alpha Team', memberCount: 3 },
  { id: 't2', name: 'mytho', memberCount: 1 }
];

export const INITIAL_TASKS: Task[] = [
    { id: 't1', title: 'API Gateway Implementation', assigneeId: 'd1', assigneeName: 'Teja', assigneeAvatar: 'TE', status: 'TODO', priority: 'HIGH', dueDate: '2d left' },
    { id: 't2', title: 'Database Migration Script', assigneeId: 'd3', assigneeName: 'Mehek', assigneeAvatar: 'ME', status: 'IN_PROGRESS', priority: 'MEDIUM', dueDate: '4h left' },
    { id: 't3', title: 'Frontend Auth Flow', assigneeId: 'd2', assigneeName: 'Pooja', assigneeAvatar: 'PO', status: 'TODO', priority: 'MEDIUM', dueDate: '1d left' },
    { id: 't4', title: 'CI/CD Pipeline Fix', assigneeId: 'd4', assigneeName: 'Divya', assigneeAvatar: 'DI', status: 'COMPLETED', priority: 'HIGH', dueDate: 'Done' },
];