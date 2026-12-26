import type { RepairCategory, RepairRecommendation } from '../types/repair';

export type MatchedField = 'Title' | 'Repair type' | 'Category' | 'Location';
export type SortOption = 'newest' | 'helpful';

export interface RepairSearchFilters {
  query: string;
  category: RepairCategory;
  location: string;
  minRating: number;
}

function getTokens(query: string): string[] {
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

export function getLocations(items: RepairRecommendation[]): string[] {
  return Array.from(new Set(items.map((item) => item.neighborhood))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getMatchedFields(
  item: RepairRecommendation,
  query: string
): MatchedField[] {
  const tokens = getTokens(query);
  if (tokens.length === 0) return [];

  const checks: Array<[MatchedField, string]> = [
    ['Title', item.title.toLowerCase()],
    ['Repair type', item.repairType.toLowerCase()],
    ['Category', item.category.toLowerCase()],
    ['Location', item.neighborhood.toLowerCase()],
  ];

  const matched: MatchedField[] = [];
  for (const [label, value] of checks) {
    if (tokens.some((token) => value.includes(token))) {
      matched.push(label);
    }
  }
  return matched;
}

export function filterRecommendations(
  items: RepairRecommendation[],
  filters: RepairSearchFilters
): RepairRecommendation[] {
  const tokens = getTokens(filters.query);

  return items.filter((item) => {
    const matchesCategory =
      filters.category === 'All' || item.category === filters.category;
    const matchesLocation =
      filters.location === 'All' || item.neighborhood === filters.location;
    const matchesRating = item.rating >= filters.minRating;

    if (!matchesCategory || !matchesLocation || !matchesRating) {
      return false;
    }

    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      item.title,
      item.repairType,
      item.category,
      item.neighborhood,
      item.name,
      item.summary,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

export function sortRecommendations(
  items: RepairRecommendation[],
  sortBy: SortOption
): RepairRecommendation[] {
  return [...items].sort((a, b) => {
    if (sortBy === 'helpful') {
      return (
        b.helpfulCount - a.helpfulCount ||
        b.rating - a.rating ||
        b.createdAt - a.createdAt
      );
    }
    return b.createdAt - a.createdAt || b.helpfulCount - a.helpfulCount;
  });
}
