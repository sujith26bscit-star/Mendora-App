import type { RepairCategory, RepairRecommendation } from '../types/repair';

export const REPAIR_CATEGORIES: RepairCategory[] = [
  'All',
  'Electronics',
  'Plumbing',
  'Electrical',
  'Appliances',
  'Vehicles',
  'Furniture',
  'Home Repairs',
];

export const SAMPLE_RECOMMENDATIONS: RepairRecommendation[] = [
  {
    id: 'rep-1',
    name: 'CircuitCare Bench',
    category: 'Electronics',
    neighborhood: 'Indiranagar',
    rating: 4.9,
    reviewCount: 42,
    turnaround: 'Same day',
    summary:
      'Replaced a swollen laptop battery and fixed a loose USB-C charging port at half the service-center quote.',
    recommendedBy: 'Asha M.',
    verified: true,
  },
  {
    id: 'rep-2',
    name: 'ClearFlow Plumbing Co.',
    category: 'Plumbing',
    neighborhood: 'Koramangala',
    rating: 4.8,
    reviewCount: 31,
    turnaround: 'Same day',
    summary:
      'Fixed a leaking kitchen sink trap and low bathroom pressure without tearing out any wall tiles.',
    recommendedBy: 'Meera P.',
    verified: true,
  },
  {
    id: 'rep-3',
    name: 'BrightLine Electricals',
    category: 'Electrical',
    neighborhood: 'BTM Layout',
    rating: 4.7,
    reviewCount: 27,
    turnaround: 'Same day',
    summary:
      'Safely diagnosed a tripping MCB breaker and replaced worn modular switches with clear upfront pricing.',
    recommendedBy: 'Sanjay D.',
    verified: true,
  },
  {
    id: 'rep-4',
    name: 'SteadySpin Appliances',
    category: 'Appliances',
    neighborhood: 'Jayanagar',
    rating: 4.7,
    reviewCount: 28,
    turnaround: 'Next day',
    summary:
      'Diagnosed a noisy washing machine drain pump in 15 minutes and carried the genuine spare part on the visit.',
    recommendedBy: 'Rohan K.',
    verified: true,
  },
  {
    id: 'rep-5',
    name: 'GreenGear Auto & Cycle',
    category: 'Vehicles',
    neighborhood: 'HSR Layout',
    rating: 4.6,
    reviewCount: 35,
    turnaround: 'Same day',
    summary:
      'Honest brake service, scooter tune-ups, and cycle gear indexing without pushing unnecessary replacements.',
    recommendedBy: 'Karthik S.',
    verified: false,
  },
  {
    id: 'rep-6',
    name: 'Oak & Joinery Workshop',
    category: 'Furniture',
    neighborhood: 'Malleshwaram',
    rating: 4.9,
    reviewCount: 24,
    turnaround: '3–5 days',
    summary:
      'Restored two wobbly teak dining chairs and re-caned the seats while keeping the original finish.',
    recommendedBy: 'Divya N.',
    verified: true,
  },
  {
    id: 'rep-7',
    name: 'Cornerstone Handyman',
    category: 'Home Repairs',
    neighborhood: 'Whitefield',
    rating: 4.8,
    reviewCount: 22,
    turnaround: '1–2 days',
    summary:
      'Re-aligned sticky wooden doors, patched balcony hairline cracks, and sealed window frames before the rains.',
    recommendedBy: 'Vikram R.',
    verified: true,
  },
  {
    id: 'rep-8',
    name: 'Pulse Audio & Tech',
    category: 'Electronics',
    neighborhood: 'Whitefield',
    rating: 4.5,
    reviewCount: 16,
    turnaround: '1–2 days',
    summary:
      'Fixed headphone hinge snaps and bluetooth speaker charging boards with neat solder work.',
    recommendedBy: 'Neha T.',
    verified: false,
  },
];
