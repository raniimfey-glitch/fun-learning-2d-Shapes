import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GameType } from '../types';
import { sounds } from '../utils/soundEffects';
import { MatchingGame } from './games/MatchingGame';
import { BalloonPopGame } from './games/BalloonPopGame';
import { TangramGame } from './games/TangramGame';
import { QuizGame } from './games/QuizGame';
import { TracingGame } from './games/TracingGame';
import { RoomHunterGame } from './games/RoomHunterGame';
import { Gamepad2, Target, Sparkles, Brain, Pencil, Search, Play } from 'lucide-react';

export const GamesSection: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);

  const gamesList = [
    {
      id: 'matching' as GameType,
      title: 'لُعْبَةُ التَّطَابُقِ وَالظِّلَالِ',
      subtitle: 'صِلْ كُلَّ شَكْلٍ مَلَوَّنٍ بِظِلِّهِ الصَّحِيحِ',
      icon: Target,
      emoji: '🎯',
      borderAccent: 'border-b-amber-500',
      circleBg: 'bg-amber-100',
      btnColor: 'bg-amber-500 hover:bg-amber-600',
      badge: 'تَطَابُقٌ سَرِيعٌ',
    },
    {
      id: 'balloon_pop' as GameType,
      title: 'صَيْدُ الأَشْكَالِ وَالبَالُونَاتِ',
      subtitle: 'فَقِّعِ البَالُونَاتِ المَطْلُوبَةَ بِسُرْعَةٍ',
      icon: Sparkles,
      emoji: '🎈',
      borderAccent: 'border-b-rose-500',
      circleBg: 'bg-rose-100',
      btnColor: 'bg-rose-500 hover:bg-rose-600',
      badge: 'حَرَكَةٌ وَمَرَحٌ',
    },
    {
      id: 'tangram' as GameType,
      title: 'لُغْزُ التَّرْكِيبِ (التَّانْجِرَام)',
      subtitle: 'ابْنِ مَنَازِلَ وَصَوَارِيخَ بِالأَشْكَالِ الهَنْدَسِيَّةِ',
      icon: Gamepad2,
      emoji: '🏗️',
      borderAccent: 'border-b-blue-600',
      circleBg: 'bg-blue-100',
      btnColor: 'bg-blue-600 hover:bg-blue-700',
      badge: 'بِنَاءٌ وَإِبْدَاعٌ',
    },
    {
      id: 'quiz' as GameType,
      title: 'تَحَدِّي الذَّكَاءِ وَالأَسْئِلَةِ',
      subtitle: 'اخْتَبِرْ مَعْلُومَاتِكَ مَعَ الأَسْئِلَةِ المَنْطُوقَةِ',
      icon: Brain,
      emoji: '🧠',
      borderAccent: 'border-b-purple-500',
      circleBg: 'bg-purple-100',
      btnColor: 'bg-purple-600 hover:bg-purple-700',
      badge: 'أَسْئِلَةٌ ذَكِيَّةٌ',
    },
    {
      id: 'tracing' as GameType,
      title: 'تَتَبَّعْ وَارْسُمْ الشَّكْلَ',
      subtitle: 'صِلْ بَيْنَ النِّقَاطِ لِرَسْمِ الشَّكْلِ وَتَلْوِينِهِ',
      icon: Pencil,
      emoji: '✍️',
      borderAccent: 'border-b-emerald-500',
      circleBg: 'bg-emerald-100',
      btnColor: 'bg-emerald-500 hover:bg-emerald-600',
      badge: 'رَسْمٌ وَتَتَبُّعٌ',
    },
    {
      id: 'find_in_room' as GameType,
      title: 'مُحَقِّقُ الأَشْكَالِ فِي المَنْزِلِ',
      subtitle: 'اكْتَشِفِ الأَشْكَالَ المُخْتَبِئَةَ فِي الغُرْفَةِ',
      icon: Search,
      emoji: '🕵️‍♂️',
      borderAccent: 'border-b-cyan-500',
      circleBg: 'bg-cyan-100',
      btnColor: 'bg-cyan-600 hover:bg-cyan-700',
      badge: 'بَحْثٌ وَاسْتِكْشَافٌ',
    },
  ];

  const handleSelectGame = (gameId: GameType) => {
    sounds.playPop();
    setActiveGame(gameId);
  };

  const handleBackToHub = () => {
    sounds.playPop();
    setActiveGame(null);
  };

  if (activeGame === 'matching') return <MatchingGame onBack={handleBackToHub} />;
  if (activeGame === 'balloon_pop') return <BalloonPopGame onBack={handleBackToHub} />;
  if (activeGame === 'tangram') return <TangramGame onBack={handleBackToHub} />;
  if (activeGame === 'quiz') return <QuizGame onBack={handleBackToHub} />;
  if (activeGame === 'tracing') return <TracingGame onBack={handleBackToHub} />;
  if (activeGame === 'find_in_room') return <RoomHunterGame onBack={handleBackToHub} />;

  return (
    <div className="py-6 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-900 text-sm font-black border border-yellow-300">
          🎮 مَدِينَةُ الأَلْعَابِ الذَّكِيَّةِ
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-blue-900 font-fun tracking-tight">
          أَلْعَابٌ تَعْلِيمِيَّةٌ مُبْتَكَرَةٌ وَمُمْتِعَةٌ
        </h1>
        <p className="text-gray-600 font-bold text-base sm:text-lg">
          اخْتَرْ لُعْبَتَكَ المُفَضَّلَةَ لِتَتَحَدَّى نَفْسَكَ وَتَجْمَعَ النُّجُومَ وَالأَوْسِمَةَ الذَّهَبِيَّةَ!
        </p>
      </div>

      {/* Games Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gamesList.map((g) => (
          <motion.div
            key={g.id}
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectGame(g.id)}
            className={`cursor-pointer bg-white rounded-[32px] sm:rounded-[36px] p-6 sm:p-7 border-b-8 ${g.borderAccent} shadow-xl flex flex-col justify-between transition-all`}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 ${g.circleBg} rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-inner`}>
                {g.emoji}
              </div>
              <span className="px-3 py-1 bg-gray-100 text-xs font-black text-gray-700 rounded-full">
                {g.badge}
              </span>
            </div>

            <div className="space-y-1.5 my-3">
              <h3 className="text-xl sm:text-2xl font-black font-fun text-gray-800">
                {g.title}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-gray-500 leading-relaxed">
                {g.subtitle}
              </p>
            </div>

            <button className={`w-full py-3.5 rounded-2xl ${g.btnColor} text-white font-black text-base flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform mt-2`}>
              <Play className="w-5 h-5 fill-white" />
              <span>الْعَبِ الآنَ</span>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
