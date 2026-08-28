export type SectionType = 'home' | 'learn' | 'games' | 'stickers' | 'certificate' | 'apk_guide';

export type GameType = 'matching' | 'balloon_pop' | 'tangram' | 'quiz' | 'tracing' | 'find_in_room';

export interface RealLifeExample {
  title: string;
  emoji: string;
  description: string;
}

export interface ShapeItem {
  id: string;
  name: string; // Vocalized with Arabic Tashkeel (e.g. مُرَبَّعٌ)
  shortName: string;
  englishName: string;
  sidesCount: number;
  verticesCount: number;
  sidesDesc: string; // e.g. "٤ أَضْلَاعٍ مُتَسَاوِيَةٍ"
  verticesDesc: string; // e.g. "٤ رُؤُوسٍ زَاوِيَةٍ"
  description: string; // Simple child explanation
  rhyme: string; // Catchy song/rhyme
  color: {
    primary: string;
    secondary: string;
    bgLight: string;
    border: string;
    text: string;
    gradient: string;
  };
  examples: RealLifeExample[];
  badgeName: string;
  tracePoints: { x: number; y: number }[]; // Normalised 0-100 coordinates for tracing
}

export interface UserProgress {
  childName: string;
  stars: number;
  level: number;
  completedShapes: string[];
  unlockedStickers: string[];
  badges: string[];
  gamesPlayed: number;
  soundEnabled: boolean;
  musicEnabled: boolean;
}

export interface StickerItem {
  id: string;
  title: string;
  shapeId: string;
  icon: string;
  requiredStars: number;
  description: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAtStars: number;
}
