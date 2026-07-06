import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Clock, BookOpen, Compass, RefreshCw, Heart, Calendar, ArrowRight, Sparkles, MapPin, CheckCircle, ShieldAlert } from 'lucide-react';
import { Language, District, PrayerTime } from '../types';
import { calculatePrayerTimes, getHijriDate, toBanglaNumber, formatTo12Hour } from '../data/prayers';
import { hadiths } from '../data/hadiths';
import { duas } from '../data/duas';

interface DashboardProps {
  language: Language;
  selectedDistrict: District;
  onNavigate: (tabId: 'home' | 'quran' | 'prayer' | 'tasbih' | 'qibla' | 'hadith_dua') => void;
}

export default function Dashboard({ language, selectedDistrict, onNavigate }: DashboardProps) {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [currentPrayer, setCurrentPrayer] = useState<{ name: string; time: string; id: string } | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; countdown: string } | null>(null);
  
  // Zikr of the day state - mini persistent counter right on homepage! Very engaging and fully offline
  const [dailyZikrCount, setDailyZikrCount] = useState<number>(() => {
    const saved = localStorage.getItem('deen_daily_zikr_count');
    return saved ? parseInt(saved) : 0;
  });

  // Ticking time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('deen_daily_zikr_count', dailyZikrCount.toString());
  }, [dailyZikrCount]);

  // Recalculate prayer times
  useEffect(() => {
    const times = calculatePrayerTimes(currentDate, selectedDistrict);
    setPrayerTimes(times);

    const nowHours = currentDate.getHours();
    const nowMins = currentDate.getMinutes();
    const nowSecs = currentDate.getSeconds();
    const nowInMins = nowHours * 60 + nowMins + nowSecs / 60;

    const prayerMinutes = times.map(p => {
      const [h, m] = p.time24.split(':').map(Number);
      return { id: p.id, nameBn: p.nameBn, nameEn: p.nameEn, mins: h * 60 + m, timeStr: p.time };
    });

    prayerMinutes.sort((a, b) => a.mins - b.mins);

    let activeIdx = 0;
    let nextIdx = 0;

    const fMins = prayerMinutes.find(p => p.id === 'fajr')?.mins ?? 300;
    const sMins = prayerMinutes.find(p => p.id === 'sunrise')?.mins ?? 360;
    const dMins = prayerMinutes.find(p => p.id === 'dhuhr')?.mins ?? 720;
    const aMins = prayerMinutes.find(p => p.id === 'asr')?.mins ?? 960;
    const mMins = prayerMinutes.find(p => p.id === 'maghrib')?.mins ?? 1100;
    const iMins = prayerMinutes.find(p => p.id === 'isha')?.mins ?? 1200;

    if (nowInMins >= fMins && nowInMins < sMins) {
      activeIdx = prayerMinutes.findIndex(p => p.id === 'fajr');
      nextIdx = prayerMinutes.findIndex(p => p.id === 'sunrise');
    } else if (nowInMins >= sMins && nowInMins < dMins) {
      activeIdx = prayerMinutes.findIndex(p => p.id === 'sunrise');
      nextIdx = prayerMinutes.findIndex(p => p.id === 'dhuhr');
    } else if (nowInMins >= dMins && nowInMins < aMins) {
      activeIdx = prayerMinutes.findIndex(p => p.id === 'dhuhr');
      nextIdx = prayerMinutes.findIndex(p => p.id === 'asr');
    } else if (nowInMins >= aMins && nowInMins < mMins) {
      activeIdx = prayerMinutes.findIndex(p => p.id === 'asr');
      nextIdx = prayerMinutes.findIndex(p => p.id === 'maghrib');
    } else if (nowInMins >= mMins && nowInMins < iMins) {
      activeIdx = prayerMinutes.findIndex(p => p.id === 'maghrib');
      nextIdx = prayerMinutes.findIndex(p => p.id === 'isha');
    } else {
      activeIdx = prayerMinutes.findIndex(p => p.id === 'isha');
      nextIdx = prayerMinutes.findIndex(p => p.id === 'fajr');
    }

    const currentP = prayerMinutes[activeIdx];
    if (currentP) {
      setCurrentPrayer({
        id: currentP.id,
        name: language === 'bn' ? currentP.nameBn : currentP.nameEn,
        time: currentP.timeStr
      });
    }

    const nextP = prayerMinutes[nextIdx];
    if (nextP) {
      let diffMins = nextP.mins - nowInMins;
      if (diffMins < 0) diffMins += 1440; // Tomorrow
      const hoursLeft = Math.floor(diffMins / 60);
      const minsLeft = Math.floor(diffMins % 60);
      const secsLeft = Math.floor((diffMins * 60) % 60);

      let countdownStr = '';
      if (language === 'bn') {
        countdownStr = `${toBanglaNumber(hoursLeft)} ঘণ্টা ${toBanglaNumber(minsLeft)} মি.`;
      } else {
        countdownStr = `${hoursLeft}h ${minsLeft}m`;
      }

      setNextPrayer({
        name: language === 'bn' ? nextP.nameBn : nextP.nameEn,
        time: nextP.timeStr,
        countdown: countdownStr
      });
    }

  }, [currentDate, selectedDistrict, language]);

  // Deterministic "Hadith of the Day" based on day of month
  const dailyHadith = useMemo(() => {
    const day = currentDate.getDate();
    const idx = (day - 1) % hadiths.length;
    return hadiths[idx] || hadiths[0];
  }, [currentDate]);

  // Deterministic "Zikr/Dua of the Day"
  const dailyDua = useMemo(() => {
    const day = currentDate.getDate();
    const idx = (day + 2) % duas.length;
    return duas[idx] || duas[0];
  }, [currentDate]);

  const hijri = getHijriDate(currentDate);

  // Dynamic greetings based on hour of day
  const getIslamicGreeting = (): string => {
    const hours = currentDate.getHours();
    if (hours >= 4 && hours < 11) {
      return language === 'bn' ? 'আস-সালামু আলাইকুম, শুভ সকাল' : 'Assalamu Alaikum, Good Morning';
    } else if (hours >= 11 && hours < 16) {
      return language === 'bn' ? 'আস-সালামু আলাইকুম, শুভ দুপুর' : 'Assalamu Alaikum, Good Afternoon';
    } else if (hours >= 16 && hours < 19) {
      return language === 'bn' ? 'আস-সালামু আলাইকুম, শুভ বিকেল' : 'Assalamu Alaikum, Good Evening';
    } else {
      return language === 'bn' ? 'আস-সালামু আলাইকুম, শুভ রাত্রি' : 'Assalamu Alaikum, Good Night';
    }
  };

  const formattedGregorianDate = language === 'bn'
    ? currentDate.toLocaleDateString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    : currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const hijriDateStr = language === 'bn'
    ? `${toBanglaNumber(hijri.day)} ${hijri.monthBn}, ${toBanglaNumber(hijri.year)} হিজরি`
    : `${hijri.day} ${hijri.monthEn}, ${hijri.year} AH`;

  const handleZikrTap = () => {
    setDailyZikrCount(prev => prev + 1);
    // Simple haptic-vibe feedback simulation
    if (navigator.vibrate) navigator.vibrate(15);
  };

  return (
    <div id="dashboard-container" className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* 1. GREETINGS & METEOROLOGICAL ISLAMIC DATE PROFILE */}
      <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Aesthetic background mesh */}
        <div className="absolute right-0 top-0 -translate-y-4 translate-x-4 w-40 h-40 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />

        <div className="space-y-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-sans">
              {language === 'bn' ? 'পবিত্র ইসলামি জীবন' : 'Islamic Way of Life'}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 font-sans tracking-tight">
              {getIslamicGreeting()}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans">
              {language === 'bn'
                ? `আজকের দিনটি আল্লাহর ইবাদতে বরকতময় হোক।`
                : `May your day be blessed with the worship of Allah.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 font-sans bg-zinc-50 dark:bg-zinc-900/60 px-2.5 py-1 rounded-xl border border-zinc-100/50 dark:border-zinc-800/40">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>{hijriDateStr}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 font-sans bg-zinc-50 dark:bg-zinc-900/60 px-2.5 py-1 rounded-xl border border-zinc-100/50 dark:border-zinc-800/40">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'bn' ? selectedDistrict.nameBn : selectedDistrict.nameEn}</span>
            </div>
          </div>
        </div>

        {/* Dynamic ticking analog clock style container */}
        <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/30 dark:border-emerald-900/40 rounded-2xl px-6 py-4 flex flex-col items-center justify-center shrink-0 min-w-[140px] text-center">
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1 font-sans">
            {language === 'bn' ? 'ঢাকা সময়' : 'Local Time'}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-emerald-400 font-mono tracking-tight leading-none">
            {language === 'bn' 
              ? currentDate.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })
              : currentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
          </span>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono mt-1 leading-none">
            {language === 'bn' 
              ? currentDate.toLocaleTimeString('bn-BD', { second: '2-digit' })
              : currentDate.toLocaleTimeString('en-US', { second: '2-digit' })}
          </span>
        </div>
      </div>

      {/* 2. PRAYER TIMES SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Active prayer card */}
        {currentPrayer && (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-sans">
                {language === 'bn' ? 'চলমান ওয়াক্ত' : 'Current Salah'}
              </span>
              <h3 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50 font-sans">
                {currentPrayer.name} • {currentPrayer.time}
              </h3>
            </div>
          </div>
        )}

        {/* Next prayer countdown card */}
        {nextPrayer && (
          <div className="bg-emerald-600 text-white rounded-3xl p-5 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 animate-spin-slow" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-semibold text-emerald-200 uppercase tracking-widest font-sans">
                  {language === 'bn' ? 'পরবর্তী ওয়াক্ত' : 'Next Salah'}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-sans">
                  {nextPrayer.name} • {nextPrayer.time}
                </h3>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="block text-[8px] font-bold text-emerald-200 uppercase tracking-widest font-sans">
                {language === 'bn' ? 'সময় বাকী' : 'Time Left'}
              </span>
              <span className="font-extrabold font-mono text-sm sm:text-base">
                {nextPrayer.countdown}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 3. TACTILE QUICK ACCESS MODULE SLOTS */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans border-b border-zinc-100 dark:border-zinc-900 pb-2">
          {language === 'bn' ? 'সহজ ফিচারসমূহ' : 'Quick Navigation'}
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {/* Al Quran */}
          <button
            id="nav-shortcut-quran"
            onClick={() => onNavigate('quran')}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 hover:border-emerald-200 hover:shadow-md transition-all duration-300 text-center cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">
              {language === 'bn' ? 'আল-কুরআন' : 'Al-Quran'}
            </span>
          </button>

          {/* Prayer Times */}
          <button
            id="nav-shortcut-prayer"
            onClick={() => onNavigate('prayer')}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 hover:border-emerald-200 hover:shadow-md transition-all duration-300 text-center cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">
              {language === 'bn' ? 'নামাজের সময়' : 'Salah Times'}
            </span>
          </button>

          {/* Tasbih Counter */}
          <button
            id="nav-shortcut-tasbih"
            onClick={() => onNavigate('tasbih')}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 hover:border-emerald-200 hover:shadow-md transition-all duration-300 text-center cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <RefreshCw className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">
              {language === 'bn' ? 'তাসবিহ্' : 'Tasbih'}
            </span>
          </button>

          {/* Qibla Direction */}
          <button
            id="nav-shortcut-qibla"
            onClick={() => onNavigate('qibla')}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 hover:border-emerald-200 hover:shadow-md transition-all duration-300 text-center cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">
              {language === 'bn' ? 'কিবলা' : 'Qibla'}
            </span>
          </button>

          {/* Hadith & Dua */}
          <button
            id="nav-shortcut-hadith-dua"
            onClick={() => onNavigate('hadith_dua')}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 hover:border-emerald-200 hover:shadow-md transition-all duration-300 text-center cursor-pointer col-span-2 sm:col-span-1 group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Heart className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">
              {language === 'bn' ? 'হাদিস ও দোয়া' : 'Hadith & Dua'}
            </span>
          </button>
        </div>
      </div>

      {/* 4. HOME ACTIVE DYNAMIC ZIKR OF THE DAY */}
      <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-50 dark:border-zinc-900/40 pb-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h4 className="text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-sans">
              {language === 'bn' ? 'আজকের জিকির ও দোয়া' : 'Zikr of the Day'}
            </h4>
          </div>
          <button
            id="reset-daily-zikr-count"
            onClick={() => setDailyZikrCount(0)}
            className="text-[10px] font-bold text-zinc-400 hover:text-red-500 font-sans"
          >
            {language === 'bn' ? 'কাউন্টার রিসেট' : 'Reset'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 flex-1 text-center sm:text-left">
            <div className="text-2xl font-bold font-arabic text-emerald-600 dark:text-emerald-400">{dailyDua.arabic}</div>
            <h5 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 font-sans">
              {language === 'bn' ? dailyDua.titleBn : dailyDua.titleEn}
            </h5>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
              {language === 'bn' ? dailyDua.translationBn : dailyDua.translationEn}
            </p>
          </div>

          {/* Rapid Tapper Widget */}
          <button
            id="home-zikr-tapper"
            onClick={handleZikrTap}
            className="relative w-24 h-24 rounded-full bg-emerald-50 hover:bg-emerald-100/80 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 border border-emerald-100/50 dark:border-emerald-900 flex flex-col items-center justify-center shrink-0 cursor-pointer select-none transition-colors duration-200 active:scale-95 group"
          >
            <span className="text-[8px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-sans leading-none group-hover:scale-105 transition-transform">
              {language === 'bn' ? 'জিকির করুন' : 'Tap to Zikr'}
            </span>
            <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono mt-0.5">
              {language === 'bn' ? dailyZikrCount.toLocaleString('bn-BD') : dailyZikrCount}
            </span>
          </button>
        </div>
      </div>

      {/* 5. HADITH OF THE DAY CARD */}
      <div className="bg-zinc-50 dark:bg-zinc-900/20 border border-zinc-100/50 dark:border-zinc-900/60 rounded-3xl p-5 sm:p-6 shadow-inner space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-emerald-600" />
            <h4 className="text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-sans">
              {language === 'bn' ? 'আজকের হাদীস' : 'Hadith of the Day'}
            </h4>
          </div>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-sans font-bold">
            {language === 'bn' ? dailyHadith.sourceBn : dailyHadith.sourceEn}
          </span>
        </div>

        <blockquote className="space-y-1 pt-1">
          <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 font-sans leading-relaxed">
            “{language === 'bn' ? dailyHadith.textBn : dailyHadith.textEn}”
          </p>
          <cite className="block text-[10px] text-zinc-400 dark:text-zinc-500 italic font-sans not-italic pt-1">
            — {language === 'bn' ? dailyHadith.narratorBn : dailyHadith.narratorEn}
          </cite>
        </blockquote>
      </div>

    </div>
  );
}
