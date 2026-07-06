import React from 'react';
import { motion } from 'motion/react';
import { Type, Globe, Compass, BookOpen, Clock, Heart, HardDrive, Check } from 'lucide-react';
import { Language, District } from '../types';
import { districts } from '../data/districts';

interface SettingsViewProps {
  language: Language;
  onLanguageToggle: (lang: Language) => void;
  selectedDistrict: District;
  onDistrictChange: (district: District) => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
}

export default function SettingsView({
  language,
  onLanguageToggle,
  selectedDistrict,
  onDistrictChange,
  darkMode,
  onDarkModeToggle,
}: SettingsViewProps) {
  return (
    <div id="settings-container" className="w-full max-w-2xl mx-auto space-y-6">
      
      {/* GLOBAL PREFERENCES CARD */}
      <div className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
        <h3 className="text-lg font-extrabold text-zinc-900 dark:text-zinc-50 font-sans border-b border-zinc-50 dark:border-zinc-900/40 pb-3">
          {language === 'bn' ? 'অ্যাপ্লিকেশন সেটিংস' : 'Application Settings'}
        </h3>

        {/* 1. Language preference */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 font-sans">
              {language === 'bn' ? 'ভাষা নির্বাচন করুন' : 'Select Language'}
            </h4>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-sans">
              {language === 'bn' ? 'অ্যাপ্লিকেশনের ভাষা পরিবর্তন করুন।' : 'Change the global interface language.'}
            </p>
          </div>
          
          <div className="flex bg-zinc-50 dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/40">
            <button
              id="lang-select-bn"
              onClick={() => onLanguageToggle('bn')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${language === 'bn' ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
            >
              বাংলা
            </button>
            <button
              id="lang-select-en"
              onClick={() => onLanguageToggle('en')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${language === 'en' ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
            >
              English
            </button>
          </div>
        </div>

        {/* 2. Dark mode preference */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 font-sans">
              {language === 'bn' ? 'ডার্ক মোড (অন্ধকার থিম)' : 'Dark Mode (Theme)'}
            </h4>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-sans">
              {language === 'bn' ? 'অন্ধকার পরিবেশে সহজে পড়ার জন্য।' : 'Reduce eye strain in low light environments.'}
            </p>
          </div>

          <div className="flex bg-zinc-50 dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/40">
            <button
              id="darkmode-select-light"
              onClick={onDarkModeToggle}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${!darkMode ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
            >
              {language === 'bn' ? 'লাইট' : 'Light'}
            </button>
            <button
              id="darkmode-select-dark"
              onClick={onDarkModeToggle}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${darkMode ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
            >
              {language === 'bn' ? 'ডার্ক' : 'Dark'}
            </button>
          </div>
        </div>

        {/* 3. District selector dropdown */}
        <div className="flex flex-col gap-2 pt-2">
          <div className="space-y-0.5">
            <h4 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 font-sans">
              {language === 'bn' ? 'ডিফল্ট জেলা নির্বাচন করুন' : 'Select Default District'}
            </h4>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-sans">
              {language === 'bn' ? 'সরাসরি এখান থেকেও জেলা পরিবর্তন করতে পারেন।' : 'Directly select your district for prayers.'}
            </p>
          </div>
          
          <select
            id="settings-district-select"
            value={selectedDistrict.id}
            onChange={(e) => {
              const matched = districts.find(d => d.id === e.target.value);
              if (matched) onDistrictChange(matched);
            }}
            className="w-full mt-1 p-3 rounded-2xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-sm font-sans font-bold text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            {districts.map((d) => (
              <option key={d.id} value={d.id} className="bg-white dark:bg-zinc-950">
                {language === 'bn' ? d.nameBn : d.nameEn} ({language === 'bn' ? 'বিভাগ:' : 'Division:'} {d.division.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* OFFLINE ARCHITECTURE INFO CARD */}
      <div className="bg-emerald-50/30 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/30 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
          <HardDrive className="w-5 h-5 shrink-0" />
          <h4 className="font-extrabold text-sm sm:text-base font-sans">
            {language === 'bn' ? 'অফলাইন ও গতি নিশ্চয়তা' : 'Offline Engine & High Speed'}
          </h4>
        </div>
        
        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 font-sans">
          {language === 'bn'
            ? 'এই অ্যাপ্লিকেশনটি সম্পূর্ণ অফলাইন ডাটাবেস সমৃদ্ধ। নামাজ এবং ইফতারের সময়সূচি হিসাব করার জন্য কোনো থার্ড-পার্টি সার্ভার বা এপিআই-এর ওপর নির্ভর করতে হয় না। হিজরি সাল পরিবর্তন থেকে শুরু করে কিবলার কোণ নির্ণয় করা—সবকিছু আপনার ডিভাইসের প্রসেসর ব্যবহার করে তাৎক্ষণিকভাবে হিসাব করা হয়। এর ফলে যেকোনো ধীরগতির ইন্টারনেট সংযোগ বা নেটওয়ার্কহীন স্থানেও অ্যাপ্লিকেশনটি সেকেন্ডেরও কম সময়ে লোড হয় এবং কোনো বাগ বা ক্র্যাশ ছাড়াই মসৃণভাবে কাজ করে।'
            : 'This applet utilizes a 100% self-contained offline architecture. Prayer schedules, Arabic Quran text, phonetics, translations, and Great Circle Qibla angles are calculated locally on your device. This guarantees ultra-fast loading speeds and uninterrupted utility under slow network or offline conditions with absolutely no server API dependencies.'}
        </p>

        <ul className="space-y-2 pt-1">
          {[
            { bn: 'কোনো বিজ্ঞাপন বা ট্র্যাকার নেই', en: 'No ads or tracking scripts' },
            { bn: '১০০% অফলাইন কার্যকরী ও সুরক্ষিত', en: '100% Offline functional & secure' },
            { bn: '০ নেটওয়ার্ক কল ব্যাকগ্রাউন্ডে', en: 'Zero network calls in the background' },
            { bn: 'খুবই কম ব্যাটারি ও র‍্যাম খরচ করে', en: 'Ultra-low battery and RAM footprint' }
          ].map((item, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-400 font-sans">
              <Check className="w-4 h-4 shrink-0" />
              <span>{language === 'bn' ? item.bn : item.en}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
