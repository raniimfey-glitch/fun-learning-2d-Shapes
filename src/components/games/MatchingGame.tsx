import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHAPES_DATA } from '../../data/shapesData';
import { ShapeItem } from '../../types';
import { ShapeGraphic } from '../ShapeGraphic';
import { useProgress } from '../../context/ProgressContext';
import { sounds } from '../../utils/soundEffects';
import { RefreshCw, CheckCircle2, Sparkles, Volume2, ArrowRight } from 'lucide-react';

export const MatchingGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addStars, triggerConfetti } = useProgress();
  const [round, setRound] = useState(1);
  const [currentShapes, setCurrentShapes] = useState<ShapeItem[]>([]);
  const [selectedShape, setSelectedShape] = useState<ShapeItem | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  // Setup a round with 4 random shapes
  const startNewRound = () => {
    const shuffled = [...SHAPES_DATA].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);
    setCurrentShapes(selected);
    setMatchedIds([]);
    setSelectedShape(null);
    setIsCompleted(false);
    sounds.speakArabic('صِلْ كُلَّ شَكْلٍ مَلَوَّنٍ بِظِلِّهِ الصَّحِيحِ!');
  };

  useEffect(() => {
    startNewRound();
  }, [round]);

  const handleSelectShape = (shape: ShapeItem) => {
    if (matchedIds.includes(shape.id)) return;
    sounds.playPop();
    sounds.speakArabic(shape.name);
    setSelectedShape(shape);
  };

  const handleTargetClick = (targetShape: ShapeItem) => {
    if (!selectedShape) {
      sounds.speakArabic(`هَذَا ظِلُّ ${targetShape.name}`);
      return;
    }

    if (selectedShape.id === targetShape.id) {
      // Correct Match!
      sounds.playCorrect();
      const nextMatched = [...matchedIds, targetShape.id];
      setMatchedIds(nextMatched);
      setSelectedShape(null);
      addStars(2, 'تطابق صحيح');

      if (nextMatched.length === currentShapes.length) {
        setIsCompleted(true);
        sounds.playFanfare();
        triggerConfetti(0.5, 0.4);
        addStars(5, 'إنهاء جولة التطابق');
      }
    } else {
      // Wrong Match
      sounds.playWrong();
      sounds.speakArabic(`حَاوِلْ مَرَّةً أُخْرَى، هَذَا لَيْسَ ${selectedShape.name}`);
      setSelectedShape(null);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Game Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-3xl border-2 border-amber-200 shadow-sm">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-sm flex items-center gap-1.5"
        >
          <ArrowRight className="w-4 h-4" />
          <span>عَوْدَةٌ لِلْأَلْعَابِ</span>
        </button>

        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-fun">
            لُعْبَةُ التَّطَابُقِ وَالظِّلَالِ 🎯
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-bold">
            اخْتَرْ الشَّكْلَ المُلَوَّنَ ثُمَّ اضْغَطْ عَلَى ظِلِّهِ المُنَاسِبِ
          </p>
        </div>

        <button
          onClick={startNewRound}
          className="p-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl transition-transform active:scale-90"
          title="جولة جديدة"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Target Shadows Area */}
      <div className="bg-gradient-to-b from-amber-50 to-orange-50 p-6 rounded-3xl border-3 border-dashed border-amber-300 shadow-inner">
        <h3 className="text-center text-sm font-extrabold text-amber-900 mb-4 flex items-center justify-center gap-2">
          <span>⬛</span>
          <span>مَوَاضِعُ الظِّلَالِ الهَنْدَسِيَّةِ</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {currentShapes.map((shape) => {
            const isMatched = matchedIds.includes(shape.id);
            return (
              <motion.div
                key={`shadow-${shape.id}`}
                whileHover={!isMatched ? { scale: 1.05 } : {}}
                whileTap={!isMatched ? { scale: 0.95 } : {}}
                onClick={() => handleTargetClick(shape)}
                className={`h-36 sm:h-44 rounded-3xl flex flex-col items-center justify-center p-3 cursor-pointer transition-all border-3 relative ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-400 shadow-sm'
                    : selectedShape
                    ? 'bg-white border-amber-400 shadow-md animate-pulse'
                    : 'bg-white/80 border-gray-300 shadow-2xs hover:border-amber-400'
                }`}
              >
                {isMatched ? (
                  <>
                    <ShapeGraphic shapeId={shape.id} size={85} />
                    <span className="text-xs font-black text-emerald-700 mt-2 font-fun">
                      {shape.name} ✓
                    </span>
                  </>
                ) : (
                  <div className="opacity-20 grayscale flex flex-col items-center">
                    <ShapeGraphic shapeId={shape.id} size={85} withFace={false} />
                    <span className="text-xs font-bold text-gray-400 mt-2">ظِلُّ الشَّكْلِ</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Available Shapes Selection Pool */}
      <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-sm">
        <h3 className="text-center text-sm font-extrabold text-gray-700 mb-4">
          👇 اخْتَرِ الشَّكْلَ المُلَوَّنَ:
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {currentShapes.map((shape) => {
            const isMatched = matchedIds.includes(shape.id);
            const isSelected = selectedShape?.id === shape.id;

            return (
              <motion.button
                key={`source-${shape.id}`}
                disabled={isMatched}
                whileHover={!isMatched ? { scale: 1.06, y: -4 } : {}}
                whileTap={!isMatched ? { scale: 0.94 } : {}}
                onClick={() => handleSelectShape(shape)}
                className={`p-4 rounded-3xl flex flex-col items-center justify-center transition-all border-3 ${
                  isMatched
                    ? 'opacity-30 bg-gray-100 border-gray-200 cursor-default'
                    : isSelected
                    ? 'bg-amber-100 border-amber-500 shadow-lg scale-105 ring-4 ring-amber-300'
                    : 'bg-white hover:bg-amber-50 border-gray-200 shadow-sm'
                }`}
              >
                <ShapeGraphic shapeId={shape.id} size={80} isDancing={isSelected} interactive />
                <span className="text-lg font-black text-gray-800 mt-2 font-fun">
                  {shape.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Round Completed Banner */}
      <AnimatePresence>
        {isCompleted && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-6 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl text-white text-center shadow-xl space-y-3"
          >
            <div className="text-5xl animate-bounce">🎉</div>
            <h3 className="text-2xl sm:text-3xl font-black font-fun">
              مُمْتَازٌ جِدًّا! لَقَدْ طَابَقْتَ جَمِيعَ الأَشْكَالِ بِنَجَاحٍ!
            </h3>
            <p className="font-bold text-emerald-100">
              حَصَلْتَ عَلَى ٥ نُجُومٍ إِضَافِيَّةٍ ⭐
            </p>
            <button
              onClick={() => {
                sounds.playPop();
                setRound((r) => r + 1);
              }}
              className="px-6 py-3 bg-white text-emerald-900 hover:bg-emerald-50 font-black text-lg rounded-2xl shadow-lg transform active:scale-95 transition-transform"
            >
              جَوْلَةٌ جَدِيدَةٌ تَالِيَةٌ 👈
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
