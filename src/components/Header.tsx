import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/soundEffects';
import { Star, Volume2, VolumeX, Home, User, Award, BookOpen, Gamepad2, Sparkles, Download } from 'lucide-react';
import { SectionType } from '../types';

interface HeaderProps {
  currentSection: SectionType;
  onNavigate: (section: SectionType) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentSection, onNavigate }) => {
  const { progress, toggleSound, setChildName } = useProgress();
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(progress.childName);

  const handleNameSave = (e: React.FormEvent) => {
    e.preventDefault();
    setChildName(tempName);
    setIsEditingName(false);
    sounds.playPop();
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b-4 border-yellow-400 py-3 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Logo & Brand or Back to Home */}
        <div className="flex items-center gap-3">
          {currentSection !== 'home' ? (
            <button
              onClick={() => {
                sounds.playPop();
                onNavigate('home');
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-yellow-100 hover:bg-yellow-200 text-yellow-900 rounded-2xl font-black text-sm sm:text-base transition-all transform active:scale-95 shadow-sm border-2 border-yellow-300"
            >
              <Home className="w-5 h-5 text-yellow-700" />
              <span>الرَّئِيسِيَّةُ</span>
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3 transition-transform hover:rotate-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 bg-white rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-inner">
                  🔷
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl sm:text-3xl text-blue-900 font-fun tracking-tight leading-none">
                  أَشْكَالُ الأَبْطَالِ
                </span>
                <span className="text-xs sm:text-sm text-orange-600 font-black mt-0.5">
                  عَالَمُ الأَشْكَالِ الهَنْدَسِيَّةِ المَرِحُ
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Child Profile, Stars & Sound Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Child Name Badge */}
          {isEditingName ? (
            <form onSubmit={handleNameSave} className="flex items-center gap-1.5">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                autoFocus
                className="w-28 sm:w-36 px-3 py-1.5 text-sm bg-yellow-50 border-2 border-yellow-400 rounded-full outline-none font-bold text-gray-800"
                placeholder="اسم البطل..."
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-black rounded-full shadow-sm"
              >
                حفظ
              </button>
            </form>
          ) : (
            <button
              onClick={() => {
                sounds.playPop();
                setTempName(progress.childName);
                setIsEditingName(true);
              }}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 rounded-full border-2 border-blue-200 text-xs sm:text-sm font-black transition-transform active:scale-95 shadow-xs"
              title="تعديل اسم البطل"
            >
              <User className="w-4 h-4 text-blue-600" />
              <span className="max-w-[80px] sm:max-w-[120px] truncate">{progress.childName}</span>
              <span className="text-[10px] bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full font-black">
                {progress.level}
              </span>
            </button>
          )}

          {/* Stars Counter Pill - Sleek Interface Style */}
          <div
            onClick={() => sounds.playStarDing()}
            className="bg-white px-4 sm:px-5 py-2 rounded-full border-2 border-yellow-300 flex items-center gap-2 shadow-inner text-yellow-900 font-black cursor-pointer hover:scale-105 transition-transform"
            title="النجوم التي جمعتها"
          >
            <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-yellow-400 text-yellow-500 animate-spin" style={{ animationDuration: '8s' }} />
            <span className="text-base sm:text-xl font-black font-fun">{progress.stars}</span>
          </div>

          {/* Sound Toggle Button */}
          <button
            onClick={toggleSound}
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border-2 transition-all transform active:scale-90 shadow-sm ${
              progress.soundEnabled
                ? 'bg-blue-100 border-blue-400 text-blue-800 hover:bg-blue-200'
                : 'bg-rose-100 border-rose-400 text-rose-700 hover:bg-rose-200'
            }`}
            title={progress.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
          >
            {progress.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
