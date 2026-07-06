import { PrayerTime, District } from '../types';

interface BaseTimes {
  fajr: string;    // HH:MM (24h)
  sunrise: string; // HH:MM (24h)
  dhuhr: string;   // HH:MM (24h)
  asr: string;     // HH:MM (24h)
  maghrib: string; // HH:MM (24h)
  isha: string;    // HH:MM (24h)
}

// Dhaka reference prayer times for the 1st and 15th of each month.
// This allows high-precision linear interpolation for any day of the year.
const baseDhakaTimetable: { [month: number]: { 1: BaseTimes; 15: BaseTimes } } = {
  1: { // January
    1:  { fajr: "05:22", sunrise: "06:42", dhuhr: "12:05", asr: "15:58", maghrib: "17:23", isha: "18:43" },
    15: { fajr: "05:24", sunrise: "06:44", dhuhr: "12:11", asr: "16:07", maghrib: "17:33", isha: "18:52" }
  },
  2: { // February
    1:  { fajr: "05:21", sunrise: "06:39", dhuhr: "12:15", asr: "16:17", maghrib: "17:45", isha: "19:02" },
    15: { fajr: "05:13", sunrise: "06:30", dhuhr: "12:16", asr: "16:24", maghrib: "17:55", isha: "19:10" }
  },
  3: { // March
    1:  { fajr: "05:01", sunrise: "06:17", dhuhr: "12:15", asr: "16:29", maghrib: "18:03", isha: "19:17" },
    15: { fajr: "04:47", sunrise: "06:03", dhuhr: "12:12", asr: "16:32", maghrib: "18:10", isha: "19:23" }
  },
  4: { // April
    1:  { fajr: "04:29", sunrise: "05:46", dhuhr: "12:07", asr: "16:34", maghrib: "18:18", isha: "19:32" },
    15: { fajr: "04:15", sunrise: "05:32", dhuhr: "12:04", asr: "16:35", maghrib: "18:25", isha: "19:40" }
  },
  5: { // May
    1:  { fajr: "04:01", sunrise: "05:20", dhuhr: "12:01", asr: "16:37", maghrib: "18:32", isha: "19:50" },
    15: { fajr: "03:52", sunrise: "05:12", dhuhr: "12:01", asr: "16:40", maghrib: "18:39", isha: "19:59" }
  },
  6: { // June
    1:  { fajr: "03:47", sunrise: "05:09", dhuhr: "12:03", asr: "16:46", maghrib: "18:48", isha: "20:09" },
    15: { fajr: "03:47", sunrise: "05:10", dhuhr: "12:06", asr: "16:51", maghrib: "18:53", isha: "20:15" }
  },
  7: { // July
    1:  { fajr: "03:51", sunrise: "05:14", dhuhr: "12:09", asr: "16:54", maghrib: "18:54", isha: "20:16" },
    15: { fajr: "03:57", sunrise: "05:20", dhuhr: "12:10", asr: "16:53", maghrib: "18:51", isha: "20:12" }
  },
  8: { // August
    1:  { fajr: "04:06", sunrise: "05:27", dhuhr: "12:09", asr: "16:48", maghrib: "18:42", isha: "20:01" },
    15: { fajr: "04:13", sunrise: "05:33", dhuhr: "12:06", asr: "16:41", maghrib: "18:31", isha: "19:49" }
  },
  9: { // September
    1:  { fajr: "04:20", sunrise: "05:39", dhuhr: "12:01", asr: "16:29", maghrib: "18:15", isha: "19:32" },
    15: { fajr: "04:24", sunrise: "05:43", dhuhr: "11:56", asr: "16:17", maghrib: "18:01", isha: "19:17" }
  },
  10: { // October
    1:  { fajr: "04:29", sunrise: "05:49", dhuhr: "11:51", asr: "16:02", maghrib: "17:45", isha: "19:01" },
    15: { fajr: "04:34", sunrise: "05:54", dhuhr: "11:47", asr: "15:49", maghrib: "17:33", isha: "18:49" }
  },
  11: { // November
    1:  { fajr: "04:42", sunrise: "06:03", dhuhr: "11:45", asr: "15:36", maghrib: "17:22", isha: "18:39" },
    15: { fajr: "04:51", sunrise: "06:13", dhuhr: "11:46", asr: "15:28", maghrib: "17:16", isha: "18:35" }
  },
  12: { // December
    1:  { fajr: "05:02", sunrise: "06:25", dhuhr: "11:51", asr: "15:26", maghrib: "17:16", isha: "18:37" },
    15: { fajr: "05:12", sunrise: "06:34", dhuhr: "11:58", asr: "15:30", maghrib: "17:20", isha: "18:40" }
  }
};

// Convert "HH:MM" string to minutes from midnight
function timeToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

// Convert minutes from midnight to "HH:MM" 24h string
function minutesToTimeStr(minutes: number): string {
  // Handle overflow/underflow
  const adjustedMinutes = (minutes + 1440) % 1440;
  const hours = Math.floor(adjustedMinutes / 60);
  const mins = adjustedMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

// Format 24h string to beautiful 12h string with AM/PM
export function formatTo12Hour(time24: string, language: 'bn' | 'en' = 'en'): string {
  const [hours, minutes] = time24.split(':').map(Number);
  const isPm = hours >= 12;
  const displayHours = hours % 12 || 12;
  const period = isPm 
    ? (language === 'bn' ? 'অপরাহ্ন' : 'PM') 
    : (language === 'bn' ? 'পূর্বাহ্ন' : 'AM');
  
  const formattedMinutes = String(minutes).padStart(2, '0');
  
  if (language === 'bn') {
    const translateDigits = (numStr: string) => {
      const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return numStr.split('').map(char => bnDigits[Number(char)] || char).join('');
    };
    return `${translateDigits(String(displayHours))}:${translateDigits(formattedMinutes)} ${period}`;
  }
  
  return `${displayHours}:${formattedMinutes} ${period}`;
}

// Dynamic prayer time calculation for a given date and district
export function calculatePrayerTimes(date: Date, district: District): PrayerTime[] {
  const month = date.getMonth() + 1; // 1-indexed
  const day = date.getDate();
  
  const monthData = baseDhakaTimetable[month];
  if (!monthData) return [];

  let t1: BaseTimes;
  let t2: BaseTimes;
  let weight = 0;

  if (day < 15) {
    t1 = monthData[1];
    t2 = monthData[15];
    weight = (day - 1) / 14;
  } else {
    t1 = monthData[15];
    // Next point is 1st of next month
    const nextMonth = month === 12 ? 1 : month + 1;
    t2 = baseDhakaTimetable[nextMonth][1];
    
    // Total days in current month to interpolate correctly
    const daysInMonth = new Date(date.getFullYear(), month, 0).getDate();
    weight = (day - 15) / (daysInMonth - 14);
  }

  // Linear interpolation function
  const interpolateTime = (key: keyof BaseTimes): number => {
    const m1 = timeToMinutes(t1[key]);
    const m2 = timeToMinutes(t2[key]);
    
    // Handle modular arithmetic for times near midnight if any (not applicable here, but good practice)
    let diff = m2 - m1;
    if (diff > 720) diff -= 1440;
    if (diff < -720) diff += 1440;
    
    return m1 + diff * weight;
  };

  const fajrMinutesDhaka = interpolateTime('fajr');
  const sunriseMinutesDhaka = interpolateTime('sunrise');
  const dhuhrMinutesDhaka = interpolateTime('dhuhr');
  const asrMinutesDhaka = interpolateTime('asr');
  const maghribMinutesDhaka = interpolateTime('maghrib');
  const ishaMinutesDhaka = interpolateTime('isha');

  // Offset adjustment for the specific district
  // If offsetMinutes is +5, Fajr is 5 minutes later than Dhaka.
  // We add offsetMinutes to each prayer time.
  const adjust = district.offsetMinutes;

  const fajr = minutesToTimeStr(fajrMinutesDhaka + adjust);
  const sunrise = minutesToTimeStr(sunriseMinutesDhaka + adjust);
  const dhuhr = minutesToTimeStr(dhuhrMinutesDhaka + adjust);
  const asr = minutesToTimeStr(asrMinutesDhaka + adjust);
  const maghrib = minutesToTimeStr(maghribMinutesDhaka + adjust);
  const isha = minutesToTimeStr(ishaMinutesDhaka + adjust);

  // Tahajjud (usually middle of night or last third) and Ishraq (sunrise + 15 mins)
  const ishraq = minutesToTimeStr(sunriseMinutesDhaka + adjust + 15);

  return [
    { id: 'fajr', nameBn: 'ফজর (সাহরী শেষ)', nameEn: 'Fajr (Sehri End)', time24: fajr, time: formatTo12Hour(fajr) },
    { id: 'sunrise', nameBn: 'সূর্যোদয়', nameEn: 'Sunrise', time24: sunrise, time: formatTo12Hour(sunrise) },
    { id: 'ishraq', nameBn: 'ইশরাক', nameEn: 'Ishraq', time24: ishraq, time: formatTo12Hour(ishraq) },
    { id: 'dhuhr', nameBn: 'যোহর', nameEn: 'Dhuhr', time24: dhuhr, time: formatTo12Hour(dhuhr) },
    { id: 'asr', nameBn: 'আসর', nameEn: 'Asr', time24: asr, time: formatTo12Hour(asr) },
    { id: 'maghrib', nameBn: 'মাগরিব (ইফতার)', nameEn: 'Maghrib (Iftar)', time24: maghrib, time: formatTo12Hour(maghrib) },
    { id: 'isha', nameBn: 'এশা', nameEn: 'Isha', time24: isha, time: formatTo12Hour(isha) },
  ];
}

// Convert English numbers to Bangla digits
export function toBanglaNumber(num: number | string): string {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).split('').map(char => bnDigits[Number(char)] || char).join('');
}

// Get Hijri Date estimation offline
export function getHijriDate(date: Date): { day: number; monthBn: string; monthEn: string; year: number } {
  // Approximate conversion: AH 1447 began around June 17, 2025.
  // Let's use a standard approximation algorithm:
  // Julian Day calculation
  let m = date.getMonth() + 1;
  let d = date.getDate();
  let y = date.getFullYear();
  
  if (m < 3) {
    y -= 1;
    m += 12;
  }
  
  let a = Math.floor(y / 100);
  let b = Math.floor(a / 4);
  let c = 2 - a + b;
  let e = Math.floor(365.25 * (y + 4716));
  let f = Math.floor(30.6001 * (m + 1));
  let jd = c + d + e + f - 1524.5;
  
  // Hijri adjustment
  const jdAdjustment = 57; // Tuning constant for precision
  let epoch = 1948439.5;
  let l = Math.floor(jd - epoch + jdAdjustment);
  let cyc = Math.floor(l / 10631);
  l = l - 10631 * cyc;
  let j = Math.floor((l - 30) / 354.36667);
  l = l - Math.round(354.36667 * j + 30);
  let hMonth = Math.floor((l - 29) / 29.5);
  let hDay = l - Math.round(29.5 * hMonth + 29);
  let hYear = 30 * cyc + j + 1;
  
  if (hDay <= 0) {
    hMonth -= 1;
    if (hMonth < 0) {
      hMonth = 11;
      hYear -= 1;
    }
    hDay = 30; // approx
  }
  
  const hijriMonthsBn = [
    'মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জুমাদাল উলা', 'জুমাদাস সানি',
    'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ্জ'
  ];
  
  const hijriMonthsEn = [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Awwal', 'Jumada al-Thani',
    'Rajab', 'Sha\'ban', 'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
  ];
  
  return {
    day: hDay,
    monthBn: hijriMonthsBn[hMonth] || 'রমজান',
    monthEn: hijriMonthsEn[hMonth] || 'Ramadan',
    year: hYear
  };
}
