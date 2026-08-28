import React from 'react';
import { motion } from 'motion/react';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/soundEffects';
import { SHAPES_DATA } from '../data/shapesData';
import { ShapeGraphic } from './ShapeGraphic';
import { SectionType } from '../types';
import {
  BookOpen,
  Gamepad2,
  Sparkles,
  Award,
  Download,
  Volume2,
  Star,
  Play,
  CheckCircle2,
  Trophy,
  HeartHandshake
} from 'lucide-react';

interface HomeDashboardProps {
  onNavigate: (section: SectionType) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({ onNavigate }) => {
  const { progress } = useProgress();

  const handleSpeechWelcome = () => {
    sounds.playPop();
    sounds.speakArabic(
      `أَهْلاً وَمَرْحَبًا بِكَ يَا بَطَلَنَا ${progress.childName}! تَعَالَ مَعِي لِنَكْتَشِفَ عَالَمَ الأَشْكَالِ الهَنْدَسِيَّةِ المُسْتَوِيَةِ المُمْتِعِ وَنَفُوزَ بِالأَوْسِمَةِ وَالنُّجُومِ!`
    );
  };

  const primaryShapesPreview = [
    {
      id: 'triangle',
      name: 'مُثَلَّثٌ',
      sides: '٣ أَضْلَاعٍ',
      colorName: 'green',
      borderColor: 'border-b-green-500',
      bgColor: 'bg-green-100',
      btnColor: 'bg-green-500 hover:bg-green-600',
      textColor: 'text-green-900',
    },
    {
      id: 'square',
      name: 'مُرَبَّعٌ',
      sides: '٤ أَضْلَاعٍ',
      colorName: 'blue',
      borderColor: 'border-b-blue-500',
      bgColor: 'bg-blue-100',
      btnColor: 'bg-blue-500 hover:bg-blue-600',
      textColor: 'text-blue-900',
    },
    {
      id: 'circle',
      name: 'دَائِرَةٌ',
      sides: '٠ أَضْلَاعٍ',
      colorName: 'red',
      borderColor: 'border-b-red-500',
      bgColor: 'bg-red-100',
      btnColor: 'bg-red-500 hover:bg-red-600',
      textColor: 'text-red-900',
    },
    {
      id: 'star',
      name: 'نَجْمَةٌ',
      sides: '١٠ أَضْلَاعٍ',
      colorName: 'yellow',
      borderColor: 'border-b-yellow-500',
      bgColor: 'bg-yellow-100',
      btnColor: 'bg-yellow-500 hover:bg-yellow-600',
      textColor: 'text-yellow-950',
    },
  ];

  const sectionsList = [
    {
      id: 'learn' as SectionType,
      title: 'تَعَلَّمْ وَاكْتَشِفْ',
      subtitle: '١٢ شَكْلاً هَنْدَسِيًّا مَعَ النُّطْقِ وَالأَمْثِلَةِ',
      icon: BookOpen,
      borderAccent: 'border-b-rose-500',
      btnColor: 'bg-rose-500 hover:bg-rose-600',
      circleBg: 'bg-rose-100',
      shapeId: 'triangle',
      badge: 'مُشَوِّقٌ جِدًّا',
    },
    {
      id: 'games' as SectionType,
      title: 'مَدِينَةُ الأَلْعَابِ الذَّكِيَّةِ',
      subtitle: '٦ أَلْعَابٍ تَعْلِيمِيَّةٍ مُبْتَكَرَةٍ وَمُمْتِعَةٍ',
      icon: Gamepad2,
      borderAccent: 'border-b-orange-500',
      btnColor: 'bg-orange-500 hover:bg-orange-600',
      circleBg: 'bg-orange-100',
      shapeId: 'square',
      badge: '٦ أَلْعَابٍ',
    },
    {
      id: 'stickers' as SectionType,
      title: 'أَلْبُومُ المُلْصَقَاتِ وَاللَّوْحَةُ',
      subtitle: 'اصْنَعْ لَوْحَتَكَ الفَنِّيَّةَ بِمُلْصَقَاتِكَ',
      icon: Sparkles,
      borderAccent: 'border-b-purple-500',
      btnColor: 'bg-purple-600 hover:bg-purple-700',
      circleBg: 'bg-purple-100',
      shapeId: 'star',
      badge: `${progress.unlockedStickers.length}/12 مُلْصَق`,
    },
    {
      id: 'certificate' as SectionType,
      title: 'شَهَادَةُ بَطَلِ الأَشْكَالِ',
      subtitle: 'احْصُلْ عَلَى شَهَادَتِكَ المُعْتَمَدَةِ وَاطْبَعْهَا',
      icon: Award,
      borderAccent: 'border-b-emerald-500',
      btnColor: 'bg-emerald-500 hover:bg-emerald-600',
      circleBg: 'bg-emerald-100',
      shapeId: 'circle',
      badge: 'وِسَامُ التَّفَوُّقِ',
    },
  ];

  return (
    <div className="py-6 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Welcome Banner Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-white border-b-8 border-yellow-400 p-6 sm:p-10 shadow-xl"
      >
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-right space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-yellow-100 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black text-yellow-900">
              <span>🌟</span>
              <span>مَرْحَبًا بِكَ يَا بَطَلَ الأَشْكَالِ!</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-blue-900 font-fun leading-tight tracking-tight">
              أَهْلاً بِكَ يَا <span className="text-orange-500 underline decoration-wavy decoration-yellow-400">{progress.childName}</span> فِي عَالَمِ الأَشْكَالِ!
            </h1>

            <p className="text-gray-600 font-bold text-base sm:text-lg leading-relaxed">
              تَعَلَّمْ أَسْمَاءَ الأَشْكَالِ وَخَصَائِصَهَا بِاللُّغَةِ العَرَبِيَّةِ الفُصْحَى المَشْكُولَةِ، وَالْعَبْ أَلْعَابًا ذَكِيَّةً لِتَجْمَعَ النُّجُومَ وَالأَوْسِمَةَ الذَّهَبِيَّةَ!
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => {
                  sounds.playPop();
                  onNavigate('learn');
                }}
                className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-black text-lg rounded-2xl shadow-lg active:scale-95 transition-transform flex items-center gap-3"
              >
                <Play className="w-6 h-6 fill-white" />
                <span>ابْدَأِ التَّعَلُّمَ الآنَ</span>
              </button>

              <button
                onClick={handleSpeechWelcome}
                className="px-6 py-4 bg-blue-50 hover:bg-blue-100 text-blue-900 font-black text-base rounded-2xl border-2 border-blue-200 shadow-sm flex items-center gap-2 active:scale-95 transition-transform"
                title="استمع إلى الترحيب الصوتي"
              >
                <Volume2 className="w-5 h-5 text-blue-600 animate-pulse" />
                <span>اسْتَمِعْ لِلتَّرْحِيبِ</span>
              </button>
            </div>
          </div>

          {/* Dancing Shapes Visual Showcase */}
          <div className="flex items-center justify-center gap-4 bg-amber-50/70 p-6 rounded-[32px] border-2 border-yellow-200 shadow-inner">
            <ShapeGraphic shapeId="circle" size={90} isDancing className="animate-float" />
            <ShapeGraphic shapeId="triangle" size={100} isDancing className="animate-float-slow" />
            <ShapeGraphic shapeId="star" size={95} isDancing className="animate-float" />
          </div>
        </div>
      </motion.div>

      {/* Main Grid: Left Section Hub + Right Leaderboard/Quick Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: 4 Key Sections in Sleek Interface Card Style */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-black text-blue-900 font-fun flex items-center gap-2">
              <span>🚀</span>
              <span>أَقْسَامُ التَّطْبِيقِ الرَّئِيسِيَّةِ</span>
            </h2>
            <span className="text-xs sm:text-sm font-black text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
              تَفَاعُلِيٌّ وَمَرِحٌ
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sectionsList.map((sec) => {
              const Icon = sec.icon;
              return (
                <motion.div
                  key={sec.id}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    sounds.playPop();
                    onNavigate(sec.id);
                  }}
                  className={`cursor-pointer bg-white rounded-[32px] sm:rounded-[36px] p-6 border-b-8 ${sec.borderAccent} shadow-xl flex flex-col items-center justify-between text-center transition-all`}
                >
                  <div className="w-full flex justify-between items-center mb-2">
                    <span className="px-3 py-0.5 rounded-full text-xs font-black bg-gray-100 text-gray-700">
                      {sec.badge}
                    </span>
                    <Icon className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className={`w-24 h-24 sm:w-28 sm:h-28 ${sec.circleBg} rounded-full flex items-center justify-center my-3 shadow-inner`}>
                    <ShapeGraphic shapeId={sec.shapeId} size={75} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-gray-800 font-fun mb-1">
                    {sec.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-bold text-gray-500 mb-5 leading-relaxed">
                    {sec.subtitle}
                  </p>

                  <button className={`w-full py-3 ${sec.btnColor} text-white rounded-2xl font-black text-base shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2`}>
                    <span>دُخُولُ القِسْمِ</span>
                    <span>👈</span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Column: Sleek Interface Leaderboard & Smart Games Quick Action */}
        <div className="space-y-6">
          {/* Champions Leaderboard in Radiant Yellow Theme */}
          <div className="bg-gradient-to-b from-yellow-300 via-yellow-400 to-yellow-500 rounded-[32px] sm:rounded-[36px] p-6 sm:p-7 shadow-xl flex flex-col items-center text-center space-y-4 border-2 border-yellow-200">
            <div className="text-4xl animate-bounce">🏆</div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-yellow-950 font-fun">
                لَوْحَةُ الأَبْطَالِ
              </h3>
              <p className="text-xs font-bold text-yellow-900 mt-1">
                تَقَدُّمُ البَطَلِ {progress.childName}
              </p>
            </div>

            <div className="w-full space-y-2.5">
              <div className="bg-white/70 backdrop-blur-xs p-3.5 rounded-2xl flex justify-between items-center font-black text-yellow-950 shadow-xs border border-white/60">
                <span className="text-sm">⭐ النُّجُومُ المَجْمُوعَةُ</span>
                <span className="text-lg font-black">{progress.stars}</span>
              </div>
              <div className="bg-white/70 backdrop-blur-xs p-3.5 rounded-2xl flex justify-between items-center font-black text-yellow-950 shadow-xs border border-white/60">
                <span className="text-sm">🏆 الأَوْسِمَةُ المُكْتَسَبَةُ</span>
                <span className="text-lg font-black">{progress.badges.length}/5</span>
              </div>
              <div className="bg-white/70 backdrop-blur-xs p-3.5 rounded-2xl flex justify-between items-center font-black text-yellow-950 shadow-xs border border-white/60">
                <span className="text-sm">📐 الأَشْكَالُ المُتْقَنَةُ</span>
                <span className="text-lg font-black">{progress.completedShapes.length}/12</span>
              </div>
              <div className="bg-white/70 backdrop-blur-xs p-3.5 rounded-2xl flex justify-between items-center font-black text-yellow-950 shadow-xs border border-white/60">
                <span className="text-sm">✨ المُلْصَقَاتُ المَفْتُوحَةُ</span>
                <span className="text-lg font-black">{progress.unlockedStickers.length}/12</span>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playPop();
                onNavigate('certificate');
              }}
              className="w-full py-3.5 bg-white text-yellow-800 hover:bg-yellow-50 rounded-2xl font-black shadow-md uppercase tracking-wider text-sm sm:text-base active:scale-95 transition-transform"
            >
              عَرْضُ الشَّهَادَةِ وَالتَّكْرِيمِ 🎓
            </button>
          </div>

          {/* Quick Smart Games Blue Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              sounds.playPop();
              onNavigate('games');
            }}
            className="bg-blue-600 rounded-[32px] sm:rounded-[36px] p-6 shadow-xl flex items-center justify-between text-white hover:bg-blue-700 transition-colors cursor-pointer border-b-6 border-blue-800"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                🎮
              </div>
              <div className="text-right">
                <h4 className="font-black text-xl font-fun">أَلْعَابٌ ذَكِيَّةٌ</h4>
                <p className="text-xs text-blue-100 font-bold mt-0.5">٦ أَلْعَابٍ شَيِّقَةٍ بِانْتِظَارِكَ</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-black text-lg">
              👈
            </div>
          </motion.div>
        </div>
      </div>

      {/* APK & PWA Offline Feature Banner */}
      <div className="bg-gradient-to-r from-sky-500 to-indigo-600 rounded-[32px] sm:rounded-[36px] p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 border-b-6 border-indigo-700">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-xs rounded-2xl flex items-center justify-center text-3xl shadow-inner shrink-0">
            📱
          </div>
          <div>
            <h3 className="font-black text-xl font-fun">
              يَعْمَلُ بِلَا إِنْتَرْنِت + تَثْبِيتُ التَّطْبِيقِ وَحُزْمَةُ APK
            </h3>
            <p className="text-xs sm:text-sm text-sky-100 font-bold mt-1">
              تَمَّ تَجْهِيزُ جَمِيعِ مَلَفَّاتِ PWA و Android APK لِتَشْغِيلِ التَّطْبِيقِ فِي أَيِّ وَقْتٍ بِسُرْعَةٍ وَسَلَاسَةٍ!
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playPop();
            onNavigate('apk_guide');
          }}
          className="px-6 py-3.5 bg-white text-indigo-900 hover:bg-sky-50 font-black text-sm sm:text-base rounded-2xl shadow-md flex items-center gap-2 transform active:scale-95 transition-transform shrink-0"
        >
          <Download className="w-5 h-5 text-indigo-600" />
          <span>تَعْلِيمَاتُ التَّثْبِيتِ وَAPK</span>
        </button>
      </div>
    </div>
  );
};
