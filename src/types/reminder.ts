export interface Reminder {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  completed: boolean;
  completedAt?: Date;
  recurring?: RecurringRule;
  category?: string;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
  notificationId?: string;
  snoozedUntil?: Date;
}

export interface RecurringRule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  interval: number;
  daysOfWeek?: number[]; // 0-6 (Sunday-Saturday)
  dayOfMonth?: number;
  monthOfYear?: number;
  endDate?: Date;
  count?: number; // Number of occurrences
}

export interface SnoozeOption {
  label: string;
  minutes: number;
}

export const DEFAULT_SNOOZE_OPTIONS: SnoozeOption[] = [
  { label: '5 minutes', minutes: 5 },
  { label: '15 minutes', minutes: 15 },
  { label: '30 minutes', minutes: 30 },
  { label: '1 hour', minutes: 60 },
  { label: '2 hours', minutes: 120 },
  { label: '1 day', minutes: 1440 },
];

export const CATEGORIES = [
  { id: 'work', label: 'Work', color: '#3b82f6' },
  { id: 'personal', label: 'Personal', color: '#10b981' },
  { id: 'shopping', label: 'Shopping', color: '#f59e0b' },
  { id: 'health', label: 'Health', color: '#ef4444' },
  { id: 'other', label: 'Other', color: '#8b5cf6' },
];
