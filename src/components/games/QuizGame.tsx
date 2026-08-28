import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHAPES_DATA } from '../../data/shapesData';
import { ShapeGraphic } from '../ShapeGraphic';
import { useProgress } from '../../context/ProgressContext';
import { sounds } from '../../utils/soundEffects';
import { ArrowRight, Volume2, HelpCircle, CheckCircle, RefreshCw, Trophy, Star } from 'lucide-react';

interface Question {
  id: number;
  questionText: string;
  hint: string;
  options: { shapeId: string; label: string }[];
  correctShapeId: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    questionText: 'أَنَا شَكْلٌ مُسْتَدِيرٌ لَيْسَ لِي أَضْلَاعٌ وَلَا رُؤُوسٌ، وَأُشْبِهُ الشَّمْسَ المُنِيرَةَ.. فَمَنْ أَكُونُ؟',
    hint: 'فَكِّرْ فِي الشَّكْلِ الَّذِي يَدُورُ بِلَا زَوَايَا',
    options: [
      { shapeId: 'circle', label: 'دَائِرَةٌ' },
      { shapeId: 'square', label: 'مُرَبَّعٌ' },
      { shapeId: 'triangle', label: 'مُثَلَّثٌ' },
    ],
    correctShapeId: 'circle',
  },
  {
    id: 2,
    questionText: 'لِي ثَلَاثَةُ أَضْلَاعٍ وَثَلَاثَةُ رُؤُوسٍ، وَأُشْبِهُ سَقْفَ البَيْتِ العَالِي.. فَمَنْ أَكُونُ؟',
    hint: 'شَكْلٌ هَنْدَسِيٌّ لَهُ ثَلَاثُ زَوَايَا',
    options: [
      { shapeId: 'triangle', label: 'مُثَلَّثٌ' },
      { shapeId: 'rectangle', label: 'مُسْتَطِيلٌ' },
      { shapeId: 'circle', label: 'دَائِرَةٌ' },
    ],
    correctShapeId: 'triangle',
  },
  {
    id: 3,
    questionText: 'أَمْلِكُ أَرْبَعَةَ أَضْلَاعٍ كُلُّهَا مُتَسَاوِيَةٌ تَمَامًا فِي الطُّولِ، مِثْلَ صُنْدُوقِ الهَدَايَا.. فَمَنْ أَكُونُ؟',
    hint: 'أَرْبَعَةُ أَضْلَاعٍ مُتَسَاوِيَةٍ وَمُنْتَظَمَةٍ',
    options: [
      { shapeId: 'square', label: 'مُرَبَّعٌ' },
      { shapeId: 'crescent', label: 'هِلَالٌ' },
      { shapeId: 'star', label: 'نَجْمَةٌ' },
    ],
    correctShapeId: 'square',
  },
  {
    id: 4,
    questionText: 'أُشْبِهُ المُرَبَّعَ وَلَكِنَّ لَدَيَّ ضِلْعَانِ طَوِيلَانِ وَضِلْعَانِ قَصِيرَانِ، مِثْلَ بَابِ الغُرْفَةِ.. فَمَنْ أَكُونُ؟',
    hint: 'شَكْلُ البَابِ وَالشَّاشَةِ',
    options: [
      { shapeId: 'rectangle', label: 'مُسْتَطِيلٌ' },
      { shapeId: 'circle', label: 'دَائِرَةٌ' },
      { shapeId: 'heart', label: 'قَلْبٌ' },
    ],
    correctShapeId: 'rectangle',
  },
  {
    id: 5,
    questionText: 'أَتَلَأْلَأُ فِي السَّمَاءِ لَيْلاً وَلَدَيَّ خَمْسَةُ رُؤُوسٍ لَامِعَةٍ.. فَمَنْ أَكُونُ؟',
    hint: 'نَجْمَةُ السَّمَاءِ المُضِيئَةُ',
    options: [
      { shapeId: 'star', label: 'نَجْمَةٌ' },
      { shapeId: 'pentagon', label: 'خُمَاسِيٌّ' },
      { shapeId: 'oval', label: 'بَيْضَاوِيٌّ' },
    ],
    correctShapeId: 'star',
  },
  {
    id: 6,
    questionText: 'أَمْلِكُ سِتَّةَ أَضْلَاعٍ مُتَرَابِطَةٍ، وَتَصْنَعُنِي النَّحْلَةُ فِي خَلِيَّةِ العَسَلِ.. فَمَنْ أَكُونُ؟',
    hint: 'سِتَّةُ أَضْلَاعٍ مُتَرَابِطَةٍ',
    options: [
      { shapeId: 'hexagon', label: 'سُدَاسِيٌّ' },
      { shapeId: 'triangle', label: 'مُثَلَّثٌ' },
      { shapeId: 'square', label: 'مُرَبَّعٌ' },
    ],
    correctShapeId: 'hexagon',
  },
  {
    id: 7,
    questionText: 'أُشْبِهُ الطَّائِرَةَ الوَرَقِيَّةَ الَّتِي تُحَلِّقُ فِي السَّمَاءِ وَجَوْهَرَةَ الخَاتَمِ.. فَمَنْ أَكُونُ؟',
    hint: 'مَاسَةٌ ذَاتُ أَرْبَعَةِ أَضْلَاعٍ مَائِلَةٍ',
    options: [
      { shapeId: 'rhombus', label: 'مُعَيَّنٌ' },
      { shapeId: 'crescent', label: 'هِلَالٌ' },
      { shapeId: 'circle', label: 'دَائِرَةٌ' },
    ],
    correctShapeId: 'rhombus',
  },
  {
    id: 8,
    questionText: 'أَبْدُو كَمَوْزَةٍ شَهِيَّةٍ أَوْ قَوْسِ القَمَرِ فِي السَّمَاءِ.. فَمَنْ أَكُونُ؟',
    hint: 'قَمَرُ العِيدِ السَّعِيدِ',
    options: [
      { shapeId: 'crescent', label: 'هِلَالٌ' },
      { shapeId: 'heart', label: 'قَلْبٌ' },
      { shapeId: 'trapezoid', label: 'شِبْهُ مُنْحَرِفٍ' },
    ],
    correctShapeId: 'crescent',
  },
];

export const QuizGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { addStars, triggerConfetti } = useProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  useEffect(() => {
    if (!isFinished && currentQ) {
      sounds.speakArabic(currentQ.questionText);
    }
  }, [currentIndex, isFinished]);

  const handleSpeakQuestion = () => {
    sounds.playPop();
    sounds.speakArabic(currentQ.questionText);
  };

  const handleSelectOption = (shapeId: string) => {
    if (isAnswered) return;

    setSelectedOption(shapeId);
    setIsAnswered(true);

    if (shapeId === currentQ.correctShapeId) {
      sounds.playCorrect();
      setCorrectCount((c) => c + 1);
      addStars(2, 'إجابة اختبار صحيحة');
    } else {
      sounds.playWrong();
      sounds.speakArabic('حَاوِلْ فِي السُّؤَالِ القَادِمِ يَا بَطَلُ!');
    }
  };

  const handleNextQuestion = () => {
    sounds.playPop();
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((idx) => idx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      sounds.playFanfare();
      triggerConfetti(0.5, 0.4);
      addStars(10, 'إنهاء اختبار الأشكال');
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setIsFinished(false);
    sounds.playPop();
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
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
            تَحَدِّي الأَذْكِيَاءِ 🧠
          </h2>
          <span className="text-xs font-bold text-amber-800">
            السُّؤَالُ {currentIndex + 1} مِنْ {QUIZ_QUESTIONS.length}
          </span>
        </div>

        <div className="px-3 py-1.5 bg-amber-100 text-amber-900 font-black rounded-xl text-sm">
          ⭐ {correctCount} صَحِيح
        </div>
      </div>

      {!isFinished ? (
        <div className="space-y-6">
          {/* Question Box */}
          <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-yellow-100 p-6 sm:p-8 rounded-3xl border-3 border-amber-300 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 bg-white/80 rounded-full text-xs font-black text-amber-900 shadow-2xs border border-amber-200">
                💡 لُغْزُ الشَّكْلِ
              </span>

              <button
                onClick={handleSpeakQuestion}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-xs"
              >
                <Volume2 className="w-4 h-4" />
                <span>قِرَاءَةُ السُّؤَالِ</span>
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-amber-950 text-center leading-relaxed font-fun">
              "{currentQ.questionText}"
            </h3>
          </div>

          {/* Answer Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOption === opt.shapeId;
              const isCorrect = opt.shapeId === currentQ.correctShapeId;

              let btnStyle = 'bg-white hover:bg-amber-50 border-gray-200 shadow-sm';
              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-100 border-emerald-500 ring-4 ring-emerald-300 shadow-lg';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-100 border-rose-400 opacity-60';
                } else {
                  btnStyle = 'bg-gray-50 border-gray-200 opacity-40';
                }
              }

              return (
                <motion.button
                  key={opt.shapeId}
                  disabled={isAnswered}
                  whileHover={!isAnswered ? { scale: 1.05 } : {}}
                  whileTap={!isAnswered ? { scale: 0.95 } : {}}
                  onClick={() => handleSelectOption(opt.shapeId)}
                  className={`p-5 rounded-3xl flex flex-col items-center justify-center transition-all border-3 cursor-pointer ${btnStyle}`}
                >
                  <ShapeGraphic shapeId={opt.shapeId} size={85} />
                  <span className="text-xl font-black text-gray-800 mt-3 font-fun">
                    {opt.label}
                  </span>
                  {isAnswered && isCorrect && (
                    <span className="text-xs font-black text-emerald-700 mt-1 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      إِجَابَةٌ صَحِيحَةٌ!
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Next Button */}
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center pt-2"
            >
              <button
                onClick={handleNextQuestion}
                className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-lg rounded-2xl shadow-lg transform active:scale-95 transition-transform"
              >
                {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'السُّؤَالُ التَّالِي 👈' : 'عَرْضُ النَّتِيجَةِ 🏆'}
              </button>
            </motion.div>
          )}
        </div>
      ) : (
        /* Quiz Finished Victory Screen */
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl border-4 border-amber-300 p-8 text-center shadow-2xl space-y-6"
        >
          <div className="text-6xl animate-bounce">🥇⭐</div>
          <h3 className="text-3xl font-black text-amber-950 font-fun">
            أَحْسَنْتَ يَا بَطَلَ الهَنْدَسَةِ!
          </h3>
          <p className="text-gray-600 font-bold text-lg">
            أَجَبْتَ عَلَى {correctCount} مِنْ {QUIZ_QUESTIONS.length} أَسْئِلَةٍ بِشَكْلٍ صَحِيحٍ!
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-100 text-amber-900 rounded-full font-black text-base border-2 border-amber-300">
            <Star className="w-5 h-5 fill-amber-500 text-amber-600" />
            <span>حَصَلْتَ عَلَى ١٠ نُجُومٍ جَدِيدَةٍ!</span>
          </div>
          <div>
            <button
              onClick={handleRestart}
              className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-lg rounded-2xl shadow-lg active:scale-95 transition-transform"
            >
              إِعَادَةُ التَّحَدِّي 🔄
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
