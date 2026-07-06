import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Navigation, Compass, MapPin, Info, ArrowUp } from 'lucide-react';
import { Language, District } from '../types';
import { districts } from '../data/districts';

interface QiblaViewProps {
  language: Language;
  selectedDistrict: District;
}

// Kaaba Coordinates
const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

// Calculate bearing to Mecca (Kaaba)
// Great Circle formula
export function calculateQiblaBearing(lat: number, lng: number): number {
  const phi1 = (lat * Math.PI) / 180;
  const phi2 = (KAABA_LAT * Math.PI) / 180;
  const deltaLambda = ((KAABA_LNG - lng) * Math.PI) / 180;

  const y = Math.sin(deltaLambda);
  const x =
    Math.cos(phi1) * Math.tan(phi2) -
    Math.sin(phi1) * Math.cos(deltaLambda);

  let qiblaRad = Math.atan2(y, x);
  let qiblaDeg = (qiblaRad * 180) / Math.PI;
  
  // Normalize to 0-360 degrees
  return (qiblaDeg + 360) % 360;
}

export default function QiblaView({ language, selectedDistrict }: QiblaViewProps) {
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsActive, setGpsActive] = useState<boolean>(false);
  const [bearing, setBearing] = useState<number>(0);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [headingPermission, setHeadingPermission] = useState<string>('unknown');
  const [manualAngle, setManualAngle] = useState<number>(0);

  // Calculate default bearing based on district or GPS
  useEffect(() => {
    const lat = gpsLocation ? gpsLocation.lat : selectedDistrict.lat;
    const lng = gpsLocation ? gpsLocation.lng : selectedDistrict.lng;
    const computed = calculateQiblaBearing(lat, lng);
    setBearing(computed);
  }, [selectedDistrict, gpsLocation]);

  // Request GPS coordinates
  const handleRequestGps = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setGpsActive(true);
        },
        (error) => {
          console.warn("GPS request rejected or failed, falling back to district: ", error);
          alert(language === 'bn' 
            ? "জিপিএস সংযোগ ব্যর্থ হয়েছে। জেলা-ভিত্তিক ডিফল্ট অবস্থান ব্যবহার করা হচ্ছে।" 
            : "GPS location retrieval failed. Using district default location."
          );
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      alert(language === 'bn' ? "আপনার ব্রাউজারটি জিপিএস সমর্থন করে না।" : "Your browser does not support GPS location.");
    }
  };

  // Listen to Device Orientation for real compass heading on mobile
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      // webkitCompassHeading is specific to iOS Safari
      const heading = (e as any).webkitCompassHeading !== undefined
        ? (e as any).webkitCompassHeading
        : (e.alpha !== null ? 360 - e.alpha : null); // alpha is counter-clockwise

      if (heading !== null) {
        setDeviceHeading(heading);
      }
    };

    // iOS 13+ requires explicit permission for DeviceOrientation
    const requestDeviceOrientationPermission = async () => {
      if (
        typeof (DeviceOrientationEvent as any).requestPermission === 'function'
      ) {
        try {
          const permissionState = await (DeviceOrientationEvent as any).requestPermission();
          setHeadingPermission(permissionState);
          if (permissionState === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation);
          }
        } catch (error) {
          console.error("Orientation permission failed", error);
        }
      } else {
        setHeadingPermission('granted');
        window.addEventListener('deviceorientation', handleOrientation);
      }
    };

    requestDeviceOrientationPermission();

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const currentCompassAngle = deviceHeading !== null ? deviceHeading : manualAngle;
  // Needle points to Mecca.
  // Since needle points relative to the phone, we subtract the device's heading (north angle) and add the Qibla bearing
  const needleRotation = (bearing - currentCompassAngle + 360) % 360;

  // Check if we are aligned within 5 degrees of Kaaba
  const isAligned = Math.abs((needleRotation + 180) % 360 - 180) < 6;

  return (
    <div id="qibla-container" className="flex flex-col items-center justify-between min-h-[75vh] w-full max-w-lg mx-auto p-4 sm:p-6 bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-100 dark:border-zinc-900 shadow-xl transition-all duration-300">
      
      {/* HEADER PANEL */}
      <div className="w-full flex items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-4">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
          <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
            {language === 'bn' ? 'কিবলা কম্পাস' : 'Qibla Direction'}
          </h2>
        </div>
        <button
          id="qibla-gps-trigger"
          onClick={handleRequestGps}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 ${gpsActive ? 'bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400' : 'bg-zinc-50 border-zinc-100 hover:bg-zinc-100 text-zinc-600 dark:bg-zinc-900/60 dark:border-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900'}`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>{gpsActive ? (language === 'bn' ? 'জিপিএস সক্রিয়' : 'GPS Active') : (language === 'bn' ? 'জিপিএস দিয়ে খুঁজুন' : 'Use GPS')}</span>
        </button>
      </div>

      {/* METRIC CARD */}
      <div className="w-full bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-900/80 p-4 rounded-2xl flex flex-col items-center justify-center gap-1 mt-4 text-center">
        <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider font-sans">
          {language === 'bn' ? 'কিবলার সঠিক কোণ' : 'Qibla Bearing'}
        </span>
        <span className="text-3xl font-extrabold text-zinc-900 dark:text-emerald-400 font-mono">
          {language === 'bn' ? `${Math.round(bearing).toLocaleString('bn-BD')}°` : `${Math.round(bearing)}°`}
        </span>
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-sans flex items-center gap-1">
          <Navigation className="w-3 h-3 text-emerald-600" />
          {gpsActive 
            ? (language === 'bn' ? 'আপনার বর্তমান নিখুঁত অবস্থান থেকে' : 'From your precise GPS location')
            : (language === 'bn' ? `ডিফল্ট জেলা: ${selectedDistrict.nameBn} থেকে` : `Default District: ${selectedDistrict.nameEn}`)}
        </span>
      </div>

      {/* COMPASS AREA */}
      <div className="relative my-6 flex items-center justify-center w-[250px] h-[250px] sm:w-[280px] sm:h-[280px]">
        {/* Alignment indicator light ring */}
        <div className={`absolute w-[236px] h-[236px] sm:w-[266px] sm:h-[266px] rounded-full border transition-all duration-300 ${isAligned ? 'border-emerald-500/50 bg-emerald-500/5 shadow-2xl dark:bg-emerald-950/10' : 'border-zinc-100/50 dark:border-zinc-900/30'}`} />

        {/* Ring numbers */}
        <div className="absolute inset-0 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-full scale-[0.9] pointer-events-none" />

        {/* Outer compass dial (rotates with device heading, or manually) */}
        <motion.div
          className="absolute w-full h-full flex items-center justify-center"
          animate={{ rotate: -currentCompassAngle }}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
        >
          {/* Compass Dial markings */}
          <div className="absolute top-2 font-bold text-red-500 text-xs sm:text-sm font-sans select-none">N</div>
          <div className="absolute right-2 font-bold text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm font-sans select-none">E</div>
          <div className="absolute bottom-2 font-bold text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm font-sans select-none">S</div>
          <div className="absolute left-2 font-bold text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm font-sans select-none">W</div>

          {/* Compass ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <div
              key={deg}
              className="absolute w-1 h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full"
              style={{
                transform: `rotate(${deg}deg) translateY(-116px)`,
                height: deg % 90 === 0 ? '8px' : '4px',
                width: deg % 90 === 0 ? '2px' : '1px',
              }}
            />
          ))}
        </motion.div>

        {/* Qibla Needle (points to Kaaba always) */}
        <motion.div
          className="relative w-[180px] h-[180px] flex items-center justify-center z-20"
          animate={{ rotate: needleRotation }}
          transition={{ type: 'spring', stiffness: 50, damping: 12 }}
        >
          {/* Beautiful Kaaba Needle Icon */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* The line pointing to Kaaba */}
            <div className="w-[4px] h-[90px] bg-emerald-600 dark:bg-emerald-500 rounded-full origin-bottom -translate-y-[45px] relative">
              {/* Arrow head */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[4px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-emerald-600 dark:border-b-emerald-500" />
            </div>
            
            {/* Reverse balance needle (pointing south relative) */}
            <div className="w-[3px] h-[45px] bg-zinc-300 dark:bg-zinc-700 rounded-full origin-top translate-y-[22.5px]" />
          </div>

          {/* Golden Center Hub representing Kaaba */}
          <div className="w-10 h-10 rounded-full bg-zinc-950 border-2 border-amber-400 flex items-center justify-center shadow-lg pointer-events-none z-30">
            {/* Small Kaaba graphic representation */}
            <div className="w-5 h-5 bg-zinc-900 border border-amber-500/80 rounded flex flex-col justify-between items-center p-0.5 overflow-hidden">
              <div className="w-full h-1 bg-amber-400 rounded-t" />
              <div className="text-[6px] font-sans font-bold text-amber-400 leading-none">🕋</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ALIGNMENT NOTIFICATION CHIP */}
      <div className="h-10 flex items-center justify-center my-1">
        {isAligned && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-1.5 rounded-full bg-emerald-500 text-white font-sans text-xs font-bold tracking-tight flex items-center gap-1.5 shadow-md"
          >
            <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
            <span>{language === 'bn' ? 'সঠিক কিবলা দিকে মুখ করেছেন!' : 'Aligned with Qibla!'}</span>
          </motion.div>
        )}
      </div>

      {/* MANUAL CONTROLS IF NO SENSOR IS DETECTED */}
      {deviceHeading === null && (
        <div className="w-full bg-zinc-50 dark:bg-zinc-900/30 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-900/60 mt-2">
          <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-1 mb-2 font-sans">
            <Info className="w-3.5 h-3.5 text-zinc-400" />
            <span>{language === 'bn' ? 'দিকনির্ণয় টিপস' : 'Manual Alignment'}</span>
          </div>
          <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400 mb-3 font-sans">
            {language === 'bn' 
              ? 'যদি আপনার ডিভাইসে কম্পাস সেন্সর কাজ না করে, নিচের স্লাইডার দিয়ে আপনার বর্তমান ফোনের অবস্থান উত্তর দিকের সাপেক্ষে ঘুরিয়ে কিবলা মিলিয়ে নিন।' 
              : 'If device compass sensors are unavailable, rotate the slider below based on your phone\'s position relative to True North to find the Qibla.'}
          </p>
          <div className="flex items-center gap-3 w-full">
            <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 font-mono">0°</span>
            <input
              id="qibla-manual-slider"
              type="range"
              min="0"
              max="359"
              value={manualAngle}
              onChange={(e) => setManualAngle(Number(e.target.value))}
              className="flex-1 accent-emerald-600 cursor-pointer h-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-800"
            />
            <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 font-mono">360°</span>
          </div>
          <div className="text-center text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mt-2 font-mono">
            {language === 'bn' ? `কম্পাস কোণ: ${manualAngle.toLocaleString('bn-BD')}°` : `Compass Heading: ${manualAngle}°`}
          </div>
        </div>
      )}

      {/* DESCRIPTIVE FOOTNOTE */}
      <div className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-normal text-center mt-4 max-w-xs font-sans">
        {language === 'bn' 
          ? 'কিবলা সঠিক কোণে মিলাতে আপনার ফোনটিকে সম্পূর্ণ সমান্তরাল (ফ্ল্যাট) ও সোজা করে ধরুন এবং বিদ্যুৎচৌম্বকীয় ক্ষেত্র থেকে দূরে রাখুন।' 
          : 'Hold your device flat and level away from metallic/electromagnetic interference to assure accurate compass operations.'}
      </div>

    </div>
  );
}
