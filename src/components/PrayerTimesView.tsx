import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, MapPin, Search, ArrowRight, ShieldAlert, CheckCircle, CalendarDays } from 'lucide-react';
import { Language, District, PrayerTime } from '../types';
import { districts, divisions } from '../data/districts';
import { calculatePrayerTimes, formatTo12Hour, toBanglaNumber, getHijriDate } from '../data/prayers';

interface PrayerTimesViewProps {
  language: Language;
  selectedDistrict: District;
  onDistrictChange: (district: District) => void;
}

export default function PrayerTimesView({
  language,
  selectedDistrict,
  onDistrictChange,
}: PrayerTimesViewProps) {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showDistrictModal, setShowDistrictModal] = useState<boolean>(false);
  const [activeDivision, setActiveDivision] = useState<string>('all');
  
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [nextPrayer, setNextPrayer] = useState<{ id: string; name: string; time: string; countdown: string } | null>(null);
  const [currentPrayerId, setCurrentPrayerId] = useState<string>('');

  // Ticking clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Recalculate prayer times whenever date or district changes
  useEffect(() => {
    const times = calculatePrayerTimes(currentDate, selectedDistrict);
    setPrayerTimes(times);
    
    // Find active and next prayer
    // Convert current time to minutes from midnight
    const nowHours = currentDate.getHours();
    const nowMins = currentDate.getMinutes();
    const nowSecs = currentDate.getSeconds();
    const nowInMins = nowHours * 60 + nowMins + nowSecs / 60;
    
    // Core prayers: fajr, sunrise, dhuhr, asr, maghrib, isha
    const prayerMinutes = times.map(p => {
      const [h, m] = p.time24.split(':').map(Number);
      return { id: p.id, nameBn: p.nameBn, nameEn: p.nameEn, mins: h * 60 + m, timeStr: p.time };
    });

    // Sort chronologically
    prayerMinutes.sort((a, b) => a.mins - b.mins);

    let activeId = '';
    let nextIdx = 0;

    const fMins = prayerMinutes.find(p => p.id === 'fajr')?.mins ?? 300;
    const sMins = prayerMinutes.find(p => p.id === 'sunrise')?.mins ?? 360;
    const dMins = prayerMinutes.find(p => p.id === 'dhuhr')?.mins ?? 720;
    const aMins = prayerMinutes.find(p => p.id === 'asr')?.mins ?? 960;
    const mMins = prayerMinutes.find(p => p.id === 'maghrib')?.mins ?? 1100;
    const iMins = prayerMinutes.find(p => p.id === 'isha')?.mins ?? 1200;

    // Determine current active prayer
    if (nowInMins >= fMins && nowInMins < sMins) {
      activeId = 'fajr';
      nextIdx = prayerMinutes.findIndex(p => p.id === 'sunrise');
    } else if (nowInMins >= sMins && nowInMins < dMins) {
      activeId = 'sunrise'; // Sunrise period / Ishraq
      nextIdx = prayerMinutes.findIndex(p => p.id === 'dhuhr');
    } else if (nowInMins >= dMins && nowInMins < aMins) {
      activeId = 'dhuhr';
      nextIdx = prayerMinutes.findIndex(p => p.id === 'asr');
    } else if (nowInMins >= aMins && nowInMins < mMins) {
      activeId = 'asr';
      nextIdx = prayerMinutes.findIndex(p => p.id === 'maghrib');
    } else if (nowInMins >= mMins && nowInMins < iMins) {
      activeId = 'maghrib';
      nextIdx = prayerMinutes.findIndex(p => p.id === 'isha');
    } else {
      activeId = 'isha';
      nextIdx = prayerMinutes.findIndex(p => p.id === 'fajr');
    }

    setCurrentPrayerId(activeId);

    // Calculate countdown
    const nextP = prayerMinutes[nextIdx];
    if (nextP) {
      let diffMins = nextP.mins - nowInMins;
      if (diffMins < 0) {
        // Next prayer is Fajr tomorrow
        diffMins += 1440;
      }
      
      const hoursLeft = Math.floor(diffMins / 60);
      const minsLeft = Math.floor(diffMins % 60);
      const secsLeft = Math.floor((diffMins * 60) % 60);
      
      let countdownStr = '';
      if (language === 'bn') {
        countdownStr = `${toBanglaNumber(hoursLeft)} ঘণ্টা ${toBanglaNumber(minsLeft)} মিনিট ${toBanglaNumber(secsLeft)} সেকেন্ড`;
      } else {
        countdownStr = `${hoursLeft}h ${minsLeft}m ${secsLeft}s`;
      }

      setNextPrayer({
        id: nextP.id,
        name: language === 'bn' ? nextP.nameBn : nextP.nameEn,
        time: nextP.timeStr,
        countdown: countdownStr
      });
    }

  }, [currentDate, selectedDistrict, language]);

  // Handle Search & Filter of districts
  const filteredDistricts = districts.filter(d => {
    const matchesSearch = d.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.nameBn.includes(searchQuery);
    const matchesDivision = activeDivision === 'all' || d.division === activeDivision;
    return matchesSearch && matchesDivision;
  });

  const hijri = getHijriDate(currentDate);

  const formattedGregorianDate = language === 'bn'
    ? currentDate.toLocaleDateString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    : currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const hijriDateStr = language === 'bn'
    ? `${toBanglaNumber(hijri.day)} ${hijri.monthBn}, ${toBanglaNumber(hijri.year)} হিজরি`
    : `${hijri.day} ${hijri.monthEn}, ${hijri.year} AH`;

  return (
    <div id="prayer-times-container" className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* CLOCK & SUMMARY BAR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Dynamic Ticking Time */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 shadow-sm flex items-center justify-between gap-4 transition-all">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
              {language === 'bn' ? 'বর্তমান সময়' : 'Current Time'}
            </span>
            <h3 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 font-mono tracking-tight flex items-baseline">
              {language === 'bn' 
                ? currentDate.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                : currentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Clock className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        {/* Dynamic Hijri & Gregorian Calendar Dates */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 shadow-sm flex items-center justify-between gap-4 transition-all">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
              {language === 'bn' ? 'ইসলামিক ও সাধারণ তারিখ' : 'Islamic & Gregorian Date'}
            </span>
            <div className="text-sm font-bold text-zinc-800 dark:text-zinc-200 font-sans">{hijriDateStr}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 font-sans">{formattedGregorianDate}</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CalendarDays className="w-6 h-6" />
          </div>
        </div>

        {/* Selected Location Selector */}
        <button
          id="trigger-district-modal"
          onClick={() => setShowDistrictModal(true)}
          className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 hover:border-emerald-200 dark:hover:border-emerald-900/60 rounded-3xl p-5 shadow-sm flex items-center justify-between text-left transition-all duration-300 group cursor-pointer"
        >
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
              {language === 'bn' ? 'আপনার জেলা' : 'Selected District'}
            </span>
            <h4 className="text-xl font-extrabold text-zinc-900 dark:text-emerald-400 font-sans flex items-center gap-1.5">
              <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
              <span>{language === 'bn' ? selectedDistrict.nameBn : selectedDistrict.nameEn}</span>
            </h4>
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-sans">
              {language === 'bn' ? 'পরিবর্তন করতে এখানে ক্লিক করুন' : 'Click to change location'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-900 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/40 text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 flex items-center justify-center transition-colors">
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      </div>

      {/* NEXT PRAYER COUNTDOWN CARD */}
      {nextPrayer && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 shadow-lg border border-emerald-500/10">
          {/* Ambient graphics */}
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-48 h-48 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-100/85 font-sans">
                {language === 'bn' ? 'পরবর্তী ওয়াক্তের কাউন্টডাউন' : 'Next Prayer Countdown'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight">
                {nextPrayer.name} • {nextPrayer.time}
              </h2>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 text-center md:text-right shrink-0">
              <span className="block text-[10px] font-bold text-emerald-200 uppercase tracking-widest mb-1 font-sans">
                {language === 'bn' ? 'আর সময় বাকী আছে' : 'Remaining Time'}
              </span>
              <span className="text-lg sm:text-xl font-extrabold font-mono tracking-tight">
                {nextPrayer.countdown}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* DAILY PRAYERS TIMETABLE GRID */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-2">
          <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
            {language === 'bn' ? 'সালাতের সময়সূচি' : 'Salah Timetable'}
          </h3>
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-sans">
            {language === 'bn' ? '*ইসলামিক ফাউন্ডেশন বাংলাদেশ অনুযায়ী' : '*According to Islamic Foundation Bangladesh'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {prayerTimes.map((prayer) => {
            const isActive = prayer.id === currentPrayerId;
            const isSunrise = prayer.id === 'sunrise';
            const isIshraq = prayer.id === 'ishraq';
            
            return (
              <motion.div
                id={`prayer-card-${prayer.id}`}
                key={prayer.id}
                whileHover={{ y: -2 }}
                className={`p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isActive
                    ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10 shadow-md ring-1 ring-emerald-500/20'
                    : isSunrise || isIshraq
                    ? 'border-zinc-100 dark:border-zinc-900/60 bg-zinc-50/50 dark:bg-zinc-900/10'
                    : 'border-zinc-100 dark:border-zinc-900/60 bg-white dark:bg-zinc-950'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 right-0 bg-emerald-500 text-white px-3 py-1 rounded-bl-xl text-[10px] font-extrabold uppercase tracking-widest font-sans flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>{language === 'bn' ? 'চলমান' : 'Active'}</span>
                  </div>
                )}
                
                <div className="flex flex-col justify-between h-full gap-3">
                  <div className="space-y-0.5">
                    <span className="block text-xs font-semibold text-zinc-400 dark:text-zinc-500 font-sans">
                      {prayer.id.toUpperCase()}
                    </span>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-sans">
                      {language === 'bn' ? prayer.nameBn : prayer.nameEn}
                    </h4>
                  </div>
                  <div className="text-2xl font-extrabold text-zinc-900 dark:text-emerald-400 font-mono tracking-tight">
                    {formatTo12Hour(prayer.time24, language)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* EXTRA STUFF & SEHRI/IFTAR WARNING CARD */}
      <div className="bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 p-4 rounded-3xl flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h5 className="text-xs font-extrabold text-amber-800 dark:text-amber-400 uppercase tracking-wider font-sans">
            {language === 'bn' ? 'সতর্কতা ও গুরুত্ব' : 'Advisory Note'}
          </h5>
          <p className="text-[11px] leading-relaxed text-amber-700/90 dark:text-amber-400/80 font-sans">
            {language === 'bn'
              ? 'এখানে দেখানো সময়সূচি আনুমানিক। সাহরী ও ইফতারের সতর্কতা অবলম্বন করতে ইসলামিক ফাউন্ডেশন বাংলাদেশ নির্ধারিত লাল সংকেত বা স্থানীয় মসজিদের আজানকে প্রাধান্য দিন। সূর্যোদয়ের সময় সব ধরনের সালাত আদায় করা হারাম বা নিষিদ্ধ।'
              : 'The timetable shown is calculated offline. For Sehri and Iftar, please follow local masjid announcements and Azan. Performing any salah during Sunrise is strictly prohibited.'}
          </p>
        </div>
      </div>

      {/* SEARCHABLE 64 DISTRICTS MODAL */}
      <AnimatePresence>
        {showDistrictModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              id="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDistrictModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Body */}
            <motion.div
              id="district-selection-modal"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] z-50 transition-all"
            >
              {/* Modal header */}
              <div className="p-4 sm:p-6 border-b border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 font-sans">
                    {language === 'bn' ? 'বাংলাদেশ জেলা নির্বাচন করুন' : 'Select District of Bangladesh'}
                  </h3>
                  <button
                    id="close-district-modal"
                    onClick={() => setShowDistrictModal(false)}
                    className="p-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-400 hover:text-zinc-700 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    id="district-search-input"
                    type="text"
                    placeholder={language === 'bn' ? 'জেলার নাম দিয়ে খুঁজুন...' : 'Search by district name...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                {/* Division Tabs Filter */}
                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                  <button
                    id="division-tab-all"
                    onClick={() => setActiveDivision('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${activeDivision === 'all' ? 'bg-emerald-500 text-white' : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:bg-zinc-100'}`}
                  >
                    {language === 'bn' ? 'সব বিভাগ' : 'All'}
                  </button>
                  {Object.entries(divisions).map(([key, value]) => (
                    <button
                      id={`division-tab-${key}`}
                      key={key}
                      onClick={() => setActiveDivision(key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${activeDivision === key ? 'bg-emerald-500 text-white' : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-500 hover:bg-zinc-100'}`}
                    >
                      {language === 'bn' ? value.bn : value.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* District results list */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-1.5 max-h-[40vh]">
                {filteredDistricts.length > 0 ? (
                  filteredDistricts.map((dist) => {
                    const isSelected = dist.id === selectedDistrict.id;
                    return (
                      <button
                        id={`district-row-${dist.id}`}
                        key={dist.id}
                        onClick={() => {
                          onDistrictChange(dist);
                          setShowDistrictModal(false);
                        }}
                        className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100'
                            : 'border-zinc-50 dark:border-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className="font-bold text-sm sm:text-base font-sans">
                            {language === 'bn' ? dist.nameBn : dist.nameEn}
                          </span>
                          <span className="block text-[10px] text-zinc-400 uppercase tracking-widest font-mono">
                            {language === 'bn' ? `বিভাগ: ${divisions[dist.division as keyof typeof divisions].bn}` : `Division: ${divisions[dist.division as keyof typeof divisions].en}`}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-zinc-400">
                            {dist.offsetMinutes > 0 ? '+' : ''}
                            {language === 'bn' ? toBanglaNumber(dist.offsetMinutes) : dist.offsetMinutes} {language === 'bn' ? 'মি.' : 'min'}
                          </span>
                          {isSelected && (
                            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-zinc-400 dark:text-zinc-500 text-sm font-sans">
                    {language === 'bn' ? 'কোনো জেলা পাওয়া যায়নি।' : 'No districts found matching your criteria.'}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
