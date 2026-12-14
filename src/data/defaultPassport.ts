import type { PassportData } from '../types/passport';

export const DEFAULT_PASSPORT_DATA: PassportData = {
  holderName: '한국생활음악강사협회(GAT)',
  shortCode: 'GAT',
  year: 2026,
  nextYear: 2027,
  avatarUrl: './gat-emblem-dots.png',
  daysInBuild: 7,
  appsBuilt: 7,
  androidApps: 1,
  busiestMonthName: 'February',
  busiestMonthShort: 'FEB',
  activeMonthCount: 3,
  badgeTitle: 'STEADY BUILDER',
  badgeSubtitle: 'IN THE FLOW',
  promptsSent: 17,
  avgStepsPerPrompt: 10,
  totalAgentSteps: 164,
  turnsCount: 5,
  footstepMeters: 123,
  lapTargetMeters: 250,
  tokensGeneratedLabel: '109.3K',
  pagesFilled: 312,
  thinkingTokensLabel: '47K',
  peakDayOfWeek: 'Monday',
  peakTimeOfDay: 'nights.',
  peakHoursLabel: '10PM-3AM',
  peakCardSubtitle: '10PM · NIGHT OWL',
  // Index 0 = 12AM (top), going clockwise around 24h dial
  // Peak between 10PM (22) and 3AM (3) matches Spread 05 sunburst
  hourlyActivity: [
    22, // 0: 12AM
    62, // 1: 1AM (yellow)
    32, // 2: 2AM (yellow)
    34, // 3: 3AM (muted)
    8,  // 4: 4AM
    6,  // 5: 5AM
    14, // 6: 6AM
    10, // 7: 7AM
    8,  // 8: 8AM
    6,  // 9: 9AM
    6,  // 10: 10AM
    8,  // 11: 11AM
    12, // 12: 12PM
    16, // 13: 1PM
    46, // 14: 2PM (muted)
    14, // 15: 3PM
    12, // 16: 4PM
    14, // 17: 5PM
    78, // 18: 6PM (muted)
    16, // 19: 7PM
    12, // 20: 8PM
    18, // 21: 9PM
    94, // 22: 10PM (tall yellow peak)
    38, // 23: 11PM (yellow)
  ],
  longestStreakDays: 2,
  streakRangeLabel: 'MAY 23 - MAY 24',
  streakDates: [23, 24],
  weeklyActivity: [
    { label: 'MON', value: 92, isPeak: true },
    { label: 'TUE', value: 2 },
    { label: 'WED', value: 26 },
    { label: 'THU', value: 2 },
    { label: 'FRI', value: 2 },
    { label: 'SAT', value: 26 },
    { label: 'SUN', value: 78 },
  ],
  months: [
    { short: 'JAN', name: 'January', days: 0, status: 'not_started', activeDays: {} },
    {
      short: 'FEB',
      name: 'February',
      days: 2,
      status: 'peak',
      activeDays: { 21: 4, 23: 2 },
    },
    {
      short: 'MAR',
      name: 'March',
      days: 3,
      status: 'active',
      activeDays: { 1: 2, 20: 1, 27: 4 },
    },
    { short: 'APR', name: 'April', days: 0, status: 'off', activeDays: {} },
    {
      short: 'MAY',
      name: 'May',
      days: 2,
      status: 'outline',
      activeDays: { 23: 2, 24: 1 },
    },
    { short: 'JUN', name: 'June', days: 0, status: 'off', activeDays: {} },
    { short: 'JUL', name: 'July', days: 0, status: 'off', activeDays: {} },
    { short: 'AUG', name: 'August', days: 0, status: 'off', activeDays: {} },
    { short: 'SEP', name: 'September', days: 0, status: 'off', activeDays: {} },
    { short: 'OCT', name: 'October', days: 0, status: 'off', activeDays: {} },
    { short: 'NOV', name: 'November', days: 0, status: 'off', activeDays: {} },
    { short: 'DEC', name: 'December', days: 0, status: 'off', activeDays: {} },
  ],
  skills: [
    {
      id: 'android-ui',
      name: 'ANDROID UI',
      dateLabel: 'MAY 23',
      startMonthIndex: 4,
      icon: 'android',
      description: 'Built native-feeling Android layouts, interactive views & mobile flows.',
    },
    {
      id: 'room-db',
      name: 'ROOM DB',
      dateLabel: 'MAY 23',
      startMonthIndex: 4,
      icon: 'database',
      description: 'Structured local persistence, entities & reactive queries with Room.',
    },
  ],
  integrationName: 'GEMINI API',
  renewed: true,
};

export function buildMrzLines(data: PassportData): [string, string] {
  const code = (data.shortCode || 'BLD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'BLD';
  const peak = (data.busiestMonthShort || 'FEB').toUpperCase().slice(0, 3);
  const yr = String(data.year);
  const yrShort = yr.slice(-2);
  const line1 = `P<AIS<<${code}<<BUILD<YEAR<${yr}`.padEnd(44, '<').slice(0, 44);
  const line2Core = `AIS${yr}<<${data.daysInBuild}D<<${data.activeMonthCount}M12<<PEAK<${peak}`;
  const padLen = Math.max(2, 44 - line2Core.length - yrShort.length);
  const line2 = `${line2Core}${'<'.repeat(padLen)}${yrShort}`.slice(0, 44);
  return [line1, line2];
}
