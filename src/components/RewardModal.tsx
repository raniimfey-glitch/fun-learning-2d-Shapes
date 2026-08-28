import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useProgress } from '../context/ProgressContext';
import { Trophy, Star, Sparkles, X, Check } from 'lucide-react';
import { BadgeItem, StickerItem } from '../types';

export const RewardModal: React.FC = () => {
  const { newRewardModal, closeRewardModal } = useProgress();

  if (!newRewardModal.isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 15, stiffness: 200 }}
          className="relative w-full max-w-sm overflow-hidden bg-white border-4 border-amber-300 shadow-2xl rounded-3xl p-6 text-center"
        >
          {/* Close button */}
          <button
            onClick={closeRewardModal}
            className="absolute top-4 left-4 p-2 text-gray-400 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Decorative Sparkles */}
          <div className="flex justify-center mb-3 text-amber-400">
            <Sparkles className="w-10 h-10 animate-bounce" />
          </div>

          {newRewardModal.type === 'badge' && (
            <div>
              <span className="inline-block px-4 py-1 text-sm font-bold text-amber-900 bg-amber-100 rounded-full mb-3">
                🏆 وِسَامٌ جَدِيدٌ يَلْمَعُ!
              </span>
              <div className="text-6xl my-3">
                {(newRewardModal.item as BadgeItem)?.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2 font-fun">
                {(newRewardModal.item as BadgeItem)?.title}
              </h3>
              <p className="text-gray-600 mb-5 text-base">
                {(newRewardModal.item as BadgeItem)?.description}
              </p>
            </div>
          )}

          {newRewardModal.type === 'sticker' && (
            <div>
              <span className="inline-block px-4 py-1 text-sm font-bold text-purple-900 bg-purple-100 rounded-full mb-3">
                ✨ مُلْصَقٌ جَدِيدٌ لِأَلْبُومِكَ!
              </span>
              <div className="text-6xl my-3 animate-float">
                {(newRewardModal.item as StickerItem)?.icon}
              </div>
              <h3 className="text-2xl font-bold text-purple-900 mb-2 font-fun">
                {(newRewardModal.item as StickerItem)?.title}
              </h3>
              <p className="text-gray-600 mb-5 text-base">
                {(newRewardModal.item as StickerItem)?.description}
              </p>
            </div>
          )}

          {newRewardModal.type === 'level' && (
            <div>
              <span className="inline-block px-4 py-1 text-sm font-bold text-emerald-900 bg-emerald-100 rounded-full mb-3">
                🚀 ارْتَقَيْتَ إِلَى مُسْتَوًى جَدِيدٍ!
              </span>
              <div className="text-6xl my-3">🌟</div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-2 font-fun">
                المُسْتَوَى {(newRewardModal.item as { level: number })?.level}
              </h3>
              <p className="text-gray-600 mb-5 text-base">
                أَنْتَ بَطَلٌ خَارِقٌ وَمُبْدِعٌ فِي الأَشْكَالِ الهَنْدَسِيَّةِ!
              </p>
            </div>
          )}

          <button
            onClick={closeRewardModal}
            className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-bold text-xl rounded-2xl shadow-lg shadow-orange-300/40 flex items-center justify-center gap-2 transform active:scale-95 transition-transform"
          >
            <Check className="w-6 h-6" />
            <span>رَائِعٌ جِدًّا! اسْتَمِرّ</span>
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
