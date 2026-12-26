export type AppSection =
  | 'home'
  | 'explore'
  | 'add'
  | 'guides'
  | 'profile'
  | 'admin';

export type PrimarySection = Exclude<AppSection, 'admin'>;

export interface NavItem {
  id: PrimarySection;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home' },
  { id: 'explore', label: 'Explore', shortLabel: 'Explore' },
  { id: 'add', label: 'Add Recommendation', shortLabel: 'Add' },
  { id: 'guides', label: 'Guides', shortLabel: 'Guides' },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile' },
];
