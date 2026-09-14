export interface WeeklyRecord {
  id: string;
  startDate: string;
  endDate: string;
  count: number;
  note?: string;
  createdAt: string;
}

export interface ToastState {
  show: boolean;
  message: string;
  icon?: string;
}
