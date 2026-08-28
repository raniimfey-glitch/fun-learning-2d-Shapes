import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShapeGraphic } from '../ShapeGraphic';
import { useProgress } from '../../context/ProgressContext';
import { sounds } from '../../utils/soundEffects';
import { ArrowRight, Sparkles, CheckCircle, RefreshCw, Trophy } from 'lucide-react';

interface TangramPart {
  id: string;
  shapeId: string;
  name: string;
  label: string;
}

interface TangramModel {
  id: string;
  title: string;
  emoji: string;
  description: string;
  parts: TangramPart[];
}

const MODELS: TangramModel[] = [
  {
    id: 'house',
    title: 'المَنْزِلُ السَّعِيدُ',
    emoji: '🏠',
    description: 'ابْنِ مَنْزِلاً جَمِيلاً بِاسْتِخْدَامِ المُثَلَّثِ وَالمُرَبَّعِ وَالمُسْتَطِيلِ!',
    parts: [
      { id: 'roof', shapeId: 'triangle', name: 'مُثَلَّثٌ', label: 'سَقْفُ المَنْزِلِ' },
      { id: 'walls', shapeId: 'square', name: 'مُرَبَّعٌ', label: 'جُدْرَانُ المَنْزِلِ' },
      { id: 'door', shapeId: 'rectangle', name: 'مُسْتَطِيلٌ', label: 'بَابُ المَنْزِلِ' },
      { id: 'sun', shapeId: 'circle', name: 'دَائِرَةٌ', label: 'شَمْسُ الصَّبَاحِ' },
    ],
  },
  {
    id: 'rocket',
    title: 'صَارُوخُ الفَضَاءِ',
    emoji: '🚀',
    description: 'رَكِّبْ صَارُوخًا خَارِقًا يَنْطَلِقُ إِلَى كَوْكَبِ المِرِّيخِ!',
    parts: [
      { id: 'tip', shapeId: 'triangle', name: 'مُثَلَّثٌ', label: 'مُقَدِّمَةُ الصَّارُوخِ' },
      { id: 'body', shapeId: 'rectangle', name: 'مُسْتَطِيلٌ', label: 'هَيْكَلُ الصَّارُوخِ' },
      { id: 'window', shapeId: 'circle', name: 'دَائِرَةٌ', label: 'نَافِذَةُ الرَّائِدِ' },
      { id: 'fin1', shapeId: 'trapezoid', name: 'شِبْهُ مُنْحَرِفٍ', label: 'أَجْنِحَةُ الدَّفْعِ' },
      { id: 'star_fuel', shapeId: 'star', name: 'نَجْمَةٌ', label: 'شُعْلَةُ الاِنْطِلَاقِ' },
    ],
  },
  {
    id: 'boat',
    title: 'قَارِبُ الصَّيْدِ',
    emoji: '⛵',
    description: 'اصْنَعْ زَوْرَقًا يَمْخُرُ أَمْوَاجَ البَحْرِ الهَادِئَةِ!',
    parts: [
      { id: 'sail1', shapeId: 'triangle', name: 'مُثَلَّثٌ', label: 'شِرَاعُ القَارِبِ' },
      { id: 'mast', shapeId: 'rectangle', name: 'مُسْتَطِيلٌ', label: 'سَارِيَةُ الشِّرَاعِ' },
      { id: 'hull', shapeId: 'trapezoid', name: 'شِبْهُ مُنْحَرِفٍ', label: 'قَاعِدَةُ القَارِبِ' },
      { id: 'moon', shapeId: 'crescent', name: 'هِلَالٌ', label: 'هِلَالُ اللَّيْلِ' },
    ],
  },
  {
    id: 'car',
    title: 'السَّيَّارَةُ السَّرِيعَةُ',
    emoji: '🚗',
    description: 'رَكِّبْ سَيَّارَةَ السِّبَاقِ بِالعَجَلَاتِ الدَّائِرِيَّةِ!',
    parts: [
      { id: 'cabin', shapeId: 'trapezoid', name: 'شِبْهُ مُنْحَرِفٍ', label: 'سَقْفُ السَّيَّارَةِ' },
      { id: 'chassis', shapeId: 'rectangle', name: 'مُسْتَطِيلٌ', label: 'هَيْكَلُ السَّيَّارَةِ' },
      { id: 'wheel1', shapeId: 'circle', name: 'دَائِرَةٌ', label: 'العَجَلَةُ الأُولَى' },
      { id: 'wheel2', shapeId: 'circle', name: 'دَائِرَةٌ', label: 'العَجَلَةُ الثَّانِيَةُ' },
    ],
  },
];

export const TangramGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addStars, triggerConfetti } = useProgress();
  const [activeModel, setActiveModel] = useState<TangramModel>(MODELS[0]);
  const [placedPartIds, setPlacedPartIds] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelectModel = (model: TangramModel) => {
    sounds.playPop();
    setActiveModel(model);
    setPlacedPartIds([]);
    setIsFinished(false);
    sounds.speakArabic(`تَعَالَ نَبْنِي: ${model.title}`);
  };

  const handlePlacePart = (part: TangramPart) => {
    if (placedPartIds.includes(part.id) || isFinished) return;

    sounds.playCorrect();
    sounds.speakArabic(`رَائِعٌ! وَضَعْتَ ${part.name}`);
    const nextPlaced = [...placedPartIds, part.id];
    setPlacedPartIds(nextPlaced);
    addStars(1, 'تركيب جزء هندسي');

    if (nextPlaced.length === activeModel.parts.length) {
      setIsFinished(true);
      sounds.playFanfare();
      triggerConfetti(0.5, 0.4);
      addStars(5, 'إكمال البناء الهندسي');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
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
            لُغْزُ التَّرْكِيبِ وَالبِنَاءِ (التَّانْجِرَام) 🏗️
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-bold">
            اخْتَرِ الشَّكْلَ الهَنْدَسِيَّ المُنَاسِبَ لِتَكْتَمِلَ اللَّوْحَةُ
          </p>
        </div>

        <button
          onClick={() => {
            setPlacedPartIds([]);
            setIsFinished(false);
            sounds.playPop();
          }}
          className="p-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-2xl"
          title="إعادة بناء الشكل"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Models Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {MODELS.map((model) => (
          <button
            key={model.id}
            onClick={() => handleSelectModel(model)}
            className={`p-3 rounded-2xl border-2 flex items-center justify-center gap-2 font-bold text-sm transition-all transform active:scale-95 ${
              activeModel.id === model.id
                ? 'bg-amber-500 text-white border-amber-600 shadow-md scale-105'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-amber-50'
            }`}
          >
            <span className="text-2xl">{model.emoji}</span>
            <span>{model.title}</span>
          </button>
        ))}
      </div>

      {/* Assembly Canvas & Parts Picker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Assembly Preview Stage */}
        <div className="bg-gradient-to-b from-indigo-50 via-sky-50 to-white p-6 rounded-3xl border-3 border-indigo-200 shadow-inner flex flex-col items-center justify-center min-h-[320px] relative">
          <div className="text-center mb-4">
            <span className="text-3xl">{activeModel.emoji}</span>
            <h3 className="text-lg font-black text-indigo-950 font-fun">
              {activeModel.title}
            </h3>
            <span className="text-xs font-bold text-indigo-700">
              تَمَّ تَرْكِيبُ {placedPartIds.length} مِنْ {activeModel.parts.length} قِطَعٍ
            </span>
          </div>

          {/* Construction Blueprint Visual Display */}
          <div className="flex flex-wrap items-center justify-center gap-4 p-4 bg-white/80 backdrop-blur-xs rounded-3xl border-2 border-indigo-100 shadow-sm w-full max-w-xs">
            {activeModel.parts.map((part) => {
              const isPlaced = placedPartIds.includes(part.id);
              return (
                <div
                  key={part.id}
                  className={`flex flex-col items-center p-2 rounded-2xl transition-all ${
                    isPlaced
                      ? 'bg-emerald-50 border-2 border-emerald-300'
                      : 'border-2 border-dashed border-gray-300 bg-gray-50 opacity-60'
                  }`}
                >
                  <ShapeGraphic shapeId={part.shapeId} size={55} withFace={isPlaced} />
                  <span className="text-[11px] font-black text-gray-700 mt-1 font-fun">
                    {part.label}
                  </span>
                </div>
              );
            })}
          </div>

          {isFinished && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 bg-emerald-500/90 backdrop-blur-xs rounded-3xl flex flex-col items-center justify-center text-white p-6 text-center space-y-3 z-10"
            >
              <div className="text-5xl animate-bounce">🎉 {activeModel.emoji}</div>
              <h4 className="text-2xl font-black font-fun">
                مُهَنْدِسٌ مِعْمَارِيٌّ عَبْقَرِيٌّ!
              </h4>
              <p className="text-sm font-bold text-emerald-100">
                لَقَدْ أَكْمَلْتَ بِنَاءَ {activeModel.title} بِالأَشْكَالِ الهَنْدَسِيَّةِ!
              </p>
            </motion.div>
          )}
        </div>

        {/* Parts Picker Box */}
        <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-sm space-y-4">
          <h3 className="text-base font-black text-gray-800 flex items-center gap-2">
            <span>🧩</span>
            <span>انْقُرْ عَلَى الأَشْكَالِ لِتَرْكِيبِهَا فِي مَكَانِهَا:</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {activeModel.parts.map((part) => {
              const isPlaced = placedPartIds.includes(part.id);
              return (
                <motion.button
                  key={part.id}
                  disabled={isPlaced}
                  whileHover={!isPlaced ? { scale: 1.05 } : {}}
                  whileTap={!isPlaced ? { scale: 0.95 } : {}}
                  onClick={() => handlePlacePart(part)}
                  className={`p-3.5 rounded-2xl flex flex-col items-center justify-center transition-all border-2 ${
                    isPlaced
                      ? 'bg-emerald-50 border-emerald-300 opacity-40 cursor-default'
                      : 'bg-amber-50 hover:bg-amber-100 border-amber-300 shadow-xs cursor-pointer'
                  }`}
                >
                  <ShapeGraphic shapeId={part.shapeId} size={65} interactive={!isPlaced} />
                  <span className="text-xs font-black text-gray-800 mt-2 font-fun">
                    {part.name}
                  </span>
                  <span className="text-[10px] text-amber-800 font-bold">
                    {part.label}
                  </span>
                  {isPlaced && (
                    <span className="text-[10px] font-black text-emerald-600 mt-1">
                      ✓ تَمَّ التَّرْكِيبُ
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
