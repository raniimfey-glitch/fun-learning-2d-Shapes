import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHAPES_DATA } from '../data/shapesData';
import { ShapeItem } from '../types';
import { ShapeGraphic } from './ShapeGraphic';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/soundEffects';
import {
  Volume2,
  VolumeX,
  Star,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Music,
  Lightbulb,
  CornerDownRight,
  X
} from 'lucide-react';

export const LearnSection: React.FC = () => {
  const { progress, markShapeCompleted } = useProgress();
  const [selectedShape, setSelectedShape] = useState<ShapeItem | null>(null);
  const [isDancing, setIsDancing] = useState(false);

  const handleOpenShape = (shape: ShapeItem) => {
    sounds.playPop();
    setSelectedShape(shape);
    sounds.speakArabic(`${shape.name}. ${shape.sidesDesc}. ${shape.verticesDesc}.`);
  };

  const handleSpeak = (text: string) => {
    sounds.playPop();
    sounds.speakArabic(text);
  };

  const handleSingSong = (shape: ShapeItem) => {
    setIsDancing(true);
    sounds.playPop();
    sounds.speakArabic(shape.rhyme, () => {
      setIsDancing(false);
    });
  };

  const handleComplete = (shapeId: string) => {
    markShapeCompleted(shapeId);
  };

  const navigateShape = (direction: 'next' | 'prev') => {
    if (!selectedShape) return;
    const currentIndex = SHAPES_DATA.findIndex((s) => s.id === selectedShape.id);
    let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex >= SHAPES_DATA.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = SHAPES_DATA.length - 1;
    const nextShape = SHAPES_DATA[nextIndex];
    setSelectedShape(nextShape);
    sounds.playPop();
    sounds.speakArabic(nextShape.name);
  };

  return (
    <div className="py-4 px-3 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1 rounded-full bg-rose-100 text-rose-800 text-sm font-extrabold border border-rose-300">
          🌟 اِسْتَكْشِفْ وَتَعَلَّمْ
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-800 font-fun">
          عَالَمُ الأَشْكَالِ الهَنْدَسِيَّةِ المُسْتَوِيَةِ
        </h1>
        <p className="text-gray-600 font-bold text-sm sm:text-base">
          اِضْغَطْ عَلَى أَيِّ شَكْلٍ لِتَسْتَمِعَ إِلَى نُطْقِهِ الصَّحِيحِ، خَصَائِصِهِ، وَأَمْثِلَتِهِ فِي حَيَاتِنَا اليَوْمِيَّةِ!
        </p>
      </div>

      {/* Shapes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {SHAPES_DATA.map((shape) => {
          const isCompleted = progress.completedShapes.includes(shape.id);
          // Determine accent colors for the Sleek Interface card
          const borderAccentClass =
            shape.id === 'circle' ? 'border-b-red-500' :
            shape.id === 'square' ? 'border-b-blue-500' :
            shape.id === 'triangle' ? 'border-b-green-500' :
            shape.id === 'rectangle' ? 'border-b-amber-500' :
            shape.id === 'oval' ? 'border-b-purple-500' :
            shape.id === 'diamond' ? 'border-b-cyan-500' :
            shape.id === 'pentagon' ? 'border-b-indigo-500' :
            shape.id === 'hexagon' ? 'border-b-emerald-500' :
            shape.id === 'star' ? 'border-b-yellow-500' :
            shape.id === 'heart' ? 'border-b-pink-500' :
            shape.id === 'crescent' ? 'border-b-teal-500' : 'border-b-rose-500';

          const circleBgClass =
            shape.id === 'circle' ? 'bg-red-100' :
            shape.id === 'square' ? 'bg-blue-100' :
            shape.id === 'triangle' ? 'bg-green-100' :
            shape.id === 'rectangle' ? 'bg-amber-100' :
            shape.id === 'oval' ? 'bg-purple-100' :
            shape.id === 'diamond' ? 'bg-cyan-100' :
            shape.id === 'pentagon' ? 'bg-indigo-100' :
            shape.id === 'hexagon' ? 'bg-emerald-100' :
            shape.id === 'star' ? 'bg-yellow-100' :
            shape.id === 'heart' ? 'bg-pink-100' :
            shape.id === 'crescent' ? 'bg-teal-100' : 'bg-rose-100';

          const btnBgClass =
            shape.id === 'circle' ? 'bg-red-500 hover:bg-red-600' :
            shape.id === 'square' ? 'bg-blue-500 hover:bg-blue-600' :
            shape.id === 'triangle' ? 'bg-green-500 hover:bg-green-600' :
            shape.id === 'rectangle' ? 'bg-amber-500 hover:bg-amber-600' :
            shape.id === 'oval' ? 'bg-purple-500 hover:bg-purple-600' :
            shape.id === 'diamond' ? 'bg-cyan-500 hover:bg-cyan-600' :
            shape.id === 'pentagon' ? 'bg-indigo-500 hover:bg-indigo-600' :
            shape.id === 'hexagon' ? 'bg-emerald-500 hover:bg-emerald-600' :
            shape.id === 'star' ? 'bg-yellow-500 hover:bg-yellow-600 text-yellow-950' :
            shape.id === 'heart' ? 'bg-pink-500 hover:bg-pink-600' :
            shape.id === 'crescent' ? 'bg-teal-500 hover:bg-teal-600' : 'bg-rose-500 hover:bg-rose-600';

          return (
            <motion.div
              key={shape.id}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOpenShape(shape)}
              className={`cursor-pointer bg-white rounded-[32px] sm:rounded-[36px] p-6 border-b-8 ${borderAccentClass} shadow-xl flex flex-col items-center justify-between text-center transition-all relative overflow-hidden`}
            >
              {/* Completed Checkmark Tag */}
              {isCompleted && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white p-1.5 rounded-full shadow-md z-10">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}

              {/* Speaker hint */}
              <div className="absolute top-4 left-4 text-gray-400 bg-gray-50 p-2 rounded-full z-10 shadow-xs">
                <Volume2 className="w-4 h-4 text-orange-500" />
              </div>

              {/* Sleek circle shape container */}
              <div className={`w-28 h-28 sm:w-32 sm:h-32 ${circleBgClass} rounded-full flex items-center justify-center my-3 shadow-inner`}>
                <ShapeGraphic shapeId={shape.id} size={85} interactive />
              </div>

              {/* Name with full diacritics */}
              <h3 className="text-2xl sm:text-3xl font-black font-fun text-gray-800 mb-1">
                {shape.name}
              </h3>

              {/* English & Short Info */}
              <span className="text-xs font-black text-gray-400 mb-3 tracking-wider">
                {shape.englishName}
              </span>

              {/* Quick stats pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4 w-full">
                <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-black text-gray-700">
                  {shape.sidesCount === 0 ? '٠ أَضْلَاع' : `${shape.sidesCount} أَضْلَاع`}
                </span>
                <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-black text-gray-700">
                  {shape.verticesCount === 0 ? '٠ رُؤُوس' : `${shape.verticesCount} رُؤُوس`}
                </span>
              </div>

              {/* Full-width Sleek action button */}
              <button className={`w-full py-3 ${btnBgClass} text-white rounded-2xl font-black text-base shadow-md active:scale-95 transition-transform flex items-center justify-center gap-1.5`}>
                <span>اِسْتَكْشِفِ الشَّكْلَ</span>
                <span>✨</span>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Shape Detail Modal */}
      <AnimatePresence>
        {selectedShape && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl border-4 border-amber-300 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
            >
              {/* Modal Top Bar */}
              <div className={`p-4 sm:p-6 bg-gradient-to-r ${selectedShape.color.gradient} text-white flex items-center justify-between relative`}>
                <button
                  onClick={() => navigateShape('prev')}
                  className="p-2 rounded-2xl bg-white/20 hover:bg-white/30 text-white transition-colors"
                  title="الشكل السابق"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="text-center">
                  <span className="text-xs uppercase tracking-wider font-extrabold opacity-90">
                    {selectedShape.englishName}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold font-fun">
                    {selectedShape.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigateShape('next')}
                    className="p-2 rounded-2xl bg-white/20 hover:bg-white/30 text-white transition-colors"
                    title="الشكل التالي"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setSelectedShape(null);
                    }}
                    className="p-2 rounded-2xl bg-black/20 hover:bg-black/30 text-white transition-colors mr-2"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-[#FFFDF7]">
                {/* Main Avatar & Interactive Voice Area */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 bg-white p-5 rounded-3xl border-2 border-amber-200 shadow-sm">
                  <div
                    onClick={() => {
                      sounds.playPop();
                      sounds.speakArabic(selectedShape.name);
                    }}
                    className="cursor-pointer group flex flex-col items-center"
                  >
                    <ShapeGraphic
                      shapeId={selectedShape.id}
                      size={130}
                      isDancing={isDancing}
                      interactive
                    />
                    <span className="text-xs font-bold text-gray-400 mt-2 flex items-center gap-1 group-hover:text-rose-500">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      اِلْمِسْنِي لِأَبْتَسِمَ!
                    </span>
                  </div>

                  <div className="space-y-3 text-center sm:text-right flex-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <button
                        onClick={() => handleSpeak(selectedShape.name)}
                        className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white font-extrabold rounded-2xl text-sm shadow-sm flex items-center gap-1.5 transform active:scale-95"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>اِنْطِقِ الاِسْمَ</span>
                      </button>

                      <button
                        onClick={() => handleSingSong(selectedShape)}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-extrabold rounded-2xl text-sm shadow-sm flex items-center gap-1.5 transform active:scale-95"
                      >
                        <Music className="w-4 h-4" />
                        <span>أُنْشُودَةُ الشَّكْلِ</span>
                      </button>
                    </div>

                    <p className="text-gray-700 font-bold text-base sm:text-lg leading-relaxed bg-amber-50/60 p-3 rounded-2xl border border-amber-200">
                      {selectedShape.description}
                    </p>
                  </div>
                </div>

                {/* Properties Cards: Sides & Vertices */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center font-black text-xl font-fun">
                      {selectedShape.sidesCount}
                    </div>
                    <div>
                      <div className="text-xs font-black text-blue-800">عَدَدُ الأَضْلَاعِ</div>
                      <div className="text-sm font-bold text-gray-800">{selectedShape.sidesDesc}</div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-black text-xl font-fun">
                      {selectedShape.verticesCount}
                    </div>
                    <div>
                      <div className="text-xs font-black text-emerald-800">عَدَدُ الرُّؤُوسِ (الزَّوَايَا)</div>
                      <div className="text-sm font-bold text-gray-800">{selectedShape.verticesDesc}</div>
                    </div>
                  </div>
                </div>

                {/* Catchy Rhyme Box */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-purple-800 flex items-center gap-1.5">
                      <Music className="w-4 h-4 text-purple-600" />
                      أُنْشُودَةُ {selectedShape.name} (لِلْحِفْظِ المُمْتِعِ)
                    </span>
                    <button
                      onClick={() => handleSpeak(selectedShape.rhyme)}
                      className="text-purple-600 hover:text-purple-800 p-1"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-purple-950 font-extrabold text-base sm:text-lg text-center py-2 bg-white/70 rounded-xl border border-purple-100 leading-relaxed font-fun">
                    "{selectedShape.rhyme}"
                  </p>
                </div>

                {/* Real-Life Examples Grid */}
                <div className="space-y-3">
                  <h4 className="text-base font-black text-gray-800 flex items-center gap-1.5">
                    <span>🌍</span>
                    <span>أَيْنَ نَجِدُ {selectedShape.name} فِي حَيَاتِنَا؟</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {selectedShape.examples.map((ex, i) => (
                      <div
                        key={i}
                        onClick={() => handleSpeak(ex.title)}
                        className="bg-white border-2 border-gray-200 hover:border-amber-400 rounded-2xl p-3 text-center cursor-pointer transition-all hover:scale-105"
                      >
                        <div className="text-3xl mb-1">{ex.emoji}</div>
                        <div className="text-xs font-black text-gray-800">{ex.title}</div>
                        <div className="text-[11px] text-gray-500 font-bold mt-0.5">{ex.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Completion Button */}
              <div className="p-4 bg-white border-t-2 border-gray-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-xs font-bold text-amber-700">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>اِضْغَطْ عَلَى الزِّرِّ لِتَكْسِبَ ٥ نُجُومٍ!</span>
                </div>

                <button
                  onClick={() => handleComplete(selectedShape.id)}
                  disabled={progress.completedShapes.includes(selectedShape.id)}
                  className={`px-5 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all ${
                    progress.completedShapes.includes(selectedShape.id)
                      ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300 cursor-default'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md hover:from-emerald-600 hover:to-teal-700 active:scale-95'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>
                    {progress.completedShapes.includes(selectedShape.id)
                      ? 'أَتْقَنْتَ هَذَا الشَّكْلَ ✓'
                      : 'أَتْقَنْتُ هَذَا الشَّكْلَ (+٥ ⭐)'}
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
