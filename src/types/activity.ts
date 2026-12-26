export type ActivityType =
  | 'submitted'
  | 'edited'
  | 'deleted'
  | 'saved'
  | 'voted'
  | 'reviewed'
  | 'guide'
  | 'reported';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  timestamp: string;
}
