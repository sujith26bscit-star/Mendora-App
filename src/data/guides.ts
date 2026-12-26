import type { RepairGuide } from '../types/repair';

export const REPAIR_GUIDES: RepairGuide[] = [
  {
    id: 'guide-1',
    title: 'Before replacing a phone battery',
    category: 'Electronics',
    readTime: '3 min read',
    difficulty: 'Easy',
    summary:
      'Quick checks to confirm whether battery health or background drain is slowing down your phone.',
    tips: [
      'Check battery capacity and peak performance status in system settings.',
      'Clean lint gently from the charging port with a wooden toothpick before blaming the cable.',
      'Ask the shop for a warranty on the replacement cell and adhesive seal.',
    ],
  },
  {
    id: 'guide-2',
    title: 'Noisy washing machine quick checklist',
    category: 'Appliances',
    readTime: '4 min read',
    difficulty: 'Easy',
    summary:
      'Simple checks that solve common rattle, drain, and spin issues before booking a technician.',
    tips: [
      'Verify all four leveling feet sit firmly on the floor.',
      'Inspect the front coin trap and drain filter for stray buttons or hairpins.',
      'Record a short 10-second video of the sound to share when requesting quotes.',
    ],
  },
  {
    id: 'guide-3',
    title: 'Getting the best tailor or cobbler mend',
    category: 'Clothing & Shoes',
    readTime: '3 min read',
    difficulty: 'Easy',
    summary:
      'How to prep denim, jackets, and leather boots so repairs last through daily wear.',
    tips: [
      'Wash garments before drop-off so reinforcement patches bond evenly.',
      'Ask for color-matched darning thread for visible knee or seam repairs.',
      'For shoes, replacing worn heel tips early prevents midsole damage.',
    ],
  },
  {
    id: 'guide-4',
    title: 'Basic bike tune-up vs shop service',
    category: 'Bicycles',
    readTime: '5 min read',
    difficulty: 'Moderate',
    summary:
      'Know what you can handle at home and when to visit a local bicycle workshop.',
    tips: [
      'Wipe and re-lube the chain every 150–200 km to extend drivetrain life.',
      'Check brake pad wear indicators before wet-weather rides.',
      'Leave wheel truing and hydraulic brake bleeds to a specialist bench.',
    ],
  },
];
