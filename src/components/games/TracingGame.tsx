import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHAPES_DATA } from '../../data/shapesData';
import { ShapeItem } from '../../types';
import { ShapeGraphic } from '../ShapeGraphic';
import { useProgress } from '../../context/ProgressContext';
import { sounds } from '../../utils/soundEffects';
import { ArrowRight, Sparkles, RefreshCw, Volume2, CheckCircle2, Star, Palette } from 'lucide-react';

const COLORS = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];

export const TracingGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addStars, triggerConfetti } = useProgress();
  const [activeShape, setActiveShape] = useState<ShapeItem>(SHAPES_DATA[0]);
  const [visitedPoints, setVisitedPoints] = useState<number[]>([]);
  const [brushColor, setBrushColor] = useState(COLORS[0]);
  const [isCompleted, setIsCompleted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const startTracingShape = (shape: ShapeItem) => {
    sounds.playPop();
    setActiveShape(shape);
    setVisitedPoints([0]); // Start at first point
    setIsCompleted(false);
    sounds.speakArabic(`تَتَبَّعْ نِقَاطَ ${shape.name} لِتَرْسُمَهُ!`);
  };

  const handlePointTouch = (index: number) => {
    if (isCompleted) return;

    const lastVisited = visitedPoints[visitedPoints.length - 1];
    // Next consecutive point or closing the loop
    if (index === (lastVisited + 1) % activeShape.tracePoints.length || index === lastVisited + 1) {
      sounds.playStarDing();
      const nextVisited = [...visitedPoints, index];
      setVisitedPoints(nextVisited);

      if (nextVisited.length >= activeShape.tracePoints.length) {
        setIsCompleted(true);
        sounds.playFanfare();
        triggerConfetti(0.5, 0.4);
        addStars(5, 'رسم وتتبع شكل هندسي');
      }
    }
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
            تَتَبَّعْ وَارْسُمْ الشَّكْلَ ✍️
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-bold">
            مَرِّرْ إِصْبَعَكَ بَيْنَ النِّقَاطِ المُرَقَّمَةِ لِرَسْمِ {activeShape.name}
          </p>
        </div>

        <button
          onClick={() => {
            setVisitedPoints([0]);
            setIsCompleted(false);
            sounds.playPop();
          }}
          className="p-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl"
          title="إعادة الرسم"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Shapes Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {SHAPES_DATA.map((s) => (
          <button
            key={s.id}
            onClick={() => startTracingShape(s)}
            className={`px-4 py-2 rounded-2xl font-extrabold text-sm whitespace-nowrap transition-all flex items-center gap-2 border-2 ${
              activeShape.id === s.id
                ? 'bg-amber-500 text-white border-amber-600 shadow-md scale-105'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-amber-50'
            }`}
          >
            <span>{s.name}</span>
          </button>
        ))}
      </div>

      {/* Interactive Tracing Stage */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          ref={containerRef}
          className="md:col-span-2 relative h-[380px] sm:h-[420px] bg-white rounded-3xl border-4 border-amber-300 shadow-xl overflow-hidden flex items-center justify-center p-6"
        >
          {/* Background grid dots */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* SVG Tracing Board */}
          <svg className="w-full h-full max-w-[340px] max-h-[340px] overflow-visible">
            {/* Guide Dotted Path */}
            <polyline
              points={activeShape.tracePoints.map((p) => `${p.x * 3.4},${p.y * 3.4}`).join(' ')}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="10"
              strokeDasharray="6 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Drawn Lines so far */}
            {visitedPoints.length > 1 && (
              <polyline
                points={visitedPoints
                  .map((idx) => {
                    const p = activeShape.tracePoints[idx];
                    return `${p.x * 3.4},${p.y * 3.4}`;
                  })
                  .join(' ')}
                fill="none"
                stroke={brushColor}
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all"
              />
            )}

            {/* Checkpoint Nodes */}
            {activeShape.tracePoints.map((p, idx) => {
              const isPassed = visitedPoints.includes(idx);
              const isNext = idx === (visitedPoints[visitedPoints.length - 1] + 1) % activeShape.tracePoints.length;

              return (
                <g
                  key={idx}
                  onClick={() => handlePointTouch(idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={p.x * 3.4}
                    cy={p.y * 3.4}
                    r={isNext ? '18' : '14'}
                    fill={isPassed ? brushColor : isNext ? '#F59E0B' : '#CBD5E1'}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    className={`transition-all ${isNext ? 'animate-pulse' : ''}`}
                  />
                  <text
                    x={p.x * 3.4}
                    y={p.y * 3.4 + 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="Tajawal, sans-serif"
                    className="select-none pointer-events-none"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Victory Animated Shape Overlay */}
          <AnimatePresence>
            {isCompleted && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-3 z-20"
              >
                <ShapeGraphic shapeId={activeShape.id} size={130} isDancing />
                <h3 className="text-2xl sm:text-3xl font-black text-amber-950 font-fun">
                  رَسَّامٌ مُبْدِعٌ! رَسَمْتَ {activeShape.name} بَرَاعَةً!
                </h3>
                <p className="text-xs sm:text-sm font-bold text-gray-600">
                  حَصَلْتَ عَلَى ٥ نُجُومٍ إِضَافِيَّةٍ ⭐
                </p>
                <button
                  onClick={() => {
                    const nextIdx = (SHAPES_DATA.findIndex((s) => s.id === activeShape.id) + 1) % SHAPES_DATA.length;
                    startTracingShape(SHAPES_DATA[nextIdx]);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black rounded-2xl shadow-lg active:scale-95 transition-transform"
                >
                  ارْسُمْ الشَّكْلَ التَّالِي 👈
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Color Palette & Instructions */}
        <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-black text-gray-800 flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-600" />
              <span>اخْتَرْ لَوْنَ القَلَمِ:</span>
            </h3>

            <div className="flex flex-wrap items-center gap-3">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setBrushColor(c);
                    sounds.playPop();
                  }}
                  className={`w-10 h-10 rounded-2xl transition-transform active:scale-90 shadow-sm ${
                    brushColor === c ? 'ring-4 ring-offset-2 ring-amber-400 scale-110' : ''
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
              <span className="text-xs font-black text-amber-900 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-500" />
                تَعْلِيمَاتُ الرَّسْمِ:
              </span>
              <p className="text-xs font-bold text-gray-600 leading-relaxed">
                انْقُرْ عَلَى النُّقْطَةِ (١) ثُمَّ النُّقْطَةِ (٢) وَهَكَذَا بِالتَّرْتِيبِ حَتَّى يَكْتَمِلَ الشَّكْلُ وَيَفْرَحَ!
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center p-3 bg-gray-50 rounded-2xl border border-gray-200">
            <ShapeGraphic shapeId={activeShape.id} size={70} />
          </div>
        </div>
      </div>
    </div>
  );
};
