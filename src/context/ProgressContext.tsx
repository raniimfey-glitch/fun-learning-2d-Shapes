import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProgress, StickerItem, BadgeItem } from '../types';
import { STICKERS_DATA, BADGES_DATA } from '../data/shapesData';
import { sounds } from '../utils/soundEffects';

interface ProgressContextType {
  progress: UserProgress;
  setChildName: (name: string) => void;
  addStars: (amount: number, reason?: string) => void;
  markShapeCompleted: (shapeId: string) => void;
  toggleSound: () => void;
  newRewardModal: { isOpen: boolean; type: 'badge' | 'sticker' | 'level'; item: BadgeItem | StickerItem | { level: number } | null };
  closeRewardModal: () => void;
  triggerConfetti: (x?: number, y?: number) => void;
}

const DEFAULT_PROGRESS: UserProgress = {
  childName: 'البَطَلُ الشُّجَاعُ',
  stars: 10, // Starting gift for excitement!
  level: 1,
  completedShapes: ['circle'],
  unlockedStickers: ['st_circle_crown'],
  badges: ['badge_starter'],
  gamesPlayed: 0,
  soundEnabled: true,
  musicEnabled: true,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem('ashkal_kids_progress');
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  const [newRewardModal, setNewRewardModal] = useState<{
    isOpen: boolean;
    type: 'badge' | 'sticker' | 'level';
    item: BadgeItem | StickerItem | { level: number } | null;
  }>({
    isOpen: false,
    type: 'badge',
    item: null,
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ashkal_kids_progress', JSON.stringify(progress));
    } catch {
      // Ignore
    }
    sounds.isMuted = !progress.soundEnabled;
  }, [progress]);

  const triggerConfetti = (x = 0.5, y = 0.5) => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { x, y },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#1A535C', '#FF9F1C', '#A78BFA'],
      });
    } catch {
      // Ignore
    }
  };

  const setChildName = (name: string) => {
    setProgress((prev) => ({ ...prev, childName: name.trim() || 'البطل الصغير' }));
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      sounds.isMuted = !nextSound;
      return { ...prev, soundEnabled: nextSound };
    });
    sounds.playPop();
  };

  const addStars = (amount: number, _reason?: string) => {
    sounds.playStarDing();
    triggerConfetti(0.5, 0.3);

    setProgress((prev) => {
      const newStars = prev.stars + amount;
      const newLevel = Math.floor(newStars / 20) + 1;
      const isLevelUp = newLevel > prev.level;

      // Check new stickers unlocked
      const newUnlockedStickers = [...prev.unlockedStickers];
      STICKERS_DATA.forEach((s) => {
        if (newStars >= s.requiredStars && !newUnlockedStickers.includes(s.id)) {
          newUnlockedStickers.push(s.id);
          // Queue sticker celebration
          setTimeout(() => {
            sounds.playFanfare();
            triggerConfetti(0.5, 0.4);
            setNewRewardModal({ isOpen: true, type: 'sticker', item: s });
          }, 600);
        }
      });

      // Check new badges unlocked
      const newBadges = [...prev.badges];
      BADGES_DATA.forEach((b) => {
        if (newStars >= b.unlockedAtStars && !newBadges.includes(b.id)) {
          newBadges.push(b.id);
          // Queue badge celebration
          setTimeout(() => {
            sounds.playFanfare();
            triggerConfetti(0.5, 0.4);
            setNewRewardModal({ isOpen: true, type: 'badge', item: b });
          }, 800);
        }
      });

      if (isLevelUp) {
        setTimeout(() => {
          sounds.playFanfare();
          triggerConfetti(0.5, 0.4);
          setNewRewardModal({ isOpen: true, type: 'level', item: { level: newLevel } });
        }, 400);
      }

      return {
        ...prev,
        stars: newStars,
        level: newLevel,
        unlockedStickers: newUnlockedStickers,
        badges: newBadges,
      };
    });
  };

  const markShapeCompleted = (shapeId: string) => {
    setProgress((prev) => {
      if (prev.completedShapes.includes(shapeId)) return prev;
      return {
        ...prev,
        completedShapes: [...prev.completedShapes, shapeId],
      };
    });
    addStars(5, 'إتقان شكل جديد');
  };

  const closeRewardModal = () => {
    sounds.playPop();
    setNewRewardModal({ isOpen: false, type: 'badge', item: null });
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        setChildName,
        addStars,
        markShapeCompleted,
        toggleSound,
        newRewardModal,
        closeRewardModal,
        triggerConfetti,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
