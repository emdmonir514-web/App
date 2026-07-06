import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronLeft, BookOpen, Volume2, Type, Eye, EyeOff, HelpCircle, AlignLeft, Sparkles, BookMarked } from 'lucide-react';
import { Language, SurahIndex, Ayah } from '../types';
import { surahList, surahDetails } from '../data/surahs';
import { toBanglaNumber } from '../data/prayers';

interface QuranViewProps {
  language: Language;
}

export default function QuranView({ language }: QuranViewProps) {
  const [selectedSurahId, setSelectedSurahId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Custom font size adjusters
  const [arabicFontSize, setArabicFontSize] = useState<number>(28); // px
  const [translationFontSize, setTranslationFontSize] = useState<number>(14); // px
  
  // Custom visibility toggles
  const [showPronunciation, setShowPronunciation] = useState<boolean>(true);
  const [showTranslationBn, setShowTranslationBn] = useState<boolean>(true);
  const [showTranslationEn, setShowTranslationEn] = useState<boolean>(true);
  const [showTafsir, setShowTafsir] = useState<boolean>(false); // default collapsed for fast reading
  const [activeTafsirId, setActiveTafsirId] = useState<number | null>(null);

  // Search filter for Surah List
  const filteredSurahs = useMemo(() => {
    return surahList.filter(s => {
      const query = searchQuery.toLowerCase();
      return (
        s.id.toString().includes(query) ||
        s.nameEn.toLowerCase().includes(query) ||
        s.nameBn.includes(query) ||
        s.meaningEn.toLowerCase().includes(query) ||
        s.meaningBn.includes(query)
      );
    });
  }, [searchQuery]);

  const activeSurahIndex = useMemo(() => {
    if (selectedSurahId === null) return null;
    return surahList.find(s => s.id === selectedSurahId) || null;
  }, [selectedSurahId]);

  const activeSurahAyahs = useMemo(() => {
    if (selectedSurahId === null) return [];
    return surahDetails[selectedSurahId] || [];
  }, [selectedSurahId]);

  // Handle playing audio pronunciation offline using speech synthesis (Web Speech API)
  // This reads the translation or phonetic representation beautifully if they click the audio button
  const handleListenTranslation = (text: string, langCode: 'bn-BD' | 'en-US') => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // stop previous
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      } else {
        alert(language === 'bn' ? "দুঃখিত, আপনার ব্রাউজারটি অডিও সমর্থন করে না।" : "Speech synthesis is not supported on your browser.");
      }
    } catch (e) {
      console.warn("Speech synthesis failed", e);
    }
  };

  return (
    <div id="quran-container" className="w-full max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        
        {/* SURAH SELECTION VIEW */}
        {selectedSurahId === null ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-4"
          >
            {/* Search and Intro */}
            <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 font-sans flex items-center gap-2">
                    <BookOpen className="w-5.5 h-5.5 text-emerald-600 dark:text-emerald-500" />
                    <span>{language === 'bn' ? 'পবিত্র আল-কুরআন' : 'Holy Al-Quran'}</span>
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans">
                    {language === 'bn' 
                      ? 'উচ্চারণ, বাংলা ও ইংরেজি অনুবাদ এবং সংক্ষিপ্ত তাফসীরসহ সূরাসমূহ পড়ুন।' 
                      : 'Read the Quran offline with phonetics, translation, and complete Tafsir.'}
                  </p>
                </div>
                <div className="relative shrink-0 sm:w-72">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    id="quran-search"
                    type="text"
                    placeholder={language === 'bn' ? 'সূরার নাম বা নম্বর খুঁজুন...' : 'Search Surah name or number...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* List Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {filteredSurahs.map((surah) => {
                const isFullyPopulated = !!surahDetails[surah.id];
                return (
                  <button
                    id={`surah-card-${surah.id}`}
                    key={surah.id}
                    onClick={() => setSelectedSurahId(surah.id)}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-900/60 bg-white dark:bg-zinc-950 hover:border-emerald-200 dark:hover:border-emerald-950 hover:shadow-md text-left transition-all duration-300 group cursor-pointer"
                  >
                    {/* Index Number */}
                    <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 font-bold font-mono text-xs flex items-center justify-center shrink-0 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/40 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {language === 'bn' ? toBanglaNumber(surah.id) : surah.id}
                    </div>

                    {/* Names and Meanings */}
                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-extrabold text-zinc-900 dark:text-zinc-100 truncate text-sm sm:text-base font-sans">
                          {language === 'bn' ? surah.nameBn : surah.nameEn}
                        </h4>
                        <span className="font-semibold font-arabic text-emerald-600 dark:text-emerald-500 text-base leading-none select-none">
                          {surah.nameAr}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500 truncate font-sans">
                        {language === 'bn' ? surah.meaningBn : surah.meaningEn}
                      </p>
                      <div className="flex items-center justify-between mt-1 text-[10px] text-zinc-400 dark:text-zinc-500 font-sans">
                        <span>{language === 'bn' ? `আয়াত: ${toBanglaNumber(surah.totalVerses)}` : `Verses: ${surah.totalVerses}`}</span>
                        <span className="flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${isFullyPopulated ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                          {language === 'bn' 
                            ? (isFullyPopulated ? 'সম্পূর্ণ প্রস্তুত' : 'সংক্ষিপ্ত সূচী')
                            : (isFullyPopulated ? 'Fully Loaded' : 'Index Profile')}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          
          /* SURAH READER VIEW */
          <motion.div
            key="reader"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-4"
          >
            {/* Navigation and Layout Customizer */}
            <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-4">
                <button
                  id="back-to-surah-list"
                  onClick={() => {
                    setSelectedSurahId(null);
                    setActiveTafsirId(null);
                  }}
                  className="flex items-center gap-1.5 py-1.5 pr-3 pl-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300 transition-colors font-bold text-xs sm:text-sm font-sans cursor-pointer"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                  <span>{language === 'bn' ? 'সূচীপত্র' : 'Back to Index'}</span>
                </button>

                {/* Surah Identifier */}
                {activeSurahIndex && (
                  <div className="text-center space-y-0.5">
                    <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 font-sans">
                      {language === 'bn' ? activeSurahIndex.nameBn : activeSurahIndex.nameEn}
                    </h2>
                    <span className="block text-[10px] text-zinc-400 dark:text-zinc-500 font-sans font-semibold uppercase tracking-widest leading-none">
                      {language === 'bn' 
                        ? `${activeSurahIndex.revelationType === 'Meccan' ? 'মক্কী' : 'মাদানী'} • ${toBanglaNumber(activeSurahIndex.totalVerses)} আয়াত` 
                        : `${activeSurahIndex.revelationType} • ${activeSurahIndex.totalVerses} Verses`}
                    </span>
                  </div>
                )}

                <div className="w-16 h-1 bg-transparent" /> {/* balance spacer */}
              </div>

              {/* Reader Customizer Toggles */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                {/* Font Size Adjusters */}
                <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-900/40 px-3.5 py-2 rounded-2xl border border-zinc-100 dark:border-zinc-900/60">
                  <div className="flex items-center gap-1.5">
                    <Type className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
                      {language === 'bn' ? 'আরবি হরফ:' : 'Arabic Size:'}
                    </span>
                    <select
                      id="arabic-font-size-select"
                      value={arabicFontSize}
                      onChange={(e) => setArabicFontSize(Number(e.target.value))}
                      className="bg-transparent text-xs font-bold font-mono text-zinc-700 dark:text-zinc-300 focus:outline-none cursor-pointer"
                    >
                      {[20, 24, 28, 32, 36, 40].map(sz => (
                        <option key={sz} value={sz} className="bg-white dark:bg-zinc-950">{sz}px</option>
                      ))}
                    </select>
                  </div>
                  <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-800" />
                  <div className="flex items-center gap-1.5">
                    <AlignLeft className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
                      {language === 'bn' ? 'অনুবাদ:' : 'Translation Size:'}
                    </span>
                    <select
                      id="translation-font-size-select"
                      value={translationFontSize}
                      onChange={(e) => setTranslationFontSize(Number(e.target.value))}
                      className="bg-transparent text-xs font-bold font-mono text-zinc-700 dark:text-zinc-300 focus:outline-none cursor-pointer"
                    >
                      {[12, 14, 16, 18, 20].map(sz => (
                        <option key={sz} value={sz} className="bg-white dark:bg-zinc-950">{sz}px</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Visible Sections Filters */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    id="toggle-pronunciation"
                    onClick={() => setShowPronunciation(!showPronunciation)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${showPronunciation ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-white border-zinc-100 dark:bg-zinc-900/40 dark:border-zinc-900 text-zinc-400 dark:text-zinc-500'}`}
                  >
                    {language === 'bn' ? 'উচ্চারণ' : 'Pronunciation'}
                  </button>
                  <button
                    id="toggle-translation-bn"
                    onClick={() => setShowTranslationBn(!showTranslationBn)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${showTranslationBn ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-white border-zinc-100 dark:bg-zinc-900/40 dark:border-zinc-900 text-zinc-400 dark:text-zinc-500'}`}
                  >
                    {language === 'bn' ? 'বাংলা অনুবাদ' : 'Bengali'}
                  </button>
                  <button
                    id="toggle-translation-en"
                    onClick={() => setShowTranslationEn(!showTranslationEn)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all ${showTranslationEn ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-white border-zinc-100 dark:bg-zinc-900/40 dark:border-zinc-900 text-zinc-400 dark:text-zinc-500'}`}
                  >
                    {language === 'bn' ? 'ইংরেজি অনুবাদ' : 'English'}
                  </button>
                </div>
              </div>
            </div>

            {/* Bismillah Card (Except Surah At-Tawbah and Surah Al-Fatihah, as Al-Fatihah's first verse is Bismillah) */}
            {selectedSurahId !== 1 && selectedSurahId !== 9 && (
              <div className="w-full bg-zinc-50 dark:bg-zinc-900/20 p-6 rounded-3xl border border-zinc-100/50 dark:border-zinc-900/60 text-center space-y-2">
                <span className="block font-arabic text-emerald-600 dark:text-emerald-400 text-2xl tracking-wide select-none">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </span>
                <span className="block text-xs text-zinc-400 dark:text-zinc-500 italic font-sans">
                  {language === 'bn' ? 'পরম করুণাময়, অতি দয়ালু আল্লাহর নামে শুরু করছি।' : 'In the name of Allah, the Entirely Merciful, the Especially Merciful.'}
                </span>
              </div>
            )}

            {/* Verses (Ayahs) Container */}
            <div className="space-y-4">
              {activeSurahAyahs.length > 0 ? (
                activeSurahAyahs.map((ayah) => {
                  const isTafsirOpen = activeTafsirId === ayah.id || showTafsir;
                  return (
                    <div
                      id={`ayah-card-${ayah.verseNumber}`}
                      key={ayah.id}
                      className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4 hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
                    >
                      {/* Top Action Ribbon of Ayah */}
                      <div className="flex items-center justify-between border-b border-zinc-50 dark:border-zinc-900/40 pb-3">
                        {/* Ayah Label/Index Badge */}
                        <div className="px-3 py-1 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 font-mono font-bold text-xs">
                          {language === 'bn' ? `১:${toBanglaNumber(ayah.verseNumber)}` : `1:${ayah.verseNumber}`}
                        </div>

                        {/* Interactive Buttons (Recite Audio, Tafsir toggle) */}
                        <div className="flex items-center gap-1.5">
                          {/* Audio Player */}
                          <button
                            id={`listen-ayah-${ayah.verseNumber}`}
                            onClick={() => handleListenTranslation(
                              language === 'bn' ? ayah.translationBn : ayah.translationEn,
                              language === 'bn' ? 'bn-BD' : 'en-US'
                            )}
                            className="p-1.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-400 hover:text-emerald-600 transition-colors cursor-pointer"
                            title={language === 'bn' ? 'অনুবাদ শুনুন' : 'Listen Translation'}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          
                          {/* Tafsir Expand Button */}
                          <button
                            id={`toggle-tafsir-${ayah.verseNumber}`}
                            onClick={() => {
                              if (activeTafsirId === ayah.id) {
                                setActiveTafsirId(null);
                              } else {
                                setActiveTafsirId(ayah.id);
                              }
                            }}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[10px] font-bold tracking-tight transition-all cursor-pointer ${isTafsirOpen ? 'bg-emerald-50 border-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-white border-zinc-100 dark:bg-zinc-900/30 dark:border-zinc-900 text-zinc-400 dark:text-zinc-500 hover:text-zinc-700'}`}
                          >
                            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{language === 'bn' ? 'ব্যাখ্যা' : 'Tafsir'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="space-y-4">
                        {/* Arabic scripture */}
                        <div
                          className="text-right font-arabic text-zinc-900 dark:text-zinc-100 tracking-wide select-all leading-normal pt-2 font-semibold"
                          style={{ fontSize: `${arabicFontSize}px` }}
                        >
                          {ayah.text}
                        </div>

                        {/* Bengali pronunciation */}
                        {showPronunciation && (
                          <div
                            className="text-emerald-700 dark:text-emerald-400 font-sans font-bold leading-relaxed border-l-2 border-emerald-500/20 pl-3 pt-0.5"
                            style={{ fontSize: `${translationFontSize}px` }}
                          >
                            {ayah.pronunciationBn}
                          </div>
                        )}

                        {/* Bengali Translation */}
                        {showTranslationBn && (
                          <div
                            className="text-zinc-700 dark:text-zinc-300 font-sans font-medium leading-relaxed pl-3 border-l-2 border-zinc-100 dark:border-zinc-900"
                            style={{ fontSize: `${translationFontSize}px` }}
                          >
                            <span className="font-bold text-zinc-400 mr-1">{language === 'bn' ? 'অনুবাদ:' : 'Bn:'}</span>
                            {ayah.translationBn}
                          </div>
                        )}

                        {/* English Translation */}
                        {showTranslationEn && (
                          <div
                            className="text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed pl-3 border-l-2 border-zinc-100 dark:border-zinc-900"
                            style={{ fontSize: `${translationFontSize - 1}px` }}
                          >
                            <span className="font-bold text-zinc-400 mr-1">En:</span>
                            {ayah.translationEn}
                          </div>
                        )}

                        {/* Tafsir / Detailed Explanation Section */}
                        {isTafsirOpen && (
                          <motion.div
                            id={`tafsir-content-${ayah.verseNumber}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="bg-zinc-50 dark:bg-zinc-900/30 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-900 mt-2 space-y-1.5"
                          >
                            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                              <Sparkles className="w-4 h-4 shrink-0" />
                              <h5 className="text-[10px] font-extrabold uppercase tracking-widest font-sans leading-none">
                                {language === 'bn' ? 'সংক্ষিপ্ত ব্যাখ্যা ও তাফসীর' : 'Tafsir & Commentary'}
                              </h5>
                            </div>
                            <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-300 font-sans whitespace-pre-line pt-0.5">
                              {ayah.tafsirBn}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                /* Profile Index Summary if not populated */
                <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500">
                    <BookMarked className="w-5.5 h-5.5 shrink-0" />
                    <h3 className="font-extrabold text-sm uppercase tracking-wider font-sans leading-none">
                      {language === 'bn' ? 'সূরা পরিচিতি ও রূপরেখা' : 'Surah Overview & Outline'}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 font-sans">
                    {language === 'bn' 
                      ? 'এই সূরার সম্পূর্ণ আয়াতসমূহ যুক্ত করার কাজ চলছে। নিচে সূরার সাধারণ রূপরেখা দেওয়া হলো যা আপনি অফলাইনে পড়তে পারেন:' 
                      : 'The full verse datasets for this Surah are being indexed. Below is the general outline and summary which is completely available offline:'}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                      <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-sans">
                        {language === 'bn' ? 'নামকরণ' : 'Naming Origin'}
                      </span>
                      <span className="font-extrabold text-xs text-zinc-700 dark:text-zinc-300 font-sans">
                        {language === 'bn' ? activeSurahIndex?.meaningBn : activeSurahIndex?.meaningEn}
                      </span>
                    </div>
                    <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                      <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-sans">
                        {language === 'bn' ? 'অবতরণকাল ও স্থান' : 'Revelation Era'}
                      </span>
                      <span className="font-extrabold text-xs text-zinc-700 dark:text-zinc-300 font-sans">
                        {language === 'bn'
                          ? (activeSurahIndex?.revelationType === 'Meccan' ? 'মক্কী যুগ (হিজরতের পূর্বে)' : 'মাদানী যুগ (হিজরতের পরে)')
                          : `${activeSurahIndex?.revelationType} Era`}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
