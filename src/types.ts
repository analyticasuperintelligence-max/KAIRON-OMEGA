export type ViewState = 'dashboard' | 'simulation' | 'portal' | 'guidelines';

export interface DataMetric {
  name: string;
  value: number;
  status: 'optimal' | 'warning' | 'critical';
}
