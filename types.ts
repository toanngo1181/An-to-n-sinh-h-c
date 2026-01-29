
export enum RiskLevel {
  MINOR = 'NHỎ',
  MAJOR = 'LỚN',
  CRITICAL = 'NGHIÊM TRỌNG'
}

export type AuditStatus = 'PASS' | 'FAIL' | null;

export interface AuditItem {
  id: string;
  title: string;
  risk: RiskLevel;
  standard: string;
  status: AuditStatus;
  reason: string;
  evidence: string | null;
}

export interface AuditModule {
  id: number;
  name: string;
  items: AuditItem[];
}

export interface AuditResult {
  score: number;
  totalPossible: number;
  percentage: number;
  criticalFails: number;
  conclusion: 'PASS' | 'FIX' | 'FAIL';
}
