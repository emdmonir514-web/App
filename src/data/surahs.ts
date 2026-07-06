import { SurahIndex, Ayah } from '../types';

export const surahList: SurahIndex[] = [
  { id: 1, nameAr: 'الفاتحة', nameEn: 'Al-Fatihah', nameBn: 'আল-ফাতিহা', meaningEn: 'The Opening', meaningBn: 'সূচনা / ভূমিকা', totalVerses: 7, revelationType: 'Meccan' },
  { id: 2, nameAr: 'البقرة', nameEn: 'Al-Baqarah', nameBn: 'আল-বাকারাহ', meaningEn: 'The Cow', meaningBn: 'গাভী', totalVerses: 286, revelationType: 'Medinan' },
  { id: 3, nameAr: 'آل عمران', nameEn: 'Ali \'Imran', nameBn: 'আলে ইমরান', meaningEn: 'Family of Imran', meaningBn: 'ইমরানের পরিবার', totalVerses: 200, revelationType: 'Medinan' },
  { id: 4, nameAr: 'النساء', nameEn: 'An-Nisa', nameBn: 'আন-নিসা', meaningEn: 'The Women', meaningBn: 'নারী', totalVerses: 176, revelationType: 'Medinan' },
  { id: 5, nameAr: 'المائدة', nameEn: 'Al-Ma\'idah', nameBn: 'আল-মায়িদাহ', meaningEn: 'The Table Spread', meaningBn: 'খাদ্য পরিবেশিত টেবিল', totalVerses: 120, revelationType: 'Medinan' },
  { id: 6, nameAr: 'الأنعام', nameEn: 'Al-An\'am', nameBn: 'আল-আনআম', meaningEn: 'The Cattle', meaningBn: 'গৃহপালিত পশু', totalVerses: 165, revelationType: 'Meccan' },
  { id: 7, nameAr: 'الأعراف', nameEn: 'Al-A\'raf', nameBn: 'আল-আরাফ', meaningEn: 'The Heights', meaningBn: 'উঁচু স্থানসমূহ', totalVerses: 206, revelationType: 'Meccan' },
  { id: 8, nameAr: 'الأنفال', nameEn: 'Al-Anfal', nameBn: 'আল-আনফাল', meaningEn: 'The Spoils of War', meaningBn: 'যুদ্ধে লব্ধ ধনসম্পদ', totalVerses: 75, revelationType: 'Medinan' },
  { id: 9, nameAr: 'التوبة', nameEn: 'At-Tawbah', nameBn: 'আত-তাওবাহ', meaningEn: 'The Repentance', meaningBn: 'অনুশোচনা / ক্ষমা', totalVerses: 129, revelationType: 'Medinan' },
  { id: 10, nameAr: 'يونس', nameEn: 'Yunus', nameBn: 'ইউনুস', meaningEn: 'Jonah', meaningBn: 'ইউনুস (আঃ)', totalVerses: 109, revelationType: 'Meccan' },
  { id: 36, nameAr: 'يس', nameEn: 'Ya-Sin', nameBn: 'ইয়াসিন', meaningEn: 'Ya-Sin', meaningBn: 'ইয়াসিন (রহস্যময় শব্দ)', totalVerses: 83, revelationType: 'Meccan' },
  { id: 67, nameAr: 'الملك', nameEn: 'Al-Mulk', nameBn: 'আল-মূলক', meaningEn: 'The Sovereignty', meaningBn: 'সার্বভৌমত্ব / রাজত্ব', totalVerses: 30, revelationType: 'Meccan' },
  { id: 103, nameAr: 'العصر', nameEn: 'Al-\'Asr', nameBn: 'আল-আসর', meaningEn: 'The Declining Day', meaningBn: 'সময় / অপরাহ্ন', totalVerses: 3, revelationType: 'Meccan' },
  { id: 108, nameAr: 'الكوثر', nameEn: 'Al-Kawthar', nameBn: 'আল-কাওসার', meaningEn: 'The Abundance', meaningBn: 'প্রাচুর্য / কাউসার ঝর্ণা', totalVerses: 3, revelationType: 'Meccan' },
  { id: 112, nameAr: 'الإخلاص', nameEn: 'Al-Ikhlas', nameBn: 'আল-ইখলাস', meaningEn: 'The Sincerity', meaningBn: 'একনিষ্ঠতা / পরমেশ্বরবাদ', totalVerses: 4, revelationType: 'Meccan' },
  { id: 113, nameAr: 'الفلق', nameEn: 'Al-Falaq', nameBn: 'আল-ফালাক', meaningEn: 'The Daybreak', meaningBn: 'ঊষা / সকাল', totalVerses: 5, revelationType: 'Meccan' },
  { id: 114, nameAr: 'الناس', nameEn: 'An-Nas', nameBn: 'আন-নাস', meaningEn: 'Mankind', meaningBn: 'মানবজাতি', totalVerses: 6, revelationType: 'Meccan' }
];

// Map of fully populated Surah content
export const surahDetails: { [key: number]: Ayah[] } = {
  1: [ // Al-Fatihah
    {
      id: 1,
      verseNumber: 1,
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      pronunciationBn: "বিসমিল্লাহির রাহমানির রাহিম",
      translationBn: "পরম করুণাময়, অতি দয়ালু আল্লাহর নামে শুরু করছি।",
      translationEn: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      tafsirBn: "এটি পবিত্র কুরআনের প্রথম আয়াত। যেকোনো শুভ কাজের শুরুতে আল্লাহর নাম স্মরণ করা প্রত্যেক মুমিনের কর্তব্য। এখানে আল্লাহর বিশেষ দুটি গুণ রহমান ও রহিম ব্যবহৃত হয়েছে।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      pronunciationBn: "আলহামদু লিল্লাহি রাব্বিল আলামিন",
      translationBn: "সব প্রশংসা আল্লাহর জন্য, যিনি সকল সৃষ্টির পালনকর্তা।",
      translationEn: "All praise is due to Allah, Lord of the worlds.",
      tafsirBn: "সৃষ্টিজগতের সমস্ত প্রশংসা একমাত্র আল্লাহরই প্রাপ্য। কারণ তিনিই সমস্ত মহাবিশ্ব সৃষ্টি করেছেন এবং প্রতিনিয়ত লালন-পালন করছেন।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "الرَّحْمَٰنِ الرَّحِيمِ",
      pronunciationBn: "আর-রাহমানির রাহিম",
      translationBn: "যিনি পরম দয়ালু ও অতি দয়ালু।",
      translationEn: "The Entirely Merciful, the Especially Merciful.",
      tafsirBn: "তিনি পরম করুণাময়। তাঁর করুণা অসীম ও নিখিল সৃষ্টিকে ঘিরে রেখেছে। মুমিন-কাফির নির্বিশেষে সবাই এই দুনিয়ায় তাঁর করুণা ভোগ করছে।"
    },
    {
      id: 4,
      verseNumber: 4,
      text: "مَالِكِ يَوْمِ الدِّينِ",
      pronunciationBn: "মালিকি ইয়াউমিদ্দিন",
      translationBn: "যিনি বিচার দিনের মালিক।",
      translationEn: "Sovereign of the Day of Recompense.",
      tafsirBn: "কেয়ামত বা শেষ বিচারের দিনে সমস্ত ক্ষমতা কেবল আল্লাহর হাতেই থাকবে। তিনি ভালো কাজের পুরস্কার ও মন্দ কাজের শাস্তি দেবেন।"
    },
    {
      id: 5,
      verseNumber: 5,
      text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      pronunciationBn: "ইয়্যাকা নাবুদু ওয়া ইয়্যাকা নাস্তায়িন",
      translationBn: "আমরা কেবল আপনারই ইবাদত করি এবং কেবল আপনারই সাহায্য চাই।",
      translationEn: "It is You we worship and You we ask for help.",
      tafsirBn: "তাওহীদ বা একত্ববাদের মূল কথা এটি। ইবাদত ও সাহায্য চাওয়ার ক্ষেত্রে আল্লাহর সাথে কোনো অংশীদার বা মাধ্যম নির্ধারণ করা যাবে না।"
    },
    {
      id: 6,
      verseNumber: 6,
      text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
      pronunciationBn: "ইহদিনাস সিরাতাল মুস্তাকিম",
      translationBn: "আমাদের সরল পথ দেখান।",
      translationEn: "Guide us to the straight path.",
      tafsirBn: "এটি একটি শ্রেষ্ঠ দোয়া। সরল-সঠিক পথ বলতে বুঝায় ইসলামের পথ, যা মানুষকে আল্লাহর সন্তুষ্টির দিকে নিয়ে যায়।"
    },
    {
      id: 7,
      verseNumber: 7,
      text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      pronunciationBn: "সিরাতাল্লাজিনা আনআমতা আলাইহিম গাইরিল মাগদুবি আলাইহিম ওয়ালাদ্দাল্লিন",
      translationBn: "তাদের পথ, যাদের আপনি নিয়ামত দান করেছেন। তাদের পথ নয়, যারা ক্রোধের পাত্র হয়েছে এবং যারা পথভ্রষ্ট হয়েছে।",
      translationEn: "The path of those upon whom You have bestowed favor, not of those who have earned [Your] anger or of those who are astray.",
      tafsirBn: "যাঁদের উপর আল্লাহ রহমত করেছেন তারা হলেন নবী-রাসূল ও সালেহ বা সৎকর্মশীল ব্যক্তিগণ। অপরদিকে ইহুদি ও খ্রিষ্টানদের মতো যারা সত্য জেনেও অবাধ্য হয়েছে তারা আল্লাহর রাগের শিকার হয়েছে এবং যারা ভুল পথে চলেছে তারা পথভ্রষ্ট।"
    }
  ],
  103: [ // Al-Asr
    {
      id: 1,
      verseNumber: 1,
      text: "وَالْعَصْرِ",
      pronunciationBn: "ওয়াল আসর",
      translationBn: "সময়ের শপথ,",
      translationEn: "By time,",
      tafsirBn: "আল্লাহ সময়ের শপথ করেছেন। মানুষের জীবন মূলত ক্ষণস্থায়ী সময়ের সমষ্টি। অবহেলায় সময় নষ্ট করা জীবনের সবচেয়ে বড় ক্ষতি।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
      pronunciationBn: "ইন্নাল ইন্সানা লাফী খুসর",
      translationBn: "নিশ্চয়ই মানুষ মহা ক্ষতিগ্রস্ততায় রয়েছে,",
      translationEn: "Indeed, mankind is in loss,",
      tafsirBn: "সাধারণভাবে পৃথিবীর অধিকাংশ মানুষ তাদের অমূল্য আয়ু অহেতুক কাজে ব্যয় করে চূড়ান্তভাবে ক্ষতিগ্রস্ত হচ্ছে।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
      pronunciationBn: "ইল্লাল্লাজিনা আমানু ওয়া আমিলুস সালিহাতি ওয়া তাওয়াসাও বিল হাক্কি ওয়া তাওয়াসাও বিসসাবর",
      translationBn: "তবে তারা ছাড়া, যারা ঈমান এনেছে, সৎকাজ করেছে এবং পরস্পরকে সত্যের উপদেশ দিয়েছে ও ধৈর্যের উপদেশ দিয়েছে।",
      translationEn: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.",
      tafsirBn: "ক্ষতিগ্রস্ততা থেকে বাঁচার জন্য চারটি শর্ত এখানে দেওয়া হয়েছে: ১. খাঁটি ঈমান, ২. নেক আমল, ৩. অন্যকে হকের পথে ডাকা, ৪. যেকোনো বিপদে ও নেক আমলে সবর বা ধৈর্য ধারণের উপদেশ দেওয়া।"
    }
  ],
  108: [ // Al-Kawthar
    {
      id: 1,
      verseNumber: 1,
      text: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
      pronunciationBn: "ইন্না আতায়নাকাল কাওসার",
      translationBn: "নিশ্চয়ই আমি আপনাকে কাউসার (অনন্ত প্রাচুর্য) দান করেছি।",
      translationEn: "Indeed, We have granted you, [O Muhammad], al-Kawthar.",
      tafsirBn: "কাউসার হলো জান্নাতের একটি অতি পুণ্যময় নহর বা ঝর্ণা, যা কেয়ামতের কঠিন দিনে রাসূল (সাঃ)-কে দান করা হবে। এর পানি দুধের চেয়ে সাদা এবং মধুর চেয়েও মিষ্টি।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
      pronunciationBn: "ফাসাল্লি লিরাব্বিকা ওয়ানহার",
      translationBn: "অতএব আপনার রবের উদ্দেশ্যেই সালাত আদায় করুন এবং কুরবানী করুন।",
      translationEn: "So pray to your Lord and sacrifice [to Him alone].",
      tafsirBn: "আল্লাহর নেয়ামতের কৃতজ্ঞতা স্বীকারে কেবল তাঁর জন্যই নামাজ আদায় ও কুরবানী করতে হবে। মূর্তিপূজারীদের মত কোনো গাইরুল্লাহর নামে উৎসর্গ করা যাবে না।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
      pronunciationBn: "ইন্না শানিয়াকা হুয়াল আবতার",
      translationBn: "নিশ্চয়ই আপনার শত্রুরাই তো নির্বংশ (লেজকাটা)।",
      translationEn: "Indeed, your enemy is the one cut off.",
      tafsirBn: "মক্কার কাফেররা রাসূল (সাঃ)-এর পুত্রসন্তান মারা যাওয়ার পর তাঁকে নির্বংশ বলে ঠাট্টা করত। আল্লাহ এই আয়াতে জানিয়ে দিলেন যে শত্রুরাই নির্বংশ ও ইতিহাস থেকে মুছে যাবে, আর নবীজীর আদর্শ ও অনুসারীরা কেয়ামত পর্যন্ত স্মরণীয় থাকবে।"
    }
  ],
  112: [ // Al-Ikhlas
    {
      id: 1,
      verseNumber: 1,
      text: "قُلْ هُوَ اللَّهُ أَحَدٌ",
      pronunciationBn: "কুল হুওয়াল্লাহু আহাদ",
      translationBn: "বলুন, তিনিই আল্লাহ, এক-অদ্বিতীয়।",
      translationEn: "Say, \"He is Allah, [who is] One.",
      tafsirBn: "আল্লাহর সত্তা এক, তাঁর কোনো অংশ বা অংশীদার নেই। তাঁর সাথে কারো তুলনা চলে না।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "اللَّهُ الصَّمَدُ",
      pronunciationBn: "আল্লাহু সামাদ",
      translationBn: "আল্লাহ কারো মুখাপেক্ষী নন, সবাই তাঁর মুখাপেক্ষী।",
      translationEn: "Allah, the Eternal Refuge.",
      tafsirBn: "সমাদ শব্দের অর্থ এমন এক মহান সত্তা, যাঁর কাছে সবাই সাহায্য প্রার্থনা করে কিন্তু তিনি স্বয়ংসম্পূর্ণ, অভাবমুক্ত।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      pronunciationBn: "লাম ইয়ালিদ ওয়া লাম ইউলাদ",
      translationBn: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি।",
      translationEn: "He neither begets nor is born,",
      tafsirBn: "আল্লাহর কোনো সন্তান বা বংশধর নেই এবং তিনি কারো থেকে সৃষ্টি হননি। তিনি অনাদি ও অনন্ত।"
    },
    {
      id: 4,
      verseNumber: 4,
      text: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
      pronunciationBn: "ওয়া লাম ইয়াকুল্লাহু কুফুয়ান আহাদ",
      translationBn: "এবং তাঁর সমতুল্য কেউই নেই।",
      translationEn: "And there is none co-equal or comparable unto Him.\"",
      tafsirBn: "গোটা সৃষ্টিজগতে কোনো মানুষ, ফেরেশতা বা জিন কোনো দিক থেকেই আল্লাহর গুণাবলী বা ক্ষমতার সমকক্ষ হতে পারে না।"
    }
  ],
  113: [ // Al-Falaq
    {
      id: 1,
      verseNumber: 1,
      text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
      pronunciationBn: "কুল আউজু বিরাব্বিল ফালাক",
      translationBn: "বলুন, আমি আশ্রয় প্রার্থনা করছি প্রভাতের রবের,",
      translationEn: "Say, \"I seek refuge in the Lord of daybreak",
      tafsirBn: "পবিত্র সকালে সমস্ত অন্ধকার কেটে যখন আলো ফোটে, আল্লাহ সেই মহিমান্বিত সকালের রব। তাঁর কাছেই আমরা আশ্রয় খুঁজি।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "مِنْ شَرِّ مَا خَلَقَ",
      pronunciationBn: "মিন শাররি মা খালাক",
      translationBn: "তিনি যা সৃষ্টি করেছেন তার অনিষ্ট হতে,",
      translationEn: "From the evil of that which He created",
      tafsirBn: "জগতে আল্লাহ অনেক উপকারী জিনিসের পাশাপাশি পরীক্ষা স্বরূপ ক্ষতিকর বস্তুও সৃষ্টি করেছেন। তাদের সব ধরনের অনিষ্ট থেকে আল্লাহর আশ্রয় চাওয়া জরুরি।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
      pronunciationBn: "ওয়া মিন শাররি গাসিকিন ইজা ওয়াকাব",
      translationBn: "এবং অন্ধকার রাতের অনিষ্ট হতে, যখন তা ছেয়ে যায়,",
      translationEn: "And from the evil of darkness when it settles",
      tafsirBn: "রাতের অন্ধকারে চোর, হিংস্র প্রাণী, শয়তান ও দুষ্ট জিনের উপদ্রব বেড়ে যায়। তাই এই অন্ধকার রাত ও রাতের অনিষ্টতা থেকে বাঁচার দোয়া।"
    },
    {
      id: 4,
      verseNumber: 4,
      text: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
      pronunciationBn: "ওয়া মিন শাররিন নাফফাসাতি ফিল উকাদ",
      translationBn: "এবং গিরায় ফুঁকদানকারী জাদুকর নারীদের অনিষ্ট হতে,",
      translationEn: "And from the evil of the blowers in knots",
      tafsirBn: "কালো জাদু, কুফরি ও জাদুটোনার অনিষ্টতা থেকে আল্লাহর সাহায্য প্রার্থনা। ইসলামে জাদুকরি সম্পূর্ণ নিষিদ্ধ ও মহাপাপ।"
    },
    {
      id: 5,
      verseNumber: 5,
      text: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      pronunciationBn: "ওয়া মিন শাররি হাসিদিন ইজা হাসাদ",
      translationBn: "এবং হিংসুকের অনিষ্ট হতে, যখন সে হিংসা করে।",
      translationEn: "And from the evil of an envier when he envies.\"",
      tafsirBn: "হিংসা মানুষের নেক আমলগুলোকে পুড়িয়ে ধ্বংস করে দেয়। হিংসুকের কুনজর ও অনিষ্টতা অত্যন্ত মারাত্মক, যা থেকে আল্লাহই রক্ষা করতে পারেন।"
    }
  ],
  114: [ // An-Nas
    {
      id: 1,
      verseNumber: 1,
      text: "قُل * أَعُوذُ بِرَبِّ النَّاسِ",
      pronunciationBn: "কুল আউজু বিরাব্বিন নাস",
      translationBn: "বলুন, আমি আশ্রয় প্রার্থনা করছি মানুষের রবের,",
      translationEn: "Say, \"I seek refuge in the Lord of mankind,",
      tafsirBn: "আল্লাহ মানুষের সৃষ্টিকর্তা ও লালনকর্তা। সমস্ত মানুষই তাঁর কাছে যেকোনো বিপদে আশ্রয় পায়।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "مَلِكِ النَّاسِ",
      pronunciationBn: "মালিকিন নাস",
      translationBn: "মানুষের অধিপতির,",
      translationEn: "The Sovereign of mankind,",
      tafsirBn: "তিনিই একমাত্র প্রকৃত রাজা বা শাসনকর্তা, যাঁর আইন ও ক্ষমতা সবার ওপরে এবং চিরন্তন।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "إِلَٰهِ النَّاسِ",
      pronunciationBn: "ইলাহিন নাস",
      translationBn: "মানুষের ইলাহ বা মাবুদের,",
      translationEn: "The God of mankind,",
      tafsirBn: "তিনিই একমাত্র উপাস্য, যার কাছে মানুষ ইবাদতের সাথে মস্তক নত করে এবং সাহায্য ভিক্ষা করে।"
    },
    {
      id: 4,
      verseNumber: 4,
      text: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      pronunciationBn: "মিন শাররিল ওয়াসওয়াসিল খান্নাস",
      translationBn: "আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট হতে,",
      translationEn: "From the evil of the retreating whisperer -",
      tafsirBn: "শয়তান মানুষকে প্রলোভন ও কুচিন্তা দেয় এবং আল্লাহর নাম নিলে বা আশ্রয় চাইলে পিছিয়ে যায় বা লুকিয়ে পড়ে। সেই ক্ষতিকর কুমন্ত্রণাদাতা থেকে বাঁচার আহ্বান।"
    },
    {
      id: 5,
      verseNumber: 5,
      text: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
      pronunciationBn: "আল্লাজি ইউওয়াসউইসু ফি সুদুরিন নাস",
      translationBn: "যে মানুষের অন্তরে কুমন্ত্রণা দেয়,",
      translationEn: "Who whispers [evil] into the breasts of mankind -",
      tafsirBn: "শয়তান সরাসরি মানুষের মনের ভেতর খারাপ চিন্তা, লোভ ও সন্দেহের জন্ম দিয়ে মানুষকে ভালো পথ থেকে বিচ্যুত করে।"
    },
    {
      id: 6,
      verseNumber: 6,
      text: "مِنَ الْجِنَّةِ وَالنَّاسِ",
      pronunciationBn: "মিনাল জিন্নাতি ওয়ান নাস",
      translationBn: "জ্বিন এবং মানুষের মধ্য হতে।",
      translationEn: "From among the jinn and mankind.\"",
      tafsirBn: "কুমন্ত্রণাদাতা বা ভুল পথে নিয়ে যাওয়া প্ররোচনাকারী কেবল অদৃশ্য জিন শয়তানই নয়, বরং মানুষের বেশেও বহু কুপ্ররোচনাকারী ও অসৎ বন্ধু থাকে, যারা মানুষকে আল্লাহর স্মরণ থেকে দূরে ঠেলে দেয়।"
    }
  ],
  // Placeholder/Index support for other Surahs to ensure complete integrity without failures
  2: [
    {
      id: 1,
      verseNumber: 1,
      text: "الم",
      pronunciationBn: "আলিফ-লাম-মীম",
      translationBn: "আলিফ-লাম-মীম। (রহস্যময় হরফ যার অর্থ কেবল আল্লাহই ভালো জানেন।)",
      translationEn: "Alif, Lam, Meem.",
      tafsirBn: "এগুলোকে হরুফে মুকাত্তাআ বলা হয়। কুরআনের ২৯টি সূরার শুরুতে এমন কিছু শব্দ এসেছে। এগুলো এক একটি অলৌকিক নিদর্শন।"
    }
  ],
  3: [
    {
      id: 1,
      verseNumber: 1,
      text: "الم",
      pronunciationBn: "আলিফ-লাম-মীম",
      translationBn: "আলিফ-লাম-মীম।",
      translationEn: "Alif, Lam, Meem.",
      tafsirBn: "হরুফে মুকাত্তাআ বা সংক্ষিপ্ত বর্ণমালা।"
    }
  ],
  36: [ // Ya-sin
    {
      id: 1,
      verseNumber: 1,
      text: "يس",
      pronunciationBn: "ইয়া-সীন",
      translationBn: "ইয়া-সীন। (রহস্যময় হরফ যার অর্থ কেবল আল্লাহই ভালো জানেন।)",
      translationEn: "Ya, Seen.",
      tafsirBn: "হরুফে মুকাত্তাআ। এই সূরাকে কুরআনের হৃদয় বা প্রাণ বলা হয়ে থাকে।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "وَالْقُرْآنِ الْحَكِيمِ",
      pronunciationBn: "ওয়াল কুরআনিল হাকিম",
      translationBn: "প্রজ্ঞাপূর্ণ কুরআনের শপথ,",
      translationEn: "By the wise Qur'an,",
      tafsirBn: "আল্লাহ হিকমত ও জ্ঞান-বিজ্ঞানে ভরপুর আল-কুরআনের শপথ করেছেন।"
    },
    {
      id: 3,
      verseNumber: 3,
      text: "إِنَّكَ لَمِنَ الْمُرْسَلِينَ",
      pronunciationBn: "ইন্নাকা লামিনাল মুরসালিন",
      translationBn: "নিশ্চয়ই আপনি প্রেরিত রাসূলদের একজন,",
      translationEn: "Indeed you, [O Muhammad], are of the messengers,",
      tafsirBn: "নবীজী যে আল্লাহর সত্য নবী ও রাসূল, এই আয়াত তার অকাট্য সাক্ষ্য দেয়।"
    },
    {
      id: 4,
      verseNumber: 4,
      text: "عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
      pronunciationBn: "আলা সিরাতিম মুস্তাকিম",
      translationBn: "সরল পথের ওপর প্রতিষ্ঠিত।",
      translationEn: "On a straight path.",
      tafsirBn: "রাসূলুল্লাহ (সাঃ) যে জীবনধারা প্রচার করেছেন তা হলো সিরাতুল মুস্তাকিম।"
    }
  ],
  67: [ // Al-Mulk
    {
      id: 1,
      verseNumber: 1,
      text: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
      pronunciationBn: "তাবারাকাল্লাজি বিয়াদিহিল মূলকু ওয়াহুওয়া আলা কুল্লি শাইয়িন কাদির",
      translationBn: "পরম কল্যাণময় তিনি, যাঁর হাতে রয়েছে রাজত্ব। আর তিনি সর্ববিষয়ে সর্বশক্তিমান।",
      translationEn: "Blessed is He in whose hand is dominion, and He is over all things competent -",
      tafsirBn: "আল্লাহ অতি বরকতময় ও প্রশংসিত। মহাবিশ্বের সার্বভৌম ক্ষমতা একমাত্র তাঁরই এবং তিনি যা ইচ্ছা তাই করতে পারেন।"
    },
    {
      id: 2,
      verseNumber: 2,
      text: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ",
      pronunciationBn: "আল্লাজি খালাকাল মাউতা ওয়াল হাইয়াতা লিইয়াবলুয়াকুম আইয়্যুকুম আহসানুল আমালা, ওয়াহুওয়াল আজিজুল গাফুর",
      translationBn: "যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন, যাতে তোমাদের পরীক্ষা করেন যে কে তোমাদের মধ্যে আমলে উত্তম? আর তিনি মহাপরাক্রমশালী, অত্যন্ত ক্ষমাশীল।",
      translationEn: "[He] who created death and life to test you [as to] which of you is best in deed - and He is the Exalted in Might, the Forgiving -",
      tafsirBn: "জীবন ও মৃত্যুর একমাত্র উদ্দেশ্য হলো মানুষকে ভালো কাজে পরীক্ষা করা। মৃত্যুর মাধ্যমে পরীক্ষা শেষ হয় ও পরকাল শুরু হয়।"
    }
  ]
};
