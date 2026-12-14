export interface MonthActivity {
  short: string;
  name: string;
  days: number;
  status: 'not_started' | 'off' | 'active' | 'peak' | 'outline';
  /** Day-of-month (1-31) activity intensity (1..4) */
  activeDays: Record<number, number>;
}

export interface SkillEntry {
  id: string;
  name: string;
  dateLabel: string;
  /** 0 = Jan .. 11 = Dec */
  startMonthIndex: number;
  icon: 'android' | 'database' | 'spark' | 'web';
  description: string;
}

export interface DayBar {
  label: string;
  value: number; // 0..100
  isPeak?: boolean;
}

export interface PassportData {
  holderName: string;
  shortCode: string;
  year: number;
  nextYear: number;
  avatarUrl: string;
  daysInBuild: number;
  appsBuilt: number;
  androidApps: number;
  busiestMonthName: string;
  busiestMonthShort: string;
  activeMonthCount: number;
  badgeTitle: string;
  badgeSubtitle: string;
  promptsSent: number;
  avgStepsPerPrompt: number;
  totalAgentSteps: number;
  turnsCount: number;
  footstepMeters: number;
  lapTargetMeters: number;
  tokensGeneratedLabel: string;
  pagesFilled: number;
  thinkingTokensLabel: string;
  peakDayOfWeek: string;
  peakTimeOfDay: string;
  peakHoursLabel: string;
  peakCardSubtitle: string;
  /** 24 hourly activity intensities (0..100), index 0 = 12AM .. 23 = 11PM */
  hourlyActivity: number[];
  longestStreakDays: number;
  streakRangeLabel: string;
  streakDates: number[];
  weeklyActivity: DayBar[];
  months: MonthActivity[];
  skills: SkillEntry[];
  integrationName: string;
  renewed: boolean;
}

export type ViewMode = 'single' | 'spread';

export interface ZipImageItem {
  name: string;
  url: string;
}
