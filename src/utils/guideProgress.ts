import type { GuideStatus } from '../types/repair';

const STORAGE_KEY = 'mendora_guide_progress_v1';

export interface GuideProgressState {
  statuses: Record<string, GuideStatus>;
  steps: Record<string, number[]>;
  tools: Record<string, number[]>;
}

const EMPTY_PROGRESS: GuideProgressState = {
  statuses: {},
  steps: {},
  tools: {},
};

const VALID_STATUSES = new Set<GuideStatus>([
  'not_started',
  'in_progress',
  'completed',
]);

export function loadGuideProgress(): GuideProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY_PROGRESS;

    const data = parsed as Record<string, unknown>;
    const statuses: Record<string, GuideStatus> = {};
    const steps: Record<string, number[]> = {};
    const tools: Record<string, number[]> = {};

    if (data.statuses && typeof data.statuses === 'object') {
      for (const [key, value] of Object.entries(
        data.statuses as Record<string, unknown>
      )) {
        if (typeof value === 'string' && VALID_STATUSES.has(value as GuideStatus)) {
          statuses[key] = value as GuideStatus;
        }
      }
    }

    if (data.steps && typeof data.steps === 'object') {
      for (const [key, value] of Object.entries(
        data.steps as Record<string, unknown>
      )) {
        if (Array.isArray(value)) {
          steps[key] = value.filter(
            (item): item is number => typeof item === 'number' && Number.isInteger(item)
          );
        }
      }
    }

    if (data.tools && typeof data.tools === 'object') {
      for (const [key, value] of Object.entries(
        data.tools as Record<string, unknown>
      )) {
        if (Array.isArray(value)) {
          tools[key] = value.filter(
            (item): item is number => typeof item === 'number' && Number.isInteger(item)
          );
        }
      }
    }

    return { statuses, steps, tools };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function saveGuideProgress(progress: GuideProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getGuideStatusLabel(status: GuideStatus): string {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'in_progress':
      return 'In Progress';
    default:
      return 'Not Started';
  }
}
