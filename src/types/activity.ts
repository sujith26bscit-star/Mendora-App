export type ActivityType =
  | 'submitted'
  | 'edited'
  | 'deleted'
  | 'saved'
  | 'voted'
  | 'reviewed'
  | 'guide';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  timestamp: string;
}
