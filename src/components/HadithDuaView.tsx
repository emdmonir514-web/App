import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Quote, Copy, Check, Volume2, Sparkles, HelpCircle, AlertCircle } from 'lucide-react';
import { Language, Hadith, Dua } from '../types';
import { hadiths } from '../data/hadiths';
import { duas } from '../data/duas';

interface HadithDuaViewProps {
  language: Language;
}

export default function HadithDuaView({ language }: HadithDuaViewProps) {
  const [activeTab, setActiveTab] = useState<'hadith' | 'dua'>('hadith');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string>('');
  const [activeDuaDetailsId, setActiveDuaDetailsId] = useState<number | null>(null);

  // Search filter for Hadiths
  const filteredHadiths = useMemo(() => {
    return hadiths.filter(h => {
      const query = searchQuery.toLowerCase();
      return (
        h.narratorEn.toLowerCase().includes(query) ||
        h.narratorBn.includes(query) ||
        h.textEn.toLowerCase().includes(query) ||
        h.textBn.includes(query) ||
        h.categoryEn.toLowerCase().includes(query) ||
        h.categoryBn.includes(query)
      );
    });
  }, [searchQuery]);

  // Search filter for Duas
  const filteredDuas = useMemo(() => {
    return duas.filter(d => {
      const query = searchQuery.toLowerCase();
      return (
        d.titleEn.toLowerCase().includes(query) ||
        d.titleBn.includes(query) ||
        d.arabic.includes(query) ||
        d.translationEn.toLowerCase().includes(query) ||
        d.translationBn.includes(query)
      );
    });
  }, [searchQuery]);

  // Copy to clipboard utility
  const handleCopyToClipboard = (text: string, clipId: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(clipId);
      setTimeout(() => setCopiedId(''), 2000);
    } catch (e) {
      console.warn("Clipboard access failed", e);
    }
  };

  // Web Speech synthesis offline recitation
  const handleSpeak = (text: string, langCode: 'bn-BD' | 'en-US') => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn("Speech Synthesis failed", e);
    }
  };

  return (
    <div id="hadith-dua-container" className="w-full max-w-4xl mx-auto space-y-4">
      
      {/* TABS SELECTOR & SEARCH */}
      <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Tabs */}
          <div className="flex bg-zinc-50 dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/40 shrink-0 self-start sm:self-auto">
            <button
              id="hadith-tab-btn"
              onClick={() => {
                setActiveTab('hadith');
                setSearchQuery('');
              }}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${activeTab === 'hadith' ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
            >
              {language === 'bn' ? 'সহীহ হাদিস' : 'Authentic Hadith'}
            </button>
            <button
              id="dua-tab-btn"
              onClick={() => {
                setActiveTab('dua');
                setSearchQuery('');
              }}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${activeTab === 'dua' ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
            >
              {language === 'bn' ? 'প্রয়োজনীয় দোয়া' : 'Essential Duas'}
            </button>
          </div>

          {/* Search bar */}
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              id="hadith-dua-search"
              type="text"
              placeholder={activeTab === 'hadith' 
                ? (language === 'bn' ? 'হাদিসের বিষয় বা বর্ণনা কারী খুঁজুন...' : 'Search Hadith theme or narrator...')
                : (language === 'bn' ? 'দোয়ার নাম বা অর্থ খুঁজুন...' : 'Search Dua titles or meaning...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

        </div>
      </div>

      {/* CONTENT LIST PANEL */}
      <AnimatePresence mode="wait">
        {activeTab === 'hadith' ? (
          
          /* HADITH SUBVIEW */
          <motion.div
            key="hadiths"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {filteredHadiths.map((hadith) => {
              const textToCopy = `${hadith.textBn}\n— ${hadith.narratorBn} (${hadith.sourceBn})`;
              const isCopied = copiedId === `hadith-${hadith.id}`;
              
              return (
                <div
                  id={`hadith-card-${hadith.id}`}
                  key={hadith.id}
                  className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4 relative overflow-hidden"
                >
                  {/* Decorative quote mark */}
                  <div className="absolute top-4 right-4 text-emerald-600/5 dark:text-emerald-500/5 select-none pointer-events-none">
                    <Quote className="w-20 h-20 rotate-180" />
                  </div>

                  <div className="space-y-3 relative z-10">
                    {/* Narrator */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-xl font-sans">
                        {language === 'bn' ? hadith.categoryBn : hadith.categoryEn}
                      </span>
                      <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 font-mono">
                        #{hadith.id}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-400 dark:text-zinc-500 italic font-sans leading-relaxed">
                      {language === 'bn' ? hadith.narratorBn : hadith.narratorEn}
                    </p>

                    {/* Speech Text */}
                    <p className="text-sm sm:text-base font-bold text-zinc-800 dark:text-zinc-200 font-sans leading-relaxed">
                      “{language === 'bn' ? hadith.textBn : hadith.textEn}”
                    </p>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between border-t border-zinc-50 dark:border-zinc-900/40 pt-3 mt-1 relative z-10">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 font-sans">
                      {language === 'bn' ? hadith.sourceBn : hadith.sourceEn}
                    </span>
                    
                    <div className="flex items-center gap-1">
                      {/* Hear speech */}
                      <button
                        id={`speak-hadith-${hadith.id}`}
                        onClick={() => handleSpeak(
                          language === 'bn' ? hadith.textBn : hadith.textEn,
                          language === 'bn' ? 'bn-BD' : 'en-US'
                        )}
                        className="p-1.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-400 hover:text-emerald-600 transition-colors cursor-pointer"
                        title={language === 'bn' ? 'শুনুন' : 'Listen'}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      
                      {/* Copy */}
                      <button
                        id={`copy-hadith-${hadith.id}`}
                        onClick={() => handleCopyToClipboard(textToCopy, `hadith-${hadith.id}`)}
                        className="p-1.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-400 hover:text-emerald-600 transition-colors cursor-pointer"
                        title={language === 'bn' ? 'কপি করুন' : 'Copy'}
                      >
                        {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          
          /* DUA SUBVIEW */
          <motion.div
            key="duas"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-3"
          >
            {filteredDuas.map((dua) => {
              const textToCopy = `${dua.titleBn}\n${dua.arabic}\nউচ্চারণ: ${dua.pronunciationBn}\nঅনুবাদ: ${dua.translationBn}\n— (${dua.referenceBn})`;
              const isCopied = copiedId === `dua-${dua.id}`;
              const isOpen = activeDuaDetailsId === dua.id;

              return (
                <div
                  id={`dua-card-${dua.id}`}
                  key={dua.id}
                  className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 shadow-sm space-y-4 hover:border-zinc-200 dark:hover:border-zinc-800 transition-all"
                >
                  {/* Top Header */}
                  <div className="flex items-center justify-between border-b border-zinc-50 dark:border-zinc-900/40 pb-3">
                    <h3 className="font-extrabold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 font-sans">
                      {language === 'bn' ? dua.titleBn : dua.titleEn}
                    </h3>
                    
                    <div className="flex items-center gap-1.5">
                      <button
                        id={`speak-dua-${dua.id}`}
                        onClick={() => handleSpeak(
                          language === 'bn' ? dua.translationBn : dua.translationEn,
                          language === 'bn' ? 'bn-BD' : 'en-US'
                        )}
                        className="p-1.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-400 hover:text-emerald-600 transition-colors cursor-pointer"
                        title={language === 'bn' ? 'অনুবাদ শুনুন' : 'Listen Translation'}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <button
                        id={`copy-dua-${dua.id}`}
                        onClick={() => handleCopyToClipboard(textToCopy, `dua-${dua.id}`)}
                        className="p-1.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-400 hover:text-emerald-600 transition-colors cursor-pointer"
                        title={language === 'bn' ? 'কপি করুন' : 'Copy'}
                      >
                        {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>

                      <button
                        id={`expand-dua-${dua.id}`}
                        onClick={() => {
                          if (isOpen) {
                            setActiveDuaDetailsId(null);
                          } else {
                            setActiveDuaDetailsId(dua.id);
                          }
                        }}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[10px] font-bold tracking-tight transition-all cursor-pointer ${isOpen ? 'bg-emerald-50 border-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-white border-zinc-100 dark:bg-zinc-900/30 dark:border-zinc-900 text-zinc-400 dark:text-zinc-500 hover:text-zinc-700'}`}
                      >
                        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{language === 'bn' ? 'বর্ণনা' : 'Benefits'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Body scriptures */}
                  <div className="space-y-3.5">
                    {/* Arabic */}
                    <div className="text-right font-arabic text-zinc-900 dark:text-zinc-100 text-2xl tracking-wide select-all leading-normal pt-1 font-semibold">
                      {dua.arabic}
                    </div>

                    {/* Pronunciation */}
                    <div className="text-emerald-700 dark:text-emerald-400 font-sans font-bold text-sm leading-relaxed border-l-2 border-emerald-500/20 pl-3 pt-0.5">
                      <span className="font-extrabold text-zinc-400 mr-1">{language === 'bn' ? 'উচ্চারণ:' : 'Phonetic:'}</span>
                      {dua.pronunciationBn}
                    </div>

                    {/* Translation */}
                    <div className="text-zinc-700 dark:text-zinc-300 font-sans font-medium text-sm leading-relaxed border-l-2 border-zinc-100 dark:border-zinc-900 pl-3">
                      <span className="font-extrabold text-zinc-400 mr-1">{language === 'bn' ? 'অনুবাদ:' : 'Bn:'}</span>
                      {dua.translationBn}
                    </div>

                    {/* English translation */}
                    <div className="text-zinc-500 dark:text-zinc-400 font-sans text-xs leading-relaxed border-l-2 border-zinc-100 dark:border-zinc-900 pl-3">
                      <span className="font-bold text-zinc-400 mr-1">En:</span>
                      {dua.translationEn}
                    </div>

                    {/* Accordion expand: Benefits and details */}
                    {isOpen && (dua.benefitBn || dua.benefitEn) && (
                      <motion.div
                        id={`dua-benefits-${dua.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-emerald-50/30 dark:bg-emerald-950/10 p-4 rounded-2xl border border-emerald-100/50 dark:border-emerald-900/30 space-y-1.5"
                      >
                        <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                          <Sparkles className="w-4 h-4 shrink-0" />
                          <h4 className="text-[10px] font-extrabold uppercase tracking-widest font-sans leading-none">
                            {language === 'bn' ? 'ফজিলত ও গুরুত্ব' : 'Benefits & Importance'}
                          </h4>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 font-sans">
                          {language === 'bn' ? dua.benefitBn : dua.benefitEn}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Foot Reference */}
                  <div className="pt-2 border-t border-zinc-50 dark:border-zinc-900/40 text-[10px] text-zinc-400 dark:text-zinc-500 font-sans flex items-center gap-1 justify-end">
                    <AlertCircle className="w-3 h-3 text-zinc-400" />
                    <span>{language === 'bn' ? `সূত্র: ${dua.referenceBn}` : `Ref: ${dua.referenceEn}`}</span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
