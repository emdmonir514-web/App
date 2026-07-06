import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Clock, Compass, RefreshCw, Heart, Settings, Home, Sun, Moon, Globe, Sparkles } from 'lucide-react';
import { Language, District } from './types';
import { districts } from './data/districts';

// Subcomponents
import Dashboard from './components/Dashboard';
import QuranView from './components/QuranView';
import PrayerTimesView from './components/PrayerTimesView';
import TasbihView from './components/TasbihView';
import QiblaView from './components/QiblaView';
import HadithDuaView from './components/HadithDuaView';
import SettingsView from './components/SettingsView';

export default function App() {
  // Global States
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('deen_lang');
    return (saved as Language) || 'bn';
  });

  const [selectedDistrict, setSelectedDistrict] = useState<District>(() => {
    const saved = localStorage.getItem('deen_district_id');
    const matched = districts.find(d => d.id === saved);
    return matched || districts[0]; // defaults to Dhaka (first entry)
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('deen_dark_mode');
    if (saved) return saved === 'true';
    // Fallback to true by default because user explicitly requested Dark Mode support
    return true; 
  });

  const [activeTab, setActiveTab] = useState<'home' | 'quran' | 'prayer' | 'tasbih' | 'qibla' | 'hadith_dua' | 'settings'>(() => {
    const saved = localStorage.getItem('deen_active_tab');
    return (saved as any) || 'home';
  });

  // Sync state with localStorage and DOM
  useEffect(() => {
    localStorage.setItem('deen_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('deen_district_id', selectedDistrict.id);
  }, [selectedDistrict]);

  useEffect(() => {
    localStorage.setItem('deen_active_tab', activeTab);
  }, [activeTab]);

  // Sync Dark mode with DOM document element
  useEffect(() => {
    localStorage.setItem('deen_dark_mode', darkMode.toString());
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  const handleDistrictChange = (district: District) => {
    setSelectedDistrict(district);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Dashboard
            language={language}
            selectedDistrict={selectedDistrict}
            onNavigate={(tabId) => setActiveTab(tabId)}
          />
        );
      case 'quran':
        return <QuranView language={language} />;
      case 'prayer':
        return (
          <PrayerTimesView
            language={language}
            selectedDistrict={selectedDistrict}
            onDistrictChange={handleDistrictChange}
          />
        );
      case 'tasbih':
        return <TasbihView language={language} />;
      case 'qibla':
        return (
          <QiblaView
            language={language}
            selectedDistrict={selectedDistrict}
          />
        );
      case 'hadith_dua':
        return <HadithDuaView language={language} />;
      case 'settings':
        return (
          <SettingsView
            language={language}
            onLanguageToggle={setLanguage}
            selectedDistrict={selectedDistrict}
            onDistrictChange={handleDistrictChange}
            darkMode={darkMode}
            onDarkModeToggle={() => setDarkMode(!darkMode)}
          />
        );
      default:
        return <Dashboard language={language} selectedDistrict={selectedDistrict} onNavigate={setActiveTab} />;
    }
  };

  // Nav item list configuration
  const navItems = [
    { id: 'home', labelBn: 'হোম', labelEn: 'Home', icon: Home },
    { id: 'quran', labelBn: 'কুরআন', labelEn: 'Quran', icon: BookOpen },
    { id: 'prayer', labelBn: 'নামাজ', labelEn: 'Salah', icon: Clock },
    { id: 'tasbih', labelBn: 'তাসবিহ্', labelEn: 'Tasbih', icon: RefreshCw },
    { id: 'qibla', labelBn: 'কিবলা', labelEn: 'Qibla', icon: Compass },
    { id: 'hadith_dua', labelBn: 'হাদিস-দোয়া', labelEn: 'Hadith-Dua', icon: Heart },
    { id: 'settings', labelBn: 'সেটিংস', labelEn: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-300 pb-28 md:pb-8 flex flex-col font-sans">
      
      {/* 1. APP TOP HEAD BAR HEADER */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-900/60 shadow-sm transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          
          {/* Logo Brand Branding */}
          <button
            id="brand-logo-trigger"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-zinc-950 flex items-center justify-center shadow-lg group-hover:scale-[1.03] transition-transform">
              <Sparkles className="w-5.5 h-5.5 sm:w-6 sm:h-6 animate-pulse" />
            </div>
            <div>
              <span className="block text-lg sm:text-xl font-serif tracking-wide text-emerald-400 leading-none">
                {language === 'bn' ? 'আল-মুবারক' : 'AL-MUBARAK'}
              </span>
              <span className="block text-[9px] sm:text-[10px] text-zinc-500 dark:text-zinc-500 font-sans tracking-widest uppercase mt-0.5 font-bold">
                {language === 'bn' ? 'দ্বীন ইসলামিক গাইড • অফলাইন' : 'Islamic Companion • Offline v1.0'}
              </span>
            </div>
          </button>

          {/* DESKTOP NAVIGATION BAR MENU */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`nav-desktop-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${isActive ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{language === 'bn' ? item.labelBn : item.labelEn}</span>
                </button>
              );
            })}
          </nav>

          {/* UNIVERSAL ACCESS CONTROLS (Theme & Lang toggles) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Quick Language Toggle */}
            <button
              id="global-lang-toggle"
              onClick={toggleLanguage}
              className="p-2 sm:p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-200 dark:hover:border-emerald-950 transition-all duration-200 flex items-center gap-1 cursor-pointer"
              title={language === 'bn' ? 'English এ পরিবর্তন করুন' : 'Change to Bengali'}
            >
              <Globe className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="text-[10px] sm:text-xs font-extrabold font-sans uppercase">
                {language === 'bn' ? 'EN' : 'বাং'}
              </span>
            </button>

            {/* Quick Dark Mode Toggle */}
            <button
              id="global-darkmode-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 sm:p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-200 dark:hover:border-emerald-950 transition-all duration-200 flex items-center justify-center cursor-pointer"
              title={language === 'bn' ? 'থিম পরিবর্তন করুন' : 'Toggle Theme'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-500" />
              ) : (
                <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-zinc-600" />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* 2. MAIN ACTIVE VIEW CONTENT BODY */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. MOBILE BOTTOM NAVIGATION SYSTEM BAR */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-100 dark:border-zinc-900/60 pb-safe shadow-[0_-4px_24px_rgba(0,0,0,0.04)] px-2 transition-all">
        <div className="max-w-lg mx-auto h-20 flex items-center justify-around gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                id={`nav-mobile-${item.id}`}
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-2xl shrink-0 transition-all duration-200 cursor-pointer ${isActive ? 'text-emerald-600 dark:text-emerald-400 scale-105 font-bold' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700'}`}
              >
                <Icon className={`w-5 h-5 mb-1 ${isActive ? 'stroke-[2.5px]' : 'stroke-[2px]'}`} />
                <span className="text-[10px] tracking-tight truncate font-sans">
                  {language === 'bn' ? item.labelBn : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

    </div>
  );
}
