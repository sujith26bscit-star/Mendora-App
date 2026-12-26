import type { RepairCategory, RepairRecommendation } from '../types/repair';

export type MatchedField = 'Title' | 'Repair type' | 'Category' | 'Location';

export interface RepairSearchFilters {
  query: string;
  category: RepairCategory;
  location: string;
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

    if (!matchesCategory || !matchesLocation) {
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
