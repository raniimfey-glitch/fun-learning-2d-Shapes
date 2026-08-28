import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShapeGraphic } from '../ShapeGraphic';
import { useProgress } from '../../context/ProgressContext';
import { sounds } from '../../utils/soundEffects';
import { ArrowRight, Sparkles, CheckCircle, RefreshCw, Trophy, Search } from 'lucide-react';

interface HiddenItem {
  id: string;
  name: string; // Object name
  shapeName: string; // Geometric shape
  shapeId: string;
  emoji: string;
  x: number; // percentage left
  y: number; // percentage top
  width: number;
  height: number;
}

const ROOM_ITEMS: HiddenItem[] = [
  { id: 'clock', name: 'سَاعَةُ الحَائِطِ', shapeName: 'دَائِرَةٌ', shapeId: 'circle', emoji: '⏰', x: 22, y: 15, width: 65, height: 65 },
  { id: 'frame', name: 'إِطَارُ الصُّوَرِ', shapeName: 'مُرَبَّعٌ', shapeId: 'square', emoji: '🖼️', x: 70, y: 18, width: 68, height: 68 },
  { id: 'door', name: 'بَابُ الغُرْفَةِ', shapeName: 'مُسْتَطِيلٌ', shapeId: 'rectangle', emoji: '🚪', x: 8, y: 48, width: 70, height: 110 },
  { id: 'kite', name: 'طَائِرَةٌ وَرَقِيَّةٌ', shapeName: 'مُعَيَّنٌ', shapeId: 'rhombus', emoji: '🪁', x: 45, y: 12, width: 65, height: 65 },
  { id: 'pillow', name: 'وِسَادَةُ السَّرِيرِ', shapeName: 'نَجْمَةٌ', shapeId: 'star', emoji: '⭐', x: 74, y: 62, width: 60, height: 60 },
  { id: 'lamp', name: 'مِظَلَّةُ المِصْبَاحِ', shapeName: 'شِبْهُ مُنْحَرِفٍ', shapeId: 'trapezoid', emoji: '🛋️', x: 38, y: 55, width: 68, height: 68 },
  { id: 'card', name: 'بِطَاقَةُ الحُبِّ', shapeName: 'قَلْبٌ', shapeId: 'heart', emoji: '💌', x: 55, y: 72, width: 55, height: 55 },
];

export const RoomHunterGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addStars, triggerConfetti } = useProgress();
  const [foundItemIds, setFoundItemIds] = useState<string[]>([]);
  const [activeItem, setActiveItem] = useState<HiddenItem | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleItemClick = (item: HiddenItem) => {
    if (foundItemIds.includes(item.id)) {
      sounds.speakArabic(`${item.name}، وَشَكْلُهَا ${item.shapeName}`);
      return;
    }

    sounds.playCorrect();
    sounds.speakArabic(`وَجَدْتَ ${item.name}! شَكْلُهَا ${item.shapeName}`);
    setActiveItem(item);

    const nextFound = [...foundItemIds, item.id];
    setFoundItemIds(nextFound);
    addStars(2, 'اكتشاف شكل في الغرفة');

    if (nextFound.length === ROOM_ITEMS.length) {
      setIsCompleted(true);
      sounds.playFanfare();
      triggerConfetti(0.5, 0.4);
      addStars(10, 'إنهاء البحث عن الأشكال');
    }
  };

  const handleRestart = () => {
    setFoundItemIds([]);
    setActiveItem(null);
    setIsCompleted(false);
    sounds.playPop();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-3xl border-2 border-amber-200 shadow-sm">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-sm flex items-center gap-1.5"
        >
          <ArrowRight className="w-4 h-4" />
          <span>عَوْدَةٌ</span>
        </button>

        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-fun">
            مُحَقِّقُ الأَشْكَالِ فِي المَنْزِلِ 🔍
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-bold">
            ابْحَثْ عَنِ الأَشْكَالِ المُخْتَبِئَةِ دَاخِلَ أَثَاثِ الغُرْفَةِ!
          </p>
        </div>

        <button
          onClick={handleRestart}
          className="p-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl"
          title="إعادة البحث"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Detective Checklist */}
      <div className="bg-white p-4 rounded-3xl border-2 border-amber-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs sm:text-sm font-black text-amber-950 flex items-center gap-1.5">
            <Search className="w-4 h-4 text-amber-600" />
            قَائِمَةُ الأَشْكَالِ المَطْلُوبَةِ ({foundItemIds.length}/{ROOM_ITEMS.length}):
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {ROOM_ITEMS.map((item) => {
            const isFound = foundItemIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`p-2 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all ${
                  isFound
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-gray-50 border-gray-200 text-gray-400'
                }`}
              >
                <span className="text-2xl">{item.emoji}</span>
                <span className="text-[11px] font-black mt-1 font-fun">{item.shapeName}</span>
                <span className="text-[9px] font-bold">{isFound ? '✓ تَمَّ الكَشْفُ' : 'مَفْقُودٌ'}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Illustrated Interactive Room Stage */}
      <div className="relative h-[420px] sm:h-[480px] bg-gradient-to-b from-amber-100 via-yellow-50 to-orange-100 rounded-3xl border-4 border-amber-300 shadow-xl overflow-hidden p-4">
        {/* Wall & Floor Scene Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-100/70 to-amber-200/50" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-amber-200/80 border-t-4 border-amber-300" />

        {/* Room Items Hotspots */}
        {ROOM_ITEMS.map((item) => {
          const isFound = foundItemIds.includes(item.id);

          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleItemClick(item)}
              className={`absolute cursor-pointer select-none rounded-2xl flex flex-col items-center justify-center transition-all p-2 ${
                isFound
                  ? 'bg-emerald-400/30 border-3 border-emerald-500 ring-4 ring-emerald-300 shadow-lg'
                  : 'bg-white/80 border-2 border-amber-300 shadow-md hover:bg-white animate-pulse'
              }`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                width: item.width,
                height: item.height,
              }}
            >
              <span className="text-3xl sm:text-4xl">{item.emoji}</span>
              {isFound && (
                <div className="absolute -top-3 -right-2 bg-emerald-500 text-white rounded-full p-0.5 shadow-xs">
                  <CheckCircle className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Active Found Detail Card */}
        <AnimatePresence>
          {activeItem && !isCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-6 py-3 rounded-2xl border-2 border-amber-400 shadow-lg flex items-center gap-3 z-10"
            >
              <ShapeGraphic shapeId={activeItem.shapeId} size={45} />
              <div>
                <div className="text-xs font-bold text-gray-500">{activeItem.name} هِيَ:</div>
                <div className="text-lg font-black text-amber-950 font-fun">
                  {activeItem.shapeName}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Finished Victory Overlay */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 bg-emerald-900/70 backdrop-blur-xs flex items-center justify-center p-6 z-20"
            >
              <div className="bg-white rounded-3xl border-4 border-emerald-400 p-6 text-center max-w-sm w-full space-y-4 shadow-2xl">
                <div className="text-6xl animate-bounce">🕵️‍♂️🏆</div>
                <h3 className="text-2xl sm:text-3xl font-black text-emerald-900 font-fun">
                  مُحَقِّقُ الأَشْكَالِ البَارِعُ!
                </h3>
                <p className="text-sm font-bold text-gray-600">
                  لَقَدْ عَثَرْتَ عَلَى جَمِيعِ الأَشْكَالِ الهَنْدَسِيَّةِ فِي الغُرْفَةِ!
                </p>
                <button
                  onClick={handleRestart}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-lg rounded-2xl shadow-lg active:scale-95 transition-transform"
                >
                  الْعَبْ مَرَّةً أُخْرَى 👈
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
