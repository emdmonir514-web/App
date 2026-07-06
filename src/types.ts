export type Language = 'bn' | 'en';

export interface District {
  id: string;
  nameBn: string;
  nameEn: string;
  lat: number;
  lng: number;
  offsetMinutes: number; // Offset in minutes from Dhaka
}

export interface PrayerTime {
  id: string;
  nameBn: string;
  nameEn: string;
  time: string; // "HH:MM" 24h or 12h format
  time24: string; // "HH:MM" 24h format for calculators
}

export interface SurahIndex {
  id: number;
  nameAr: string;
  nameEn: string;
  nameBn: string;
  meaningEn: string;
  meaningBn: string;
  totalVerses: number;
  revelationType: 'Meccan' | 'Medinan';
}

export interface Ayah {
  id: number;
  verseNumber: number;
  text: string;
  pronunciationBn: string;
  translationBn: string;
  translationEn: string;
  tafsirBn: string; // explanation / brief discussion
}

export interface SurahContent extends SurahIndex {
  ayahs: Ayah[];
}

export interface Hadith {
  id: number;
  narratorBn: string;
  narratorEn: string;
  textBn: string;
  textEn: string;
  sourceBn: string;
  sourceEn: string;
  categoryBn: string;
  categoryEn: string;
}

export interface Dua {
  id: number;
  titleBn: string;
  titleEn: string;
  arabic: string;
  pronunciationBn: string;
  translationBn: string;
  translationEn: string;
  referenceBn: string;
  referenceEn: string;
  benefitBn?: string;
  benefitEn?: string;
}

export interface DhikrItem {
  id: string;
  arabic: string;
  transliterationBn: string;
  transliterationEn: string;
  meaningBn: string;
  meaningEn: string;
  count: number;
  target: number;
}
