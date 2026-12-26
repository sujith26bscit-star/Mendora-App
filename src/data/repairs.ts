import type { RepairCategory, RepairRecommendation } from '../types/repair';

export const REPAIR_CATEGORIES: RepairCategory[] = [
  'All',
  'Electronics',
  'Appliances',
  'Clothing & Shoes',
  'Bicycles',
  'Furniture',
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
    id: 'rep-3',
    name: 'Stitch & Sole Studio',
    category: 'Clothing & Shoes',
    neighborhood: 'Koramangala',
    rating: 4.8,
    reviewCount: 35,
    turnaround: '2–3 days',
    summary:
      'Clean invisible mending for denim tears and durable rubber sole replacements for leather boots.',
    recommendedBy: 'Meera P.',
    verified: true,
  },
  {
    id: 'rep-4',
    name: 'GreenGear Cycle Works',
    category: 'Bicycles',
    neighborhood: 'HSR Layout',
    rating: 4.6,
    reviewCount: 19,
    turnaround: 'Same day',
    summary:
      'Honest tune-ups without pushing unnecessary upgrades. Great for gear indexing and hydraulic brake bleeds.',
    recommendedBy: 'Karthik S.',
    verified: false,
  },
  {
    id: 'rep-5',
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
    id: 'rep-6',
    name: 'Pulse Audio & Tech',
    category: 'Electronics',
    neighborhood: 'Whitefield',
    rating: 4.5,
    reviewCount: 16,
    turnaround: '1–2 days',
    summary:
      'Fixed headphone hinge snaps and bluetooth speaker charging boards with neat solder work.',
    recommendedBy: 'Vikram R.',
    verified: false,
  },
];
