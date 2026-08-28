import React, { useState } from 'react';
import { motion } from 'motion/react';
import { STICKERS_DATA, BADGES_DATA } from '../data/shapesData';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/soundEffects';
import { StickerItem, BadgeItem } from '../types';
import { Sparkles, Trash2, Trophy, Star, Lock, Image as ImageIcon, Heart } from 'lucide-react';

interface PlacedSticker {
  id: string;
  icon: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

const BACKGROUND_THEMES = [
  { id: 'meadow', title: 'حَدِيقَةُ الأَزْهَارِ', bg: 'from-emerald-200 via-teal-100 to-amber-100', emoji: '🌳' },
  { id: 'space', title: 'فَضَاءُ النُّجُومِ', bg: 'from-indigo-900 via-purple-900 to-slate-900', emoji: '🌌', isDark: true },
  { id: 'ocean', title: 'أَعْمَاقُ البَحْرِ', bg: 'from-sky-300 via-cyan-200 to-blue-300', emoji: '🌊' },
  { id: 'sunset', title: 'غُرُوبُ الشَّمْسِ', bg: 'from-rose-300 via-orange-200 to-amber-100', emoji: '🌅' },
];

export const StickersSection: React.FC = () => {
  const { progress, triggerConfetti } = useProgress();
  const [placedStickers, setPlacedStickers] = useState<PlacedSticker[]>([]);
  const [currentTheme, setCurrentTheme] = useState(BACKGROUND_THEMES[0]);
  const [activeTab, setActiveTab] = useState<'album' | 'canvas' | 'badges'>('canvas');

  const handleAddStickerToCanvas = (sticker: StickerItem) => {
    if (!progress.unlockedStickers.includes(sticker.id)) {
      sounds.speakArabic(`تَحْتَاجُ إِلَى ${sticker.requiredStars} نَجْمَةً لِفَتْحِ هَذَا المُلْصَقِ!`);
      return;
    }

    sounds.playPop();
    const newPlaced: PlacedSticker = {
      id: `${sticker.id}_${Date.now()}`,
      icon: sticker.icon,
      x: 30 + Math.random() * 40,
      y: 30 + Math.random() * 40,
      rotation: Math.floor(Math.random() * 30) - 15,
      scale: 1,
    };

    setPlacedStickers((prev) => [...prev, newPlaced]);
    sounds.speakArabic(`وَضَعْتَ ${sticker.title}`);
  };

  const handleRemoveSticker = (id: string) => {
    sounds.playPop();
    setPlacedStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearCanvas = () => {
    sounds.playPop();
    setPlacedStickers([]);
  };

  const handleSaveArtwork = () => {
    sounds.playFanfare();
    triggerConfetti(0.5, 0.4);
    sounds.speakArabic('لَوْحَةٌ فَنِّيَّةٌ رَائِعَةٌ جِدًّا يَا بَطَلُ!');
  };

  return (
    <div className="py-4 px-3 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1 rounded-full bg-purple-100 text-purple-800 text-sm font-extrabold border border-purple-300">
          ✨ مَمْلَكَةُ المُلْصَقَاتِ وَالأَوْسِمَةِ
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-800 font-fun">
          أَلْبُومُ الجَوَائِزِ وَلَوْحَةُ الإِبْدَاعِ
        </h1>
        <p className="text-gray-600 font-bold text-sm sm:text-base">
          اِفْتَحِ المُلْصَقَاتِ بِجَمْعِ النُّجُومِ، وَاصْنَعْ لَوْحَتَكَ الفَنِّيَّةَ الخَاصَّةَ!
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => {
            setActiveTab('canvas');
            sounds.playPop();
          }}
          className={`px-8 py-3.5 rounded-full font-black text-sm sm:text-base flex items-center gap-2 border-2 transition-all active:scale-95 ${
            activeTab === 'canvas'
              ? 'bg-purple-600 text-white border-purple-700 shadow-lg scale-105'
              : 'bg-white text-gray-700 border-gray-200 hover:bg-purple-50 shadow-xs'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span>لَوْحَةُ الرَّسْمِ وَالمُلْصَقَاتِ</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('badges');
            sounds.playPop();
          }}
          className={`px-8 py-3.5 rounded-full font-black text-sm sm:text-base flex items-center gap-2 border-2 transition-all active:scale-95 ${
            activeTab === 'badges'
              ? 'bg-yellow-400 text-yellow-950 border-yellow-500 shadow-lg scale-105'
              : 'bg-white text-gray-700 border-gray-200 hover:bg-yellow-50 shadow-xs'
          }`}
        >
          <Trophy className="w-5 h-5 text-yellow-700" />
          <span>أَوْسِمَةُ الفَوْزِ ({progress.badges.length}/5)</span>
        </button>
      </div>

      {/* Tab 1: Creative Stickers Playground Canvas */}
      {activeTab === 'canvas' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Playground Stage */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border-2 border-purple-200 shadow-sm">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span className="text-xs font-black text-gray-700 whitespace-nowrap">
                  اخْتَرِ الخَلْفِيَّةَ:
                </span>
                {BACKGROUND_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      setCurrentTheme(theme);
                      sounds.playPop();
                    }}
                    className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1 border-2 transition-transform active:scale-95 ${
                      currentTheme.id === theme.id
                        ? 'bg-purple-100 border-purple-400 text-purple-900 font-black'
                        : 'bg-gray-50 border-gray-200 text-gray-600'
                    }`}
                  >
                    <span>{theme.emoji}</span>
                    <span>{theme.title}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleClearCanvas}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-200 text-xs font-bold flex items-center gap-1"
                  title="مسح اللوحة"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">مَسْحٌ</span>
                </button>

                <button
                  onClick={handleSaveArtwork}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl text-xs font-black shadow-sm flex items-center gap-1.5"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>احْفَظْ لَوْحَتِي</span>
                </button>
              </div>
            </div>

            {/* Interactive Canvas Area */}
            <div
              className={`relative h-[420px] sm:h-[480px] rounded-3xl border-4 border-purple-300 shadow-xl overflow-hidden p-6 bg-gradient-to-b ${currentTheme.bg}`}
            >
              {placedStickers.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                  <span className="text-5xl mb-2 animate-bounce">🎨</span>
                  <h3
                    className={`text-xl sm:text-2xl font-black font-fun ${
                      currentTheme.isDark ? 'text-white' : 'text-purple-950'
                    }`}
                  >
                    لَوْحَتُكَ الإِبْدَاعِيَّةُ جَاهِزَةٌ!
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-bold mt-1 ${
                      currentTheme.isDark ? 'text-purple-200' : 'text-purple-800'
                    }`}
                  >
                    انْقُرْ عَلَى المُلْصَقَاتِ مِنَ القَائِمَةِ الجَانِبِيَّةِ لِوَضْعِهَا هُنَا
                  </p>
                </div>
              )}

              {placedStickers.map((st) => (
                <motion.div
                  key={st.id}
                  drag
                  dragMomentum={false}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 1.1 }}
                  onClick={() => sounds.playPop()}
                  className="absolute cursor-grab active:cursor-grabbing text-5xl sm:text-6xl select-none group"
                  style={{
                    left: `${st.x}%`,
                    top: `${st.y}%`,
                    transform: `rotate(${st.rotation}deg)`,
                  }}
                >
                  <span>{st.icon}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveSticker(st.id);
                    }}
                    className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                    title="حذف الملصق"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stickers Selection Drawer */}
          <div className="bg-white p-5 rounded-3xl border-2 border-purple-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-purple-950 flex items-center gap-1.5">
                <span>🎁</span>
                <span>مُلْصَقَاتِي المَفْتُوحَةُ</span>
              </h3>
              <span className="text-xs font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                ⭐ {progress.stars}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 max-h-[480px] overflow-y-auto pr-1">
              {STICKERS_DATA.map((st) => {
                const isUnlocked = progress.unlockedStickers.includes(st.id);

                return (
                  <button
                    key={st.id}
                    onClick={() => handleAddStickerToCanvas(st)}
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all transform active:scale-95 ${
                      isUnlocked
                        ? 'bg-purple-50 hover:bg-purple-100 border-purple-300 shadow-2xs cursor-pointer'
                        : 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <span className="text-3xl mb-1">{st.icon}</span>
                    <span className="text-[11px] font-black text-gray-800 font-fun">
                      {st.title}
                    </span>
                    {!isUnlocked ? (
                      <span className="text-[10px] text-amber-700 font-bold flex items-center gap-0.5 mt-1">
                        <Lock className="w-3 h-3" />
                        {st.requiredStars} ⭐
                      </span>
                    ) : (
                      <span className="text-[10px] text-purple-600 font-bold mt-1">
                        + انْقُرْ لِلْوَضْعِ
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Badges & Medals Hall of Fame */}
      {activeTab === 'badges' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border-3 border-amber-300 shadow-xl space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-2xl font-black text-amber-950 font-fun">
              قَاعَةُ أَوْسِمَةِ الأَبْطَالِ 🏆
            </h3>
            <p className="text-sm font-bold text-gray-600">
              اِجْمَعِ النُّجُومَ فِي الأَلْعَابِ لِفَتْحِ جَمِيعِ الأَوْسِمَةِ الذَّهَبِيَّةِ!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {BADGES_DATA.map((badge) => {
              const isWon = progress.badges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  onClick={() => sounds.speakArabic(`${badge.title}. ${badge.description}`)}
                  className={`p-5 rounded-3xl border-3 flex items-center gap-4 transition-all cursor-pointer ${
                    isWon
                      ? 'bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-400 shadow-md scale-102'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="text-5xl">{badge.icon}</div>
                  <div className="space-y-1">
                    <h4 className="font-black text-lg text-gray-800 font-fun">
                      {badge.title}
                    </h4>
                    <p className="text-xs text-gray-600 font-bold">
                      {badge.description}
                    </p>
                    <div className="pt-1">
                      {isWon ? (
                        <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded-full">
                          ✓ تَمَّ الحُصُولُ عَلَيْهِ
                        </span>
                      ) : (
                        <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-black rounded-full">
                          🔒 يُفْتَحُ عِنْدَ {badge.unlockedAtStars} ⭐
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
