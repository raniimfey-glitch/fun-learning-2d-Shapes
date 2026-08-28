import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/soundEffects';
import { Award, Printer, Star, Sparkles, CheckCircle, Heart, Share2 } from 'lucide-react';

export const CertificateSection: React.FC = () => {
  const { progress, triggerConfetti } = useProgress();
  const [customTitle, setCustomTitle] = useState('بَطَلُ الأَشْكَالِ الهَنْدَسِيَّةِ المُتَفَوِّقُ');
  const todayDate = new Date().toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    sounds.playFanfare();
    triggerConfetti(0.5, 0.4);
    window.print();
  };

  const handleCelebrate = () => {
    sounds.playFanfare();
    triggerConfetti(0.5, 0.3);
    sounds.speakArabic(
      `مُبَارَكٌ لَكَ يَا بَطَلَنَا ${progress.childName}! نَمْنَحُكَ شَهَادَةَ التَّفَوُّقِ فِي الأَشْكَالِ الهَنْدَسِيَّةِ المُسْتَوِيَةِ!`
    );
  };

  return (
    <div className="py-4 px-3 sm:px-6 max-w-5xl mx-auto space-y-6">
      {/* Action Bar (hidden when printing) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-[32px] sm:rounded-[36px] border-b-6 border-yellow-400 shadow-xl">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-blue-900 font-fun">
            شَهَادَةُ التَّفَوُّقِ وَالإِنْجَازِ 🎓
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-bold mt-0.5">
            شَهَادَةٌ تَقْدِيرِيَّةٌ رَسْمِيَّةٌ لِلطِّفْلِ يُمْكِنُ طِبَاعَتُهَا أَوْ حِفْظُهَا كَمَلَفِّ PDF!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCelebrate}
            className="px-5 py-3 bg-yellow-100 hover:bg-yellow-200 text-yellow-900 font-black rounded-2xl text-sm flex items-center gap-2 active:scale-95 transition-transform border-2 border-yellow-300 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-yellow-600" />
            <span>احْتَفِلْ بِالشَّهَادَةِ 🎉</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl text-sm sm:text-base flex items-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <Printer className="w-5 h-5" />
            <span>اطْبَعِ الشَّهَادَةَ (PDF)</span>
          </button>
        </div>
      </div>

      {/* Official Certificate Canvas Container */}
      <div className="bg-white rounded-[32px] sm:rounded-[40px] border-8 border-yellow-400 p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center space-y-6 print:border-8 print:m-0 print:p-8">
        {/* Ornate Gold Border Inner Frame */}
        <div className="absolute inset-3 border-2 border-dashed border-amber-300 rounded-2xl pointer-events-none" />

        {/* Decorative corner stars */}
        <div className="absolute top-6 right-6 text-3xl sm:text-4xl text-amber-400">✨</div>
        <div className="absolute top-6 left-6 text-3xl sm:text-4xl text-amber-400">✨</div>
        <div className="absolute bottom-6 right-6 text-3xl sm:text-4xl text-amber-400">✨</div>
        <div className="absolute bottom-6 left-6 text-3xl sm:text-4xl text-amber-400">✨</div>

        {/* Certificate Header Emblem */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 rounded-full flex items-center justify-center text-4xl sm:text-5xl shadow-lg border-4 border-white animate-float">
            🏆
          </div>
          <span className="text-xs sm:text-sm font-black tracking-widest text-amber-800 uppercase">
            أَكَادِيمِيَّةُ الأَشْكَالِ الهَنْدَسِيَّةِ لِلأَطْفَالِ
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-amber-950 font-fun tracking-wide">
            شَهَادَةُ تَمَيُّزٍ وَتَفَوُّقٍ
          </h1>
        </div>

        {/* Certification Body */}
        <div className="space-y-4 max-w-2xl mx-auto py-2">
          <p className="text-base sm:text-lg font-bold text-gray-600">
            تَشْهَدُ إِدَارَةُ التَّطْبِيقِ بِأَنَّ البَطَلَ المُمَيَّزَ:
          </p>

          {/* Child Name Callout */}
          <div className="py-2 px-6 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 rounded-2xl border-2 border-amber-300 inline-block shadow-xs">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-rose-600 font-fun">
              {progress.childName}
            </h2>
          </div>

          <p className="text-base sm:text-xl font-bold text-gray-700 leading-relaxed">
            قَدْ أَتْقَنَ بِنَجَاحٍ وَبَرَاعَةٍ دِرَاسَةَ <span className="text-amber-900 font-black">الأَشْكَالِ الهَنْدَسِيَّةِ المُسْتَوِيَةِ</span> وَخَصَائِصِهَا وَأَنْهَى الأَلْعَابَ الذَّكِيَّةَ بِامْتِيَازٍ، وَجَمَعَ <span className="text-amber-900 font-black">{progress.stars} نَجْمَةً مُضِيئَةً</span>!
          </p>
        </div>

        {/* Badges Earned Display on Certificate */}
        <div className="flex flex-wrap items-center justify-center gap-3 py-2">
          <span className="px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-extrabold">
            🌟 الأَوْسِمَةُ المُحَقَّقَةُ:
          </span>
          <div className="flex items-center gap-2 text-2xl">
            <span>🥇</span>
            <span>⭐</span>
            <span>🚀</span>
            <span>🎨</span>
            <span>👑</span>
          </div>
        </div>

        {/* Certificate Signatures & Official Stamp */}
        <div className="pt-6 border-t-2 border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-2xl mx-auto">
          <div className="text-center sm:text-right">
            <div className="text-xs font-bold text-gray-400">تَارِيخُ المَنْحِ:</div>
            <div className="text-sm font-black text-gray-800 font-fun">{todayDate}</div>
          </div>

          {/* Golden Seal Stamp */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-400 border-4 border-amber-500 flex flex-col items-center justify-center text-amber-950 shadow-md transform rotate-[-6deg]">
            <Star className="w-5 h-5 fill-amber-900 text-amber-950" />
            <span className="text-[10px] font-black leading-tight">خَتْمُ التَّفَوُّقِ</span>
            <span className="text-[8px] font-extrabold">مُعْتَمَدٌ ١٠٠٪</span>
          </div>

          <div className="text-center sm:text-left">
            <div className="text-xs font-bold text-gray-400">تَوْقِيعُ مُعَلِّمِ الأَشْكَالِ:</div>
            <div className="text-base font-black text-purple-900 font-fun">
              سِمْسِم صَدِيقُ الأَبْطَالِ ✍️
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
