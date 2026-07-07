export type FeatureStep = {
  title: string;
  steps: string[];
};

export const featurePlan: FeatureStep[] = [
  {
    title: 'AI Home Discovery',
    steps: [
      'Ship a single-screen dashboard with a hero puzzle prompt and thumb-reachable quick actions.',
      'Add curated inspiration chips for trending puzzle styles and social-ready aspect ratios.',
      'Connect recent creations and daily credit state once account APIs are available.'
    ]
  },
  {
    title: 'Creation Hub',
    steps: [
      'Capture prompt, image source, piece count, and mood in a glass-panel generator form.',
      'Preview estimated credit cost before generation and block invalid combinations inline.',
      'Queue generation states: drafting, rendering, slicing, and ready-to-play.'
    ]
  },
  {
    title: 'Puzzle Play & Snap',
    steps: [
      'Build a fluid puzzle canvas that scales across iOS, Android, and web breakpoints.',
      'Implement tactile snap feedback with green pulse, neon particles, and optional haptics.',
      'Track progress, timer, streaks, hints, and completion rewards.'
    ]
  },
  {
    title: 'Collection Gallery',
    steps: [
      'Organize generated puzzles into playable, completed, and shared collections.',
      'Add filters for difficulty, style, date, and favorite status.',
      'Support offline metadata caching after the first backend integration pass.'
    ]
  },
  {
    title: 'Credits & Social Share',
    steps: [
      'Surface low-credit alerts before expensive actions with clear upgrade paths.',
      'Create share-card variants for completion moments, collections, and generation previews.',
      'Wire platform-native share sheets and TikTok/Instagram story-safe exports.'
    ]
  }
];

export const puzzleCards = [
  { title: 'Neon Cat Arcade', pieces: 48, progress: 0.72, accent: '#00D4FF' },
  { title: 'Sunset Synthwave', pieces: 96, progress: 0.34, accent: '#FF8C00' },
  { title: 'Crystal Dragon', pieces: 144, progress: 1, accent: '#28A745' }
];
