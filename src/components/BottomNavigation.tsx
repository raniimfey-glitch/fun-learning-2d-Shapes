import React from 'react';
import { SectionType } from '../types';
import { sounds } from '../utils/soundEffects';
import { Home, BookOpen, Gamepad2, Sparkles, Award } from 'lucide-react';

interface BottomNavigationProps {
  currentSection: SectionType;
  onNavigate: (section: SectionType) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentSection, onNavigate }) => {
  const navItems = [
    { id: 'home' as SectionType, label: 'الرَّئِيسِيَّةُ', icon: Home, activeColor: 'bg-yellow-400 text-yellow-950 shadow-md', iconColor: 'text-yellow-600' },
    { id: 'learn' as SectionType, label: 'تَعَلَّمْ', icon: BookOpen, activeColor: 'bg-rose-500 text-white shadow-md', iconColor: 'text-rose-500' },
    { id: 'games' as SectionType, label: 'الأَلْعَابُ', icon: Gamepad2, activeColor: 'bg-blue-600 text-white shadow-md', iconColor: 'text-blue-600' },
    { id: 'stickers' as SectionType, label: 'المُلْصَقَاتُ', icon: Sparkles, activeColor: 'bg-purple-600 text-white shadow-md', iconColor: 'text-purple-600' },
    { id: 'certificate' as SectionType, label: 'شَهَادَتِي', icon: Award, activeColor: 'bg-emerald-500 text-white shadow-md', iconColor: 'text-emerald-600' },
  ];

  return (
    <nav className="print:hidden fixed bottom-0 left-0 right-0 z-40 bg-white shadow-2xl border-t-2 border-yellow-200 py-2.5 px-4 sm:px-8">
      <div className="max-w-2xl mx-auto flex items-center justify-around gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                sounds.playPop();
                onNavigate(item.id);
              }}
              className={`flex flex-col sm:flex-row items-center justify-center py-2 px-3 sm:px-4 rounded-2xl sm:rounded-full transition-all transform active:scale-90 ${
                isActive
                  ? `${item.activeColor} scale-105 font-black`
                  : 'text-gray-500 hover:text-gray-900 font-bold hover:bg-gray-100'
              }`}
            >
              <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isActive ? '' : item.iconColor}`} />
              <span className="text-[11px] sm:text-sm sm:mr-1.5 font-fun mt-0.5 sm:mt-0 whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
