import { supabase } from '../lib/supabase';
import type { AuthUser, UserRole } from '../types/auth';
import type {
  GuideStatus,
  ModerationStatus,
  RecommendationReport,
  RepairCategory,
  RepairRecommendation,
  RepairReview,
  ReportReason,
  ReportStatus,
  VoteChoice,
} from '../types/repair';
import type { GuideProgressState } from '../utils/guideProgress';

type ShopCategory = Exclude<RepairCategory, 'All'>;

function formatRelativeTime(isoDate: string): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return 'Recently';

  const diffMinutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 7) return `${diffDays} days ago`;

  const diffWeeks = Math.floor(diffDays / 7);
  return diffWeeks === 1 ? '1 week ago' : `${diffWeeks} weeks ago`;
}

interface ReviewRow {
  id: string;
  recommendation_id: string;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
}

interface RecommendationRow {
  id: string;
  user_id: string | null;
  title: string;
  repair_type: string;
  shop_name: string;
  category: ShopCategory;
  neighborhood: string;
  rating: number | string;
  review_count: number;
  helpful_count: number;
  not_helpful_count: number;
  turnaround: string;
  summary: string;
  contact: string | null;
  image_url: string | null;
  recommended_by: string;
  contributor_role: string;
  verified: boolean;
  moderation_status: ModerationStatus;
  created_at: string;
  reviews?: ReviewRow[];
}

interface ReportRow {
  id: string;
  recommendation_id: string;
  reason: ReportReason;
  details: string;
  status: ReportStatus;
  created_at: string;
}

function mapReviewRow(row: ReviewRow): RepairReview {
  return {
    id: row.id,
    author: row.author,
    rating: Number(row.rating),
    comment: row.comment,
    createdAt: formatRelativeTime(row.created_at),
  };
}

function mapRecommendationRow(row: RecommendationRow): RepairRecommendation {
  const sortedReviews = (row.reviews ?? [])
    .slice()
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .map(mapReviewRow);

  return {
    id: row.id,
    title: row.title,
    repairType: row.repair_type,
    name: row.shop_name,
    category: row.category,
    neighborhood: row.neighborhood,
    rating: Number(row.rating),
    reviewCount: Number(row.review_count),
    helpfulCount: Number(row.helpful_count),
    notHelpfulCount: Number(row.not_helpful_count),
    createdAt: Date.parse(row.created_at) || Date.now(),
    turnaround: row.turnaround,
    summary: row.summary,
    contact: row.contact ?? undefined,
    imageUrl: row.image_url ?? undefined,
    recommendedBy: row.recommended_by,
    contributorRole: row.contributor_role,
    postedAt: formatRelativeTime(row.created_at),
    verified: Boolean(row.verified),
    moderationStatus: row.moderation_status,
    reviews: sortedReviews,
  };
}

function mapReportRow(row: ReportRow): RecommendationReport {
  return {
    id: row.id,
    recommendationId: row.recommendation_id,
    reason: row.reason,
    details: row.details,
    status: row.status,
    createdAt: formatRelativeTime(row.created_at),
  };
}

// ---------- Authentication & Profiles ----------

export async function getUserProfile(
  userId: string,
  fallbackEmail: string,
  fallbackName: string
): Promise<AuthUser> {
  if (!supabase) {
    return { id: userId, name: fallbackName, email: fallbackEmail, role: 'member' };
  }

  const { data } = await supabase
    .from('profiles')
    .select('id, name, email, role')
    .eq('id', userId)
    .maybeSingle();

  if (!data) {
    return { id: userId, name: fallbackName, email: fallbackEmail, role: 'member' };
  }

  return {
    id: data.id as string,
    name: (data.name as string) || fallbackName,
    email: (data.email as string) || fallbackEmail,
    role: ((data.role as UserRole) || 'member'),
  };
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string
): Promise<{ user: AuthUser | null; error: string | null }> {
  if (!supabase) {
    return { user: null, error: 'Supabase is not configured.' };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });

  if (error) {
    return { user: null, error: error.message };
  }

  if (!data.user || !data.session) {
    return {
      user: null,
      error:
        'Account created! Please check your email to confirm your account before logging in.',
    };
  }

  const profile = await getUserProfile(data.user.id, email, name);
  return { user: profile, error: null };
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ user: AuthUser | null; error: string | null }> {
  if (!supabase) {
    return { user: null, error: 'Supabase is not configured.' };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { user: null, error: error?.message ?? 'Unable to sign in.' };
  }

  const fallbackName =
    (data.user.user_metadata?.name as string | undefined) ||
    email.split('@')[0] ||
    'Member';
  const profile = await getUserProfile(data.user.id, email, fallbackName);
  return { user: profile, error: null };
}

export async function signOutUser(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

// ---------- Recommendations ----------

export async function fetchRecommendations(): Promise<{
  items: RepairRecommendation[];
  ownerIdsByUser: Record<string, string>;
}> {
  if (!supabase) {
    return { items: [], ownerIdsByUser: {} };
  }

  const { data, error } = await supabase
    .from('recommendations')
    .select('*, reviews(*)')
    .order('created_at', { ascending: false });

  if (error || !data) {
    return { items: [], ownerIdsByUser: {} };
  }

  const ownerIdsByUser: Record<string, string> = {};
  const items = (data as RecommendationRow[]).map((row) => {
    if (row.user_id) {
      ownerIdsByUser[row.id] = row.user_id;
    }
    return mapRecommendationRow(row);
  });

  return { items, ownerIdsByUser };
}

export async function createRecommendation(
  item: RepairRecommendation,
  userId: string
): Promise<RepairRecommendation | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('recommendations')
    .insert({
      user_id: userId,
      title: item.title,
      repair_type: item.repairType,
      shop_name: item.name,
      category: item.category,
      neighborhood: item.neighborhood,
      rating: item.rating,
      review_count: item.reviewCount,
      helpful_count: 0,
      not_helpful_count: 0,
      turnaround: item.turnaround,
      summary: item.summary,
      contact: item.contact ?? null,
      image_url: item.imageUrl ?? null,
      recommended_by: item.recommendedBy,
      contributor_role: item.contributorRole,
      verified: false,
      moderation_status: 'pending',
    })
    .select('*, reviews(*)')
    .single();

  if (error || !data) return null;
  return mapRecommendationRow(data as RecommendationRow);
}

export async function updateRecommendationInDb(
  item: RepairRecommendation
): Promise<boolean> {
  if (!supabase) return false;

  const { error } = await supabase
    .from('recommendations')
    .update({
      title: item.title,
      repair_type: item.repairType,
      shop_name: item.name,
      category: item.category,
      neighborhood: item.neighborhood,
      rating: item.rating,
      turnaround: item.turnaround,
      summary: item.summary,
      contact: item.contact ?? null,
      image_url: item.imageUrl ?? null,
      recommended_by: item.recommendedBy,
    })
    .eq('id', item.id);

  return !error;
}

export async function deleteRecommendationInDb(id: string): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('recommendations').delete().eq('id', id);
  return !error;
}

export async function updateModerationInDb(
  id: string,
  moderationStatus: ModerationStatus,
  verified: boolean
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('recommendations')
    .update({ moderation_status: moderationStatus, verified })
    .eq('id', id);
  return !error;
}

export async function updateVerifiedInDb(
  id: string,
  verified: boolean
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('recommendations')
    .update({ verified })
    .eq('id', id);
  return !error;
}

// ---------- Reviews ----------

export async function createReviewInDb(
  recommendationId: string,
  review: RepairReview,
  userId: string
): Promise<RepairReview | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('reviews')
    .insert({
      recommendation_id: recommendationId,
      user_id: userId,
      author: review.author,
      rating: review.rating,
      comment: review.comment,
    })
    .select()
    .single();

  if (error || !data) return null;
  return mapReviewRow(data as ReviewRow);
}

// ---------- Votes ----------

export async function fetchUserVotes(
  userId: string
): Promise<Record<string, VoteChoice>> {
  if (!supabase) return {};

  const { data, error } = await supabase
    .from('votes')
    .select('recommendation_id, vote')
    .eq('user_id', userId);

  if (error || !data) return {};

  const votes: Record<string, VoteChoice> = {};
  for (const row of data) {
    votes[row.recommendation_id as string] = row.vote as VoteChoice;
  }
  return votes;
}

export async function upsertVoteInDb(
  recommendationId: string,
  userId: string,
  vote: VoteChoice
): Promise<boolean> {
  if (!supabase) return false;

  const { error } = await supabase
    .from('votes')
    .upsert(
      { recommendation_id: recommendationId, user_id: userId, vote },
      { onConflict: 'recommendation_id,user_id' }
    );

  return !error;
}

// ---------- Bookmarks ----------

export async function fetchBookmarks(userId: string): Promise<string[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('bookmarks')
    .select('recommendation_id')
    .eq('user_id', userId);

  if (error || !data) return [];
  return data.map((row) => row.recommendation_id as string);
}

export async function addBookmarkInDb(
  recommendationId: string,
  userId: string
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('bookmarks')
    .insert({ recommendation_id: recommendationId, user_id: userId });
  return !error;
}

export async function removeBookmarkInDb(
  recommendationId: string,
  userId: string
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('bookmarks')
    .delete()
    .eq('recommendation_id', recommendationId)
    .eq('user_id', userId);
  return !error;
}

// ---------- Reports ----------

export async function fetchReports(): Promise<RecommendationReport[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) return [];
  return (data as ReportRow[]).map(mapReportRow);
}

export async function createReportInDb(
  recommendationId: string,
  userId: string,
  reason: ReportReason,
  details: string
): Promise<RecommendationReport | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('reports')
    .insert({
      recommendation_id: recommendationId,
      user_id: userId,
      reason,
      details,
      status: 'open',
    })
    .select()
    .single();

  if (error || !data) return null;
  return mapReportRow(data as ReportRow);
}

export async function updateReportStatusInDb(
  reportId: string,
  status: ReportStatus
): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('reports')
    .update({ status })
    .eq('id', reportId);
  return !error;
}

// ---------- Guide Progress ----------

export async function fetchGuideProgressFromDb(
  userId: string
): Promise<GuideProgressState> {
  if (!supabase) {
    return { statuses: {}, steps: {}, tools: {} };
  }

  const { data, error } = await supabase
    .from('guide_progress')
    .select('guide_id, status, completed_steps, checked_tools')
    .eq('user_id', userId);

  if (error || !data) {
    return { statuses: {}, steps: {}, tools: {} };
  }

  const statuses: Record<string, GuideStatus> = {};
  const steps: Record<string, number[]> = {};
  const tools: Record<string, number[]> = {};

  for (const row of data) {
    const guideId = row.guide_id as string;
    statuses[guideId] = row.status as GuideStatus;
    steps[guideId] = Array.isArray(row.completed_steps)
      ? (row.completed_steps as number[])
      : [];
    tools[guideId] = Array.isArray(row.checked_tools)
      ? (row.checked_tools as number[])
      : [];
  }

  return { statuses, steps, tools };
}

export async function upsertGuideProgressInDb(
  userId: string,
  guideId: string,
  status: GuideStatus,
  completedSteps: number[],
  checkedTools: number[]
): Promise<boolean> {
  if (!supabase) return false;

  const { error } = await supabase.from('guide_progress').upsert(
    {
      user_id: userId,
      guide_id: guideId,
      status,
      completed_steps: completedSteps,
      checked_tools: checkedTools,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'guide_id,user_id' }
  );

  return !error;
}
