export type RepairCategory =
  | 'All'
  | 'Electronics'
  | 'Plumbing'
  | 'Electrical'
  | 'Appliances'
  | 'Vehicles'
  | 'Furniture'
  | 'Home Repairs';

export type VoteChoice = 'helpful' | 'not_helpful';

export type ReportReason = 'incorrect' | 'duplicate' | 'inappropriate';
export type ReportStatus = 'open' | 'resolved' | 'dismissed';
export type ModerationStatus = 'approved' | 'pending';

export interface RecommendationReport {
  id: string;
  recommendationId: string;
  reason: ReportReason;
  details: string;
  createdAt: string;
  status: ReportStatus;
}

export interface RepairReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface RepairRecommendation {
  id: string;
  title: string;
  repairType: string;
  name: string;
  category: Exclude<RepairCategory, 'All'>;
  neighborhood: string;
  rating: number;
  reviewCount: number;
  helpfulCount: number;
  notHelpfulCount: number;
  createdAt: number;
  turnaround: string;
  summary: string;
  contact?: string;
  imageUrl?: string;
  recommendedBy: string;
  contributorRole: string;
  postedAt: string;
  verified: boolean;
  moderationStatus?: ModerationStatus;
  reviews?: RepairReview[];
}

export type GuideStatus = 'not_started' | 'in_progress' | 'completed';

export interface RepairGuideStep {
  title: string;
  detail: string;
}

export interface RepairGuide {
  id: string;
  title: string;
  category: Exclude<RepairCategory, 'All'>;
  readTime: string;
  difficulty: 'Easy' | 'Moderate';
  summary: string;
  toolsNeeded: string[];
  safetyTips: string[];
  steps: RepairGuideStep[];
  whenToCallPro: string;
}
