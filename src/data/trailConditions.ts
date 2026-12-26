import { TRAILS, type Trail } from './trails';
import { TRAILS_SOUTHERN_NORTHERN } from './trailsSouthernNorthern';
import trailConditions from './dynamic/trailConditions.json';

interface TrailCondition {
  status: 'open' | 'closed' | 'restricted';
  note: string;
  lastChecked: string;
}

const conditions = (trailConditions?.conditions ?? {}) as Record<string, TrailCondition>;

export const ALL_TRAILS: Trail[] = [...TRAILS, ...TRAILS_SOUTHERN_NORTHERN];

export function getMergedTrail(slug: string): (Trail & { condition?: TrailCondition }) | undefined {
  const trail = ALL_TRAILS.find(t => t.slug === slug);
  if (!trail) return undefined;
  const condition = conditions[slug];
  if (!condition) return trail;
  return {
    ...trail,
    condition,
  };
}

export function getTrailStatus(slug: string): TrailCondition['status'] | undefined {
  return conditions[slug]?.status;
}

/** "December 25, 2026", from the date of the last daily check. */
export function checkedOn(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function getTrailConditionsLastUpdated(): string {
  return trailConditions?.lastUpdated ?? '';
}
