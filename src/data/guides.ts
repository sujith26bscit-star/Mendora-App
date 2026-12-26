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
    title: 'Spotting hidden sink and pipe leaks early',
    category: 'Plumbing',
    readTime: '3 min read',
    difficulty: 'Easy',
    summary:
      'Catch slow drips under cabinets before they cause swelling or damp patches.',
    tips: [
      'Wrap a dry paper towel around the U-trap joint to reveal hairline drips.',
      'Shut off the angle valve before tightening loose compression nuts.',
      'Share a clear photo of the fitting so the plumber brings the right washer.',
    ],
  },
  {
    id: 'guide-4',
    title: 'Basic vehicle checks before workshop visits',
    category: 'Vehicles',
    readTime: '5 min read',
    difficulty: 'Moderate',
    summary:
      'Simple prep steps that save time and help mechanics diagnose noises accurately.',
    tips: [
      'Note whether squeaks or vibrations happen while braking, turning, or idling.',
      'Check tire pressure and fluid levels on a flat surface when the engine is cool.',
      'Ask for replaced parts to be shown before disposal.',
    ],
  },
  {
    id: 'guide-5',
    title: 'When a breaker keeps tripping',
    category: 'Electrical',
    readTime: '3 min read',
    difficulty: 'Easy',
    summary:
      'Safely narrow down overloaded outlets before calling a licensed electrician.',
    tips: [
      'Unplug high-wattage appliances on that line and test resetting the breaker once.',
      'Never force a warm switch or repeatedly reset a breaker that trips immediately.',
      'Label your main panel circuits once the electrician confirms the mapping.',
    ],
  },
];
