export interface Incident {
  id: string;
  program: string;
  categories: string[];
  personsInvolved: string[];
  stage: string;
  date: string;
}

export const STAGE_CONFIG: Record<string, { bg: string; color: string }> = {
  Creation: { bg: '#EEF4FF', color: '#4f86f7' },
  'Incident Detail': { bg: '#F5EEFF', color: '#a855f7' },
  Review: { bg: '#FFFBEB', color: '#d97706' },
  'Follow Up': { bg: '#FFF0F7', color: '#ec4899' },
  'Compliance & PQ': { bg: '#ECFDF5', color: '#10b981' },
};
