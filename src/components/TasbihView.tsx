import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Volume2, VolumeX, Plus, RefreshCw, Bookmark, AlertCircle, Sparkles } from 'lucide-react';
import { Language, DhikrItem } from '../types';

interface TasbihViewProps {
  language: Language;
}

const defaultDhikrs = (lang: Language): DhikrItem[] => [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ ٱللَّهِ',
    transliterationBn: 'সুবহানাল্লাহ',
    transliterationEn: 'Subhanallah',
    meaningBn: 'আল্লাহ অতি পবিত্র ও মহিমান্বিত',
    meaningEn: 'Glory be to Allah',
    count: 0,
    target: 33
  },
  {
    id: 'alhamdulillah',
    arabic: 'ٱلْحَمْدُ لِلَّهِ',
    transliterationBn: 'আলহামদুলিল্লাহ',
    transliterationEn: 'Alhamdulillah',
    meaningBn: 'সমস্ত প্রশংসা একমাত্র আল্লাহর জন্য',
    meaningEn: 'Praise be to Allah',
    count: 0,
    target: 33
  },
  {
    id: 'allahuakbar',
    arabic: 'ٱللَّهُ أَكْبَرُ',
    transliterationBn: 'আল্লাহু আকবার',
    transliterationEn: 'Allahu Akbar',
    meaningBn: 'আল্লাহ সর্বশক্তিমান ও সবচেয়ে মহান',
    meaningEn: 'Allah is the Greatest',
    count: 0,
    target: 34
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ ٱللَّهَ',
    transliterationBn: 'আস্তাগফিরুল্লাহ',
    transliterationEn: 'Astaghfirullah',
    meaningBn: 'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি',
    meaningEn: 'I seek forgiveness from Allah',
    count: 0,
    target: 100
  },
  {
    id: 'la_ilaha_illallah',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّهُ',
    transliterationBn: 'লা ইলাহা ইল্লাল্লাহু',
    transliterationEn: 'La ilaha illallah',
    meaningBn: 'আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই',
    meaningEn: 'There is no god but Allah',
    count: 0,
    target: 100
  },
  {
    id: 'subhanallahi_wa_bihamdihi',
    arabic: 'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ',
    transliterationBn: 'সুবহানাল্লাহি ওয়া বিহামদিহি',
    transliterationEn: 'Subhanallahi wa bihamdihi',
    meaningBn: 'আল্লাহর পবিত্রতা ঘোষণা করছি তাঁর প্রশংসার সাথে',
    meaningEn: 'Glory be to Allah and His praise',
    count: 0,
    target: 100
  }
];

export default function TasbihView({ language }: TasbihViewProps) {
  const [dhikrs, setDhikrs] = useState<DhikrItem[]>(() => {
    const saved = localStorage.getItem('deen_tasbih_items');
    return saved ? JSON.parse(saved) : defaultDhikrs(language);
  });
  
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [vibrationEnabled, setVibrationEnabled] = useState<boolean>(true);
  
  const activeDhikr = dhikrs[currentIndex] || dhikrs[0];

  useEffect(() => {
    localStorage.setItem('deen_tasbih_items', JSON.stringify(dhikrs));
  }, [dhikrs]);

  // Sync translation when language change but keep counts
  useEffect(() => {
    setDhikrs(prev => {
      const fresh = defaultDhikrs(language);
      return prev.map(p => {
        const matchingFresh = fresh.find(f => f.id === p.id);
        if (matchingFresh) {
          return {
            ...p,
            transliterationBn: matchingFresh.transliterationBn,
            transliterationEn: matchingFresh.transliterationEn,
            meaningBn: matchingFresh.meaningBn,
            meaningEn: matchingFresh.meaningEn,
          };
        }
        return p;
      });
    });
  }, [language]);

  // Play synthetic audio click fully offline using Web Audio API (Oscillator)
  const playClickSound = (isTargetReached: boolean = false) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (isTargetReached) {
        // High pitched double chime for completing target
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else {
        // Subtle crisp tactile click
        osc.type = 'sine';
        osc.frequency.setValueAtTime(450, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      }
    } catch (e) {
      console.warn("Audio Context failed to play sound offline", e);
    }
  };

  const triggerVibe = (isTargetReached: boolean = false) => {
    if (!vibrationEnabled) return;
    if (navigator.vibrate) {
      if (isTargetReached) {
        navigator.vibrate([100, 50, 100]); // double pulse
      } else {
        navigator.vibrate(20); // short tap
      }
    }
  };

  const handleIncrement = () => {
    const updated = [...dhikrs];
    const item = updated[currentIndex];
    
    const newCount = item.count + 1;
    const reachedTarget = newCount === item.target;
    
    item.count = newCount;
    setDhikrs(updated);
    
    playClickSound(reachedTarget);
    triggerVibe(reachedTarget);
  };

  const handleReset = () => {
    const updated = [...dhikrs];
    updated[currentIndex].count = 0;
    setDhikrs(updated);
    setShowResetConfirm(false);
    playClickSound(true);
  };

  const handleSetTarget = (targetVal: number) => {
    const updated = [...dhikrs];
    updated[currentIndex].target = targetVal;
    setDhikrs(updated);
  };

  // Mathematical circular percentage for SVG progress
  const percentage = Math.min((activeDhikr.count / activeDhikr.target) * 100, 100);
  const strokeDashoffset = 280 - (280 * percentage) / 100;

  return (
    <div id="tasbih-container" className="flex flex-col items-center justify-between min-h-[75vh] w-full max-w-lg mx-auto p-4 sm:p-6 bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-100 dark:border-zinc-900 shadow-xl transition-all duration-300">
      
      {/* HEADER SECTION: Dhikr Selector & Global sound toggles */}
      <div className="w-full flex items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-500 animate-pulse" />
          <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
            {language === 'bn' ? 'ডিজিটাল তাসবিহ্' : 'Digital Tasbih'}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            id="vibe-toggle-btn"
            onClick={() => setVibrationEnabled(!vibrationEnabled)}
            className={`p-2 rounded-xl transition-all duration-200 ${vibrationEnabled ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-zinc-50 text-zinc-400 dark:bg-zinc-900/60 dark:text-zinc-600'}`}
            title={language === 'bn' ? 'স্পন্দন অন/অফ' : 'Toggle Vibration'}
          >
            <RefreshCw className={`w-4 h-4 ${vibrationEnabled ? 'animate-spin-slow' : ''}`} />
          </button>
          <button
            id="sound-toggle-btn"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl transition-all duration-200 ${soundEnabled ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-zinc-50 text-zinc-400 dark:bg-zinc-900/60 dark:text-zinc-600'}`}
            title={language === 'bn' ? 'শব্দ অন/অফ' : 'Toggle Sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* DHIKR CAROUSEL LIST */}
      <div className="w-full my-4">
        <label className="block text-xs font-semibold text-zinc-400 dark:text-zinc-500 mb-2 uppercase tracking-wider font-mono">
          {language === 'bn' ? 'জিকির নির্বাচন করুন' : 'Select Dhikr'}
        </label>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
          {dhikrs.map((item, idx) => (
            <button
              id={`dhikr-select-${item.id}`}
              key={item.id}
              onClick={() => setCurrentIndex(idx)}
              className={`px-4 py-3 rounded-2xl border text-left snap-start shrink-0 min-w-[150px] transition-all duration-300 ${idx === currentIndex ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100 shadow-md scale-[1.02]' : 'border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/70'}`}
            >
              <div className="text-right text-xs font-arabic text-emerald-600 dark:text-emerald-400 font-bold tracking-wide mb-1 leading-none">{item.arabic}</div>
              <div className="font-bold text-sm truncate font-sans">{language === 'bn' ? item.transliterationBn : item.transliterationEn}</div>
              <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 flex justify-between items-center">
                <span>{language === 'bn' ? 'লক্ষ্য:' : 'Goal:'} {item.target}</span>
                <span className="font-mono bg-zinc-200/50 dark:bg-zinc-800/60 px-1.5 py-0.5 rounded-md font-bold text-zinc-700 dark:text-zinc-300">{item.count}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* CENTRAL ACTIVE DHIKR DISPLAY */}
      <div className="w-full text-center flex flex-col items-center justify-center my-2">
        <motion.div
          key={activeDhikr.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2 max-w-xs"
        >
          <div className="text-3xl sm:text-4xl font-semibold font-arabic text-emerald-600 dark:text-emerald-400 tracking-wide select-none">
            {activeDhikr.arabic}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100 font-sans leading-snug">
            {language === 'bn' ? activeDhikr.transliterationBn : activeDhikr.transliterationEn}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 italic px-4 font-sans line-clamp-2">
            {language === 'bn' ? activeDhikr.meaningBn : activeDhikr.meaningEn}
          </p>
        </motion.div>
      </div>

      {/* COUNTER BUTTON - BIG CRITICAL INTERACTIVE ELEMENT */}
      <div className="relative my-4 flex items-center justify-center">
        {/* Animated outer ring */}
        <div className="absolute w-[240px] h-[240px] rounded-full bg-zinc-50/50 dark:bg-zinc-900/30 border border-zinc-100/50 dark:border-zinc-900/50 pointer-events-none" />
        
        {/* Circular dynamic progress ring */}
        <svg className="absolute w-[220px] h-[220px] rotate-[-90deg] pointer-events-none z-10" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="44"
            className="stroke-zinc-100 dark:stroke-zinc-900"
            strokeWidth="3.5"
            fill="transparent"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="44"
            className="stroke-emerald-500 dark:stroke-emerald-600"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray="276.4"
            animate={{ strokeDashoffset: 276.4 - (276.4 * percentage) / 100 }}
            transition={{ type: 'spring', stiffness: 50, damping: 12 }}
          />
        </svg>

        {/* Giant tap button */}
        <motion.button
          id="giant-tasbih-clicker"
          onClick={handleIncrement}
          whileTap={{ scale: 0.94 }}
          className="relative w-[184px] h-[184px] rounded-full bg-zinc-50 dark:bg-zinc-900 flex flex-col items-center justify-center border-4 border-white dark:border-zinc-950 shadow-inner hover:bg-zinc-100/40 dark:hover:bg-zinc-900/90 transition-colors duration-200 cursor-pointer select-none z-20 group"
        >
          {/* Inner ambient light glow */}
          <div className="absolute inset-2 rounded-full bg-white dark:bg-zinc-950/60 shadow-lg dark:shadow-emerald-950/10 flex flex-col items-center justify-center border border-zinc-100/50 dark:border-zinc-800/20 group-active:scale-95 transition-transform" />
          
          <div className="relative z-30 flex flex-col items-center justify-center">
            {/* Display Big Count */}
            <span className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono tracking-tight">
              {language === 'bn' ? activeDhikr.count.toLocaleString('bn-BD') : activeDhikr.count}
            </span>
            {/* Target reminder */}
            <span className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mt-1 font-sans">
              {language === 'bn' ? `টার্গেট: ${activeDhikr.target}` : `Target: ${activeDhikr.target}`}
            </span>
          </div>
        </motion.button>
      </div>

      {/* BOTTOM CONTROLS & TARGET PRESETS */}
      <div className="w-full flex flex-col gap-3">
        {/* Goal adjustment presets */}
        <div className="flex items-center justify-center gap-1.5 bg-zinc-50 dark:bg-zinc-900/40 p-1.5 rounded-2xl border border-zinc-100 dark:border-zinc-900">
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 pl-2 pr-1 font-sans">
            {language === 'bn' ? 'টার্গেট:' : 'Goal:'}
          </span>
          {[33, 99, 100].map((goalVal) => (
            <button
              id={`preset-target-${goalVal}`}
              key={goalVal}
              onClick={() => handleSetTarget(goalVal)}
              className={`flex-1 py-1.5 rounded-xl font-bold font-mono text-xs transition-all duration-200 ${activeDhikr.target === goalVal ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'}`}
            >
              {language === 'bn' ? goalVal.toLocaleString('bn-BD') : goalVal}
            </button>
          ))}
          {/* Custom +1 preset option */}
          <button
            id="custom-target-plus-33"
            onClick={() => handleSetTarget(activeDhikr.target + 33)}
            className="p-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
            title={language === 'bn' ? '+৩৩ যোগ করুন' : 'Add +33'}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Reset Actions and Confirmation panels */}
        <div className="w-full relative min-h-[44px]">
          <AnimatePresence mode="wait">
            {!showResetConfirm ? (
              <motion.button
                id="reset-tasbih-count-trigger"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowResetConfirm(true)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-red-50/40 dark:hover:bg-red-950/10 text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 border border-zinc-100 dark:border-zinc-900/60 transition-all duration-300 cursor-pointer font-bold font-sans text-xs sm:text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{language === 'bn' ? 'কাউন্টার রিসেট করুন' : 'Reset Counter'}</span>
              </motion.button>
            ) : (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center gap-2 bg-red-50/50 dark:bg-red-950/20 p-2 rounded-2xl border border-red-100 dark:border-red-900/30"
              >
                <div className="flex-1 text-left pl-2 flex items-center gap-1.5 text-red-700 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="text-[11px] font-bold font-sans leading-none">
                    {language === 'bn' ? 'রিসেট নিশ্চিত?' : 'Confirm reset?'}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button
                    id="confirm-reset-tasbih-yes"
                    onClick={handleReset}
                    className="px-3 py-1.5 bg-red-600 text-white font-bold font-sans text-xs rounded-xl hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    {language === 'bn' ? 'হ্যাঁ' : 'Yes'}
                  </button>
                  <button
                    id="confirm-reset-tasbih-no"
                    onClick={() => setShowResetConfirm(false)}
                    className="px-3 py-1.5 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold font-sans text-xs rounded-xl hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                  >
                    {language === 'bn' ? 'না' : 'No'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
