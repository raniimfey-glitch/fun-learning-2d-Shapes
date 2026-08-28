import React, { useState, useEffect } from 'react';
import { sounds } from '../utils/soundEffects';
import { Download, Smartphone, WifiOff, CheckCircle2, ShieldCheck, Copy, Check, Sparkles } from 'lucide-react';

export const ApkGuideSection: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallPWA = async () => {
    sounds.playPop();
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      sounds.speakArabic(
        'لِتَثْبِيتِ التَّطْبِيقِ: انْقُرْ عَلَى خِيَارَاتِ المُتَصَفِّحِ ثُمَّ اخْتَرْ (إِضَافَةٌ إِلَى الشَّاشَةِ الرَّئِيسِيَّةِ)!'
      );
    }
  };

  const copyCapacitorCommands = () => {
    sounds.playPop();
    const cmd = `npm install @capacitor/core @capacitor/cli @capacitor/android\nnpx cap init "أشكال الأبطال للأطفال" "com.ashkal.alabtal.kids" --web-dir dist\nnpm run build\nnpx cap add android\nnpx cap open android`;
    navigator.clipboard?.writeText(cmd);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="py-4 px-3 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-900 text-sm font-black border border-yellow-300">
          📱 التَّثْبِيتُ وَالتَّشْغِيلُ دُونَ إِنْتَرْنِت
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-blue-900 font-fun tracking-tight">
          حُزْمَةُ APK وَتَثْبِيتُ التَّطْبِيقِ (PWA)
        </h1>
        <p className="text-gray-600 font-bold text-base sm:text-lg">
          تَمَّ تَجْهِيزُ التَّطْبِيقِ بِجَمِيعِ مَلَفَّاتِ manifest.json و sw.js و capacitor.config.json لِيَعْمَلَ كَتَطْبِيقٍ أَصِيلٍ (Native App) دُونَ حَاجَةٍ لِلْإِنْتَرْنِت!
        </p>
      </div>

      {/* Main PWA 1-Click Install Card */}
      <div className="bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 rounded-[32px] sm:rounded-[36px] p-6 sm:p-10 text-white shadow-xl space-y-6 border-b-8 border-indigo-800">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-right">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-xs rounded-full text-xs font-black">
              ⚡ تَثْبِيتٌ فَوْرِيٌّ بِضَغْطَةٍ وَاحِدَةٍ
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-fun">
              ثَبِّتِ التَّطْبِيقَ عَلَى هَاتِفِكَ أَوْ جِهَازِكَ اللَّوْحِيِّ!
            </h2>
            <p className="text-sm sm:text-base text-sky-100 font-bold max-w-lg leading-relaxed">
              سَيَظْهَرُ التَّطْبِيقُ كَأَيْقُونَةٍ مُسْتَقِلَّةٍ عَلَى شَاشَةِ الطِّفْلِ، وَيَفْتَحُ فِي وَضْعِ الشَّاشَةِ الكَامِلَةِ (Fullscreen Standalone) بِلَا إِنْتَرْنِت.
            </p>
          </div>

          <button
            onClick={handleInstallPWA}
            className="px-8 py-4 bg-white text-indigo-900 hover:bg-sky-50 font-black text-lg rounded-2xl shadow-xl flex items-center gap-2 transform active:scale-95 transition-transform shrink-0"
          >
            <Download className="w-6 h-6 text-indigo-600 animate-bounce" />
            <span>{isInstalled ? 'تَمَّ التَّثْبِيتُ بِنَجَاحٍ ✓' : 'تَثْبِيتُ التَّطْبِيقِ الآنَ'}</span>
          </button>
        </div>

        {/* 3 Features Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/20">
          <div className="flex items-center gap-2 bg-white/10 p-3.5 rounded-2xl">
            <WifiOff className="w-5 h-5 text-yellow-300" />
            <span className="text-xs sm:text-sm font-bold">يَعْمَلُ ١٠٠٪ دُونَ إِنْتَرْنِت</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 p-3.5 rounded-2xl">
            <Smartphone className="w-5 h-5 text-emerald-300" />
            <span className="text-xs sm:text-sm font-bold">مُتَوَافِقٌ مَعَ أَنْدْرُويْد وَآيْفُون</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 p-3.5 rounded-2xl">
            <ShieldCheck className="w-5 h-5 text-pink-300" />
            <span className="text-xs sm:text-sm font-bold">آمِنٌ جِدًّا وَمُنَاسِبٌ لِلأَطْفَالِ</span>
          </div>
        </div>
      </div>

      {/* APK Export & Building Guide */}
      <div className="bg-white rounded-[32px] sm:rounded-[36px] border-b-8 border-yellow-400 p-6 sm:p-8 shadow-xl space-y-6">
        <h3 className="text-xl sm:text-2xl font-black text-amber-950 font-fun flex items-center gap-2">
          <span>📦</span>
          <span>كَيْفِيَّةُ الحُصُولِ عَلَى حُزْمَةِ APK لِأَنْدْرُويْد:</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Method 1: PWABuilder */}
          <div className="p-5 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-sm">
                ١
              </span>
              <h4 className="font-black text-gray-800 font-fun">
                تَوْلِيدُ APK مُبَاشَرَةً عَبْرَ PWABuilder (أَسْهَلُ طَرِيقَةٍ):
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-bold leading-relaxed">
              ١. ادْخُلْ إِلَى مَوْقِعِ <span className="text-indigo-600 font-black">PWABuilder.com</span>
              <br />
              ٢. أَدْخِلْ رَابِطَ التَّطْبِيقِ (URL).
              <br />
              ٣. اضْغَطْ عَلَى <strong>"Generate Android Package (.apk)"</strong> لِتَحْمِيلِ مَلَفِّ APK جَاهِزٍ لِلتَّثْبِيتِ عَلَى أَيِّ هَاتِفٍ أَوْ رَفْعِهِ لِمَتْجَرِ Google Play!
            </p>
          </div>

          {/* Method 2: Capacitor Android Studio */}
          <div className="p-5 rounded-2xl bg-indigo-50/70 border-2 border-indigo-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold text-sm">
                ٢
              </span>
              <h4 className="font-black text-gray-800 font-fun">
                بِنَاءُ APK عَبْرَ Capacitor وَ Android Studio:
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-bold leading-relaxed">
              تَمَّ إِنْشَاءُ مَلَفِّ <code>capacitor.config.json</code> مُسْبَقًا فِي المَشْرُوعِ مَعَ الـ ID الرَّسْمِيِّ:
              <code className="block bg-white p-1 rounded-lg border text-[11px] text-indigo-800 mt-1">
                com.ashkal.alabtal.kids
              </code>
            </p>
            <button
              onClick={copyCapacitorCommands}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs"
            >
              {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'تَمَّ نَسْخُ الأَوَامِرِ!' : 'نَسْخُ أَوَامِرِ Capacitor'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
