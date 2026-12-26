import type { RepairGuide } from '../types/repair';

export const REPAIR_GUIDES: RepairGuide[] = [
  {
    id: 'guide-electronics',
    title: 'Phone charging port & battery check',
    category: 'Electronics',
    readTime: '3 min read',
    difficulty: 'Easy',
    summary:
      'Safely remove pocket lint from loose charging ports and verify whether a battery actually needs replacing.',
    toolsNeeded: ['Wooden toothpick', 'Bright flashlight', 'Dry microfiber cloth'],
    safetyTips: [
      'Power off the phone completely before cleaning inside the charging port.',
      'Never use metal needles, paperclips, or conductive tools — they can short pins.',
      'Stop immediately if the battery looks swollen, warm, or smells sweet/chemical.',
    ],
    steps: [
      {
        title: 'Inspect the cable and adapter first',
        detail:
          'Test with a known working charger and wall outlet to rule out a frayed cable or faulty brick.',
      },
      {
        title: 'Shine a light into the port',
        detail:
          'Look for compressed dust or lint sitting along the back edge preventing the plug from seating flush.',
      },
      {
        title: 'Gently sweep debris outward',
        detail:
          'Use a wooden or plastic toothpick to hook lint out slowly without pressing down on the center connector tab.',
      },
      {
        title: 'Check battery health metrics',
        detail:
          'Open system battery settings. If peak capacity is below 80% or shutdowns happen abruptly, plan a replacement.',
      },
    ],
    whenToCallPro:
      'If the connector wiggles loosely or the screen is lifting from battery swelling, visit a trusted electronics bench right away.',
  },
  {
    id: 'guide-plumbing',
    title: 'Fix a dripping kitchen sink U-trap',
    category: 'Plumbing',
    readTime: '4 min read',
    difficulty: 'Easy',
    summary:
      'Clear slow cabinet drips caused by loose slip nuts, worn rubber washers, or trapped debris in the P/U-trap.',
    toolsNeeded: ['Bucket', 'Old towel', 'Adjustable wrench', 'Rubber gloves'],
    safetyTips: [
      'Shut off the water supply valves under the sink before loosening any joint.',
      'Wear gloves and avoid chemical drain cleaners if you plan to open the pipe manually.',
      'Check for standing water around any nearby power sockets or garbage disposal plugs.',
    ],
    steps: [
      {
        title: 'Locate the exact drip source',
        detail:
          'Wipe all pipe joints dry and wrap a paper towel around each collar to spot the first wet mark.',
      },
      {
        title: 'Place a bucket underneath',
        detail:
          'Position a wide bucket directly below the curved trap to catch standing water before loosening nuts.',
      },
      {
        title: 'Inspect washers and clear buildup',
        detail:
          'Unscrew the slip nuts by hand (or gently with a wrench), rinse grease from the trap, and replace cracked washers.',
      },
      {
        title: 'Reassemble and leak-test',
        detail:
          'Hand-tighten the nuts evenly (add just a quarter turn if needed), run warm water for 2 minutes, and re-check with dry tissue.',
      },
    ],
    whenToCallPro:
      'If moisture seeps out of the wall pipe itself or returns after replacing washers, call a licensed plumber.',
  },
  {
    id: 'guide-electrical',
    title: 'Safely diagnose a tripping circuit breaker',
    category: 'Electrical',
    readTime: '3 min read',
    difficulty: 'Easy',
    summary:
      'Narrow down whether an overloaded circuit or a faulty appliance is repeatedly tripping your MCB breaker.',
    toolsNeeded: ['Flashlight', 'Dry rubber-soled shoes', 'Sticky labels'],
    safetyTips: [
      'Stand on a dry surface and keep your hands completely dry near the distribution board.',
      'Never touch exposed wiring, scorched sockets, or open the panel cover yourself.',
      'Do not repeatedly force a breaker back on if it trips immediately or feels warm.',
    ],
    steps: [
      {
        title: 'Note which room or appliance lost power',
        detail:
          'Check nearby outlets and lights to map which devices share the tripped circuit.',
      },
      {
        title: 'Unplug high-wattage loads',
        detail:
          'Disconnect heaters, irons, microwaves, or kettles plugged into that line before touching the panel.',
      },
      {
        title: 'Reset the breaker once firmly',
        detail:
          'Switch the tripped MCB fully to OFF, then flip it cleanly back to ON while listening for unusual crackling.',
      },
      {
        title: 'Reconnect devices one at a time',
        detail:
          'Plug appliances back in individually to identify if one unit triggers the trip or if total load is too high.',
      },
    ],
    whenToCallPro:
      'Call a qualified electrician immediately if you smell burning plastic, see spark marks, or the breaker trips with everything unplugged.',
  },
  {
    id: 'guide-appliances',
    title: 'Quiet a rattling washing machine & drain filter',
    category: 'Appliances',
    readTime: '4 min read',
    difficulty: 'Easy',
    summary:
      'Resolve loud spin-cycle vibration and slow draining caused by uneven feet or a clogged front pump filter.',
    toolsNeeded: ['Shallow tray', 'Towel', 'Spirit level (optional)', 'Soft brush'],
    safetyTips: [
      'Unplug the washing machine and shut off the inlet tap before cleaning the filter.',
      'Let hot wash water cool completely before opening the lower drain cap.',
      'Keep spilled water away from the power cord and floor outlets.',
    ],
    steps: [
      {
        title: 'Check floor leveling',
        detail:
          'Push gently on opposite top corners of the machine; if it rocks, adjust the threaded feet until solid.',
      },
      {
        title: 'Open the lower service flap',
        detail:
          'Place a towel and shallow tray in front of the coin trap cover at the bottom corner.',
      },
      {
        title: 'Drain residual water and clear debris',
        detail:
          'Turn the filter cap slowly counterclockwise, remove lint, coins, or pins, and rinse the screen under running water.',
      },
      {
        title: 'Run a short rinse test',
        detail:
          'Tighten the filter cap securely, plug back in, and run a brief rinse-and-spin cycle to verify quiet draining.',
      },
    ],
    whenToCallPro:
      'If grinding noises persist during draining or water leaks from under the drum, book an appliance technician.',
  },
  {
    id: 'guide-vehicles',
    title: 'Scooter & bike brake, tire, and chain check',
    category: 'Vehicles',
    readTime: '5 min read',
    difficulty: 'Moderate',
    summary:
      'A quick pre-ride safety inspection that catches worn brake pads, soft tires, and dry chains early.',
    toolsNeeded: ['Tire pressure gauge', 'Clean rag', 'Chain lube', 'Flashlight'],
    safetyTips: [
      'Park on a flat, stable surface with the engine turned off and keys removed.',
      'Avoid touching exhaust pipes, brake discs, or engines right after riding — they stay very hot.',
      'Keep loose rags and fingers clear while spinning the rear wheel.',
    ],
    steps: [
      {
        title: 'Inspect tire tread and pressure',
        detail:
          'Check pressure while tires are cold and look for nails, sidewall cracks, or uneven bald patches.',
      },
      {
        title: 'Test front and rear brake levers',
        detail:
          'Squeeze both levers firmly — they should engage smoothly halfway with no spongy travel or metal screeching.',
      },
      {
        title: 'Clean and lightly lubricate the chain',
        detail:
          'Wipe road grit off the chain with a dry rag, apply a thin coat of lube along the rollers, and wipe off excess.',
      },
      {
        title: 'Verify lights and horn',
        detail:
          'Turn ignition to accessory and confirm headlight, brake light, indicators, and horn all respond crisply.',
      },
    ],
    whenToCallPro:
      'Leave hydraulic brake bleeds, warped discs, steering wobbles, and major oil leaks to a trusted mechanic.',
  },
  {
    id: 'guide-furniture',
    title: 'Tighten wobbly wooden chair joints',
    category: 'Furniture',
    readTime: '4 min read',
    difficulty: 'Moderate',
    summary:
      'Stabilize creaky dining chairs and loose stretchers using proper wood glue and clamped drying time.',
    toolsNeeded: ['Wood glue', 'Damp cloth', 'Bar clamp or ratchet strap', 'Rubber mallet'],
    safetyTips: [
      'Work in a well-ventilated area and lay cardboard underneath to catch glue drips.',
      'Wear eye protection when gently tapping tight wooden joints apart.',
      'Do not sit on the chair before the glue cures fully (usually 24 hours).',
    ],
    steps: [
      {
        title: 'Identify the loose joints',
        detail:
          'Place the chair on a flat floor and gently wiggle each leg and backrest rail to mark moving joints with tape.',
      },
      {
        title: 'Separate and clean old glue',
        detail:
          'Gently ease loose tenons free and scrape off dried flaky glue so fresh glue bonds directly to bare wood.',
      },
      {
        title: 'Apply wood glue evenly',
        detail:
          'Spread a thin even coat inside the socket and around the dowel, then seat the joint back firmly.',
      },
      {
        title: 'Clamp square and wipe squeeze-out',
        detail:
          'Tighten a clamp or strap gently across the legs, wipe excess glue with a damp cloth, and let cure overnight.',
      },
    ],
    whenToCallPro:
      'For cracked load-bearing legs, broken mortises, or antique veneer restoration, consult a local joinery workshop.',
  },
  {
    id: 'guide-home-repairs',
    title: 'Adjust a sticking wooden door & seal gaps',
    category: 'Home Repairs',
    readTime: '4 min read',
    difficulty: 'Easy',
    summary:
      'Stop seasonal rubbing and drafty door edges by tightening hinge screws and applying fresh weatherstripping.',
    toolsNeeded: ['Screwdriver', 'Wooden toothpicks', 'Wood glue', 'Self-adhesive foam tape'],
    safetyTips: [
      'Support the bottom of a heavy door with a wedge or helper before loosening hinge screws.',
      'Use the right screwdriver tip size to avoid stripping screw heads or slipping onto fingers.',
      'Keep ventilation open if trimming paint or applying silicone sealant.',
    ],
    steps: [
      {
        title: 'Spot where the door rubs',
        detail:
          'Close the door slowly and note shiny scuff marks along the top corner, latch edge, or bottom threshold.',
      },
      {
        title: 'Tighten hinge screws first',
        detail:
          'Often a sagging door just needs snug top-hinge screws. Check every screw on both door leaf and frame.',
      },
      {
        title: 'Reinforce stripped screw holes',
        detail:
          'If a screw spins freely, remove it, dip two toothpicks in wood glue, insert them flush, and re-drive the screw.',
      },
      {
        title: 'Seal draft or rattle gaps',
        detail:
          'Wipe the inner frame clean and press peel-and-stick weatherstripping evenly along the stop strip.',
      },
    ],
    whenToCallPro:
      'If the frame itself has shifted structurally or requires planing off significant timber, call a local carpenter or handyman.',
  },
];
