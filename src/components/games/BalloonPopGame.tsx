import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHAPES_DATA } from '../../data/shapesData';
import { ShapeItem } from '../../types';
import { ShapeGraphic } from '../ShapeGraphic';
import { useProgress } from '../../context/ProgressContext';
import { sounds } from '../../utils/soundEffects';
import { RefreshCw, ArrowRight, Volume2, Trophy, Star } from 'lucide-react';

interface FloatingBalloon {
  id: number;
  shape: ShapeItem;
  x: number; // percentage
  y: number; // percentage
  speed: number;
  popped: boolean;
}

export const BalloonPopGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addStars, triggerConfetti } = useProgress();
  const [targetShape, setTargetShape] = useState<ShapeItem>(SHAPES_DATA[0]);
  const [balloons, setBalloons] = useState<FloatingBalloon[]>([]);
  const [score, setScore] = useState(0);
  const [goal, setGoal] = useState(5);
  const [isWon, setIsWon] = useState(false);

  const startNewGame = () => {
    const randomTarget = SHAPES_DATA[Math.floor(Math.random() * SHAPES_DATA.length)];
    setTargetShape(randomTarget);
    setScore(0);
    setIsWon(false);

    // Generate 12 balloons with at least 5 target shapes
    const initialBalloons: FloatingBalloon[] = [];
    for (let i = 0; i < 12; i++) {
      const isTarget = i < 6 || Math.random() > 0.5;
      const shape = isTarget
        ? randomTarget
        : SHAPES_DATA[Math.floor(Math.random() * SHAPES_DATA.length)];

      initialBalloons.push({
        id: i + 1,
        shape,
        x: 10 + (i % 4) * 22 + (Math.random() * 8 - 4),
        y: 15 + Math.floor(i / 4) * 26 + (Math.random() * 8 - 4),
        speed: 2 + Math.random() * 2,
        popped: false,
      });
    }

    setBalloons(initialBalloons);
    sounds.speakArabic(`مُهِمَّتُكَ: فَقِّعْ كُلَّ بَالُونَاتِ ${randomTarget.name}!`);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleBalloonClick = (balloon: FloatingBalloon) => {
    if (balloon.popped || isWon) return;

    if (balloon.shape.id === targetShape.id) {
      sounds.playPop();
      sounds.playCorrect();

      setBalloons((prev) =>
        prev.map((b) => (b.id === balloon.id ? { ...b, popped: true } : b))
      );

      const nextScore = score + 1;
      setScore(nextScore);
      addStars(1, 'صيد صحيح');

      if (nextScore >= goal) {
        setIsWon(true);
        sounds.playFanfare();
        triggerConfetti(0.5, 0.4);
        addStars(5, 'الفوز بصيد الأشكال');
      }
    } else {
      sounds.playWrong();
      sounds.speakArabic(`هَذَا ${balloon.shape.name}، ابْحَثْ عَنْ ${targetShape.name}`);
    }
  };

  const handleHearTarget = () => {
    sounds.playPop();
    sounds.speakArabic(`ابْحَثْ عَنْ: ${targetShape.name}`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-3xl border-2 border-amber-200 shadow-sm">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-sm flex items-center gap-1.5"
        >
          <ArrowRight className="w-4 h-4" />
          <span>عَوْدَةٌ</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleHearTarget}
            className="flex items-center gap-2 px-4 py-2 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl font-black text-sm sm:text-base hover:bg-rose-100 active:scale-95 transition-all"
          >
            <Volume2 className="w-5 h-5 text-rose-600 animate-pulse" />
            <span>المَطْلُوبُ: {targetShape.name}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 bg-amber-100 border border-amber-300 rounded-xl text-amber-900 font-black text-sm">
            🎯 {score} / {goal}
          </div>
          <button
            onClick={startNewGame}
            className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl"
            title="إعادة اللعب"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Balloon Play Canvas */}
      <div className="relative h-[480px] sm:h-[540px] bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50 rounded-3xl border-4 border-sky-300 shadow-lg overflow-hidden p-4">
        {/* Sky clouds decorations */}
        <div className="absolute top-4 left-6 text-4xl opacity-70 animate-float-slow">☁️</div>
        <div className="absolute top-12 right-10 text-5xl opacity-60 animate-float">☁️</div>
        <div className="absolute bottom-6 left-1/3 text-3xl opacity-50">☁️</div>

        {/* Floating Balloons */}
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ scale: 0 }}
            animate={
              b.popped
                ? { scale: 0, opacity: 0 }
                : { scale: 1, opacity: 1, y: [0, -10, 0] }
            }
            transition={{
              y: { repeat: Infinity, duration: 2 + (b.id % 3), ease: 'easeInOut' },
              scale: { duration: 0.2 },
            }}
            onClick={() => handleBalloonClick(b)}
            className="absolute cursor-pointer select-none"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              display: b.popped ? 'none' : 'block',
            }}
          >
            <div className="relative group">
              {/* Balloon Bubble Body */}
              <div
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-[50%] flex flex-col items-center justify-center p-2 shadow-md border-3 transition-transform group-hover:scale-110 active:scale-90 ${
                  b.shape.id === targetShape.id
                    ? 'bg-gradient-to-t from-rose-100 to-white border-rose-300 ring-2 ring-rose-200'
                    : 'bg-gradient-to-t from-blue-50 to-white border-blue-200'
                }`}
              >
                <ShapeGraphic shapeId={b.shape.id} size={50} />
                <span className="text-[11px] font-black text-gray-800 mt-1 font-fun">
                  {b.shape.name}
                </span>

                {/* Balloon string knot */}
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-2 h-2.5 bg-rose-400 rounded-sm" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-gray-400" />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Victory Screen Modal */}
        <AnimatePresence>
          {isWon && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 bg-emerald-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-20"
            >
              <div className="bg-white rounded-3xl border-4 border-emerald-400 p-6 text-center max-w-sm w-full space-y-4 shadow-2xl">
                <div className="text-6xl animate-bounce">🎈🏆</div>
                <h3 className="text-2xl sm:text-3xl font-black text-emerald-900 font-fun">
                  صَيَّادُ الأَشْكَالِ المَاهِرُ!
                </h3>
                <p className="text-sm font-bold text-gray-600">
                  لَقَدْ فَقَّعْتَ كُلَّ بَالُونَاتِ {targetShape.name} بِسُرْعَةٍ وَذَكَاءٍ!
                </p>
                <button
                  onClick={startNewGame}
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
