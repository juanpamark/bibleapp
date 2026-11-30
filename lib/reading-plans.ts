import { STUDY_PLANS, StudyPlanItem, PlanDayReading } from './study-catalog';
import { recordDailyReading } from './storage';

export const READING_PLANS_STORAGE_KEY = 'biblia_reading_plans_v1';

export interface UserPlanProgress {
  planId: string;
  startedAt: string;
  updatedAt: string;
  completedDays: number[];
  completedAt?: string | null;
}

export type PlansProgressMap = Record<string, UserPlanProgress>;

function emitPlansChange(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('biblia-plans-change'));
  }
}

export function getPlansProgressMap(): PlansProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(READING_PLANS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as PlansProgressMap;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed;
  } catch {
    return {};
  }
}

function savePlansProgressMap(map: PlansProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(READING_PLANS_STORAGE_KEY, JSON.stringify(map));
    emitPlansChange();
  } catch {}
}

export function getPlanById(planId: string): StudyPlanItem | undefined {
  return STUDY_PLANS.find((p) => p.id === planId);
}

export function startReadingPlan(planId: string): UserPlanProgress | null {
  const plan = getPlanById(planId);
  if (!plan) return null;
  const map = getPlansProgressMap();
  const existing = map[planId];
  if (existing) {
    return existing;
  }
  const now = new Date().toISOString();
  const created: UserPlanProgress = {
    planId,
    startedAt: now,
    updatedAt: now,
    completedDays: [],
    completedAt: null,
  };
  map[planId] = created;
  savePlansProgressMap(map);
  return created;
}

export function togglePlanDay(planId: string, day: number): UserPlanProgress | null {
  const plan = getPlanById(planId);
  if (!plan || day < 1 || day > plan.days) return null;

  const map = getPlansProgressMap();
  const now = new Date().toISOString();
  const prev: UserPlanProgress = map[planId] || {
    planId,
    startedAt: now,
    updatedAt: now,
    completedDays: [],
    completedAt: null,
  };

  const hasDay = prev.completedDays.includes(day);
  const nextDays = hasDay
    ? prev.completedDays.filter((d) => d !== day)
    : [...prev.completedDays, day].sort((a, b) => a - b);

  const isAllDone = nextDays.length >= plan.days;
  const updated: UserPlanProgress = {
    ...prev,
    updatedAt: now,
    completedDays: nextDays,
    completedAt: isAllDone ? prev.completedAt || now : null,
  };

  map[planId] = updated;
  savePlansProgressMap(map);

  if (!hasDay) {
    const daySpec = plan.readings.find((r) => r.day === day);
    const firstPassage = daySpec?.passages.find((p) => p.chapter >= 1) || daySpec?.passages[0];
    if (firstPassage && firstPassage.chapter >= 1) {
      void recordDailyReading(firstPassage.book, firstPassage.chapter, 1);
    }
  }

  return updated;
}

export function completePlanDay(planId: string, day: number): UserPlanProgress | null {
  const map = getPlansProgressMap();
  const existing = map[planId];
  if (existing?.completedDays.includes(day)) {
    return existing;
  }
  return togglePlanDay(planId, day);
}

export function leaveReadingPlan(planId: string): void {
  const map = getPlansProgressMap();
  if (map[planId]) {
    delete map[planId];
    savePlansProgressMap(map);
  }
}

export function resetReadingPlan(planId: string): UserPlanProgress | null {
  const plan = getPlanById(planId);
  if (!plan) return null;
  const map = getPlansProgressMap();
  const now = new Date().toISOString();
  const reset: UserPlanProgress = {
    planId,
    startedAt: now,
    updatedAt: now,
    completedDays: [],
    completedAt: null,
  };
  map[planId] = reset;
  savePlansProgressMap(map);
  return reset;
}

export function getNextPendingDay(
  plan: StudyPlanItem,
  progress?: UserPlanProgress | null
): PlanDayReading | null {
  const doneSet = new Set(progress?.completedDays || []);
  for (const r of plan.readings) {
    if (!doneSet.has(r.day)) return r;
  }
  return null;
}

export function getActivePlansSummary(): Array<{
  plan: StudyPlanItem;
  progress: UserPlanProgress;
  percent: number;
  nextReading: PlanDayReading | null;
}> {
  const map = getPlansProgressMap();
  const items: Array<{
    plan: StudyPlanItem;
    progress: UserPlanProgress;
    percent: number;
    nextReading: PlanDayReading | null;
  }> = [];

  for (const plan of STUDY_PLANS) {
    const prog = map[plan.id];
    if (!prog) continue;
    const percent = Math.min(100, Math.round((prog.completedDays.length / plan.days) * 100));
    items.push({
      plan,
      progress: prog,
      percent,
      nextReading: getNextPendingDay(plan, prog),
    });
  }

  return items.sort(
    (a, b) => new Date(b.progress.updatedAt).getTime() - new Date(a.progress.updatedAt).getTime()
  );
}

export function buildPlanReadingHref(planId: string, reading: PlanDayReading): string {
  const first = reading.passages[0];
  if (!first) return '/lector';
  return `/lector/${first.book}/${first.chapter}?plan=${encodeURIComponent(planId)}&day=${reading.day}`;
}
