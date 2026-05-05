export interface TrendDataPoint {
  month: string;
  incidents: number;
  investigations: number;
}

export interface StageDataPoint {
  label: string;
  value: number; // percentage 0–100
  color: string; // hex e.g. "#4f86f7"
}
