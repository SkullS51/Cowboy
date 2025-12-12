export enum AppView {
  DASHBOARD = 'DASHBOARD',
  KEYBOARD_DEMO = 'KEYBOARD_DEMO',
  THREAT_SCANNER = 'THREAT_SCANNER',
  AI_ADVISOR = 'AI_ADVISOR'
}

export interface SecurityStat {
  name: string;
  value: number;
  color: string;
}

export interface ThreatLog {
  id: string;
  timestamp: string;
  type: 'PHONE' | 'URL' | 'INPUT';
  content: string;
  status: 'SAFE' | 'WARNING' | 'DANGER';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
