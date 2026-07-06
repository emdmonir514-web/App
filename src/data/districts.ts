import { District } from '../types';

export const divisions = {
  dhaka: { bn: 'ঢাকা', en: 'Dhaka' },
  chittagong: { bn: 'চট্টগ্রাম', en: 'Chittagong' },
  rajshahi: { bn: 'রাজশাহী', en: 'Rajshahi' },
  khulna: { bn: 'খুলনা', en: 'Khulna' },
  barisal: { bn: 'বরিশাল', en: 'Barisal' },
  sylhet: { bn: 'সিলেট', en: 'Sylhet' },
  rangpur: { bn: 'রংপুর', en: 'Rangpur' },
  mymensingh: { bn: 'ময়মনসিংহ', en: 'Mymensingh' },
};

export const districts: (District & { division: string })[] = [
  // DHAKA DIVISION
  { id: 'dhaka', nameBn: 'ঢাকা', nameEn: 'Dhaka', lat: 23.8103, lng: 90.4125, offsetMinutes: 0, division: 'dhaka' },
  { id: 'gazipur', nameBn: 'গাজীপুর', nameEn: 'Gazipur', lat: 23.9999, lng: 90.4203, offsetMinutes: 0, division: 'dhaka' },
  { id: 'narayanganj', nameBn: 'নারায়ণগঞ্জ', nameEn: 'Narayanganj', lat: 23.6238, lng: 90.5000, offsetMinutes: -1, division: 'dhaka' },
  { id: 'tangail', nameBn: 'টাঙ্গাইল', nameEn: 'Tangail', lat: 24.2513, lng: 89.9167, offsetMinutes: 2, division: 'dhaka' },
  { id: 'narsingdi', nameBn: 'নরসিংদী', nameEn: 'Narsingdi', lat: 23.9229, lng: 90.7177, offsetMinutes: -1, division: 'dhaka' },
  { id: 'munshiganj', nameBn: 'মুন্সীগঞ্জ', nameEn: 'Munshiganj', lat: 23.5422, lng: 90.5305, offsetMinutes: 0, division: 'dhaka' },
  { id: 'manikganj', nameBn: 'মানিকগঞ্জ', nameEn: 'Manikganj', lat: 23.8644, lng: 89.9967, offsetMinutes: 2, division: 'dhaka' },
  { id: 'faridpur', nameBn: 'ফরিদপুর', nameEn: 'Faridpur', lat: 23.6071, lng: 89.8429, offsetMinutes: 3, division: 'dhaka' },
  { id: 'gopalganj', nameBn: 'গোপালগঞ্জ', nameEn: 'Gopalganj', lat: 23.0074, lng: 89.8250, offsetMinutes: 3, division: 'dhaka' },
  { id: 'madaripur', nameBn: 'মাদারীপুর', nameEn: 'Madaripur', lat: 23.1641, lng: 90.1896, offsetMinutes: 1, division: 'dhaka' },
  { id: 'shariatpur', nameBn: 'শরীয়তপুর', nameEn: 'Shariatpur', lat: 23.2423, lng: 90.3533, offsetMinutes: 1, division: 'dhaka' },
  { id: 'rajbari', nameBn: 'রাজবাড়ী', nameEn: 'Rajbari', lat: 23.7574, lng: 89.6444, offsetMinutes: 4, division: 'dhaka' },
  { id: 'kishoreganj', nameBn: 'কিশোরগঞ্জ', nameEn: 'Kishoreganj', lat: 24.4310, lng: 90.7874, offsetMinutes: -2, division: 'dhaka' },

  // CHITTAGONG DIVISION
  { id: 'chittagong', nameBn: 'চট্টগ্রাম', nameEn: 'Chittagong', lat: 22.3569, lng: 91.7832, offsetMinutes: -5, division: 'chittagong' },
  { id: 'coxsbazar', nameBn: 'কক্সবাজার', nameEn: 'Cox\'s Bazar', lat: 21.4272, lng: 92.0058, offsetMinutes: -6, division: 'chittagong' },
  { id: 'comilla', nameBn: 'কুমিল্লা', nameEn: 'Comilla', lat: 23.4607, lng: 91.1809, offsetMinutes: -3, division: 'chittagong' },
  { id: 'feni', nameBn: 'ফেনী', nameEn: 'Feni', lat: 23.0159, lng: 91.3976, offsetMinutes: -4, division: 'chittagong' },
  { id: 'brahmanbaria', nameBn: 'ব্রাহ্মণবাড়িয়া', nameEn: 'Brahmanbaria', lat: 23.9573, lng: 91.1119, offsetMinutes: -3, division: 'chittagong' },
  { id: 'chandpur', nameBn: 'চাঁদপুর', nameEn: 'Chandpur', lat: 23.2321, lng: 90.6631, offsetMinutes: -1, division: 'chittagong' },
  { id: 'lakshmipur', nameBn: 'লক্ষ্মীপুর', nameEn: 'Lakshmipur', lat: 22.9426, lng: 90.8417, offsetMinutes: -2, division: 'chittagong' },
  { id: 'noakhali', nameBn: 'নোয়াখালী', nameEn: 'Noakhali', lat: 22.8698, lng: 91.0991, offsetMinutes: -3, division: 'chittagong' },
  { id: 'rangamati', nameBn: 'রাঙ্গামাটি', nameEn: 'Rangamati', lat: 22.6574, lng: 92.1798, offsetMinutes: -6, division: 'chittagong' },
  { id: 'khagrachhari', nameBn: 'খাগড়াছড়ি', nameEn: 'Khagrachhari', lat: 23.1192, lng: 91.9841, offsetMinutes: -5, division: 'chittagong' },
  { id: 'bandarban', nameBn: 'বান্দরবান', nameEn: 'Bandarban', lat: 22.1953, lng: 92.2184, offsetMinutes: -6, division: 'chittagong' },

  // RAJSHAHI DIVISION
  { id: 'rajshahi', nameBn: 'রাজশাহী', nameEn: 'Rajshahi', lat: 24.3745, lng: 88.6011, offsetMinutes: 6, division: 'rajshahi' },
  { id: 'bogra', nameBn: 'বগুড়া', nameEn: 'Bogra', lat: 24.8481, lng: 89.3730, offsetMinutes: 4, division: 'rajshahi' },
  { id: 'pabna', nameBn: 'পাবনা', nameEn: 'Pabna', lat: 24.0154, lng: 89.2383, offsetMinutes: 4, division: 'rajshahi' },
  { id: 'natore', nameBn: 'নাটোর', nameEn: 'Natore', lat: 24.4202, lng: 89.0101, offsetMinutes: 5, division: 'rajshahi' },
  { id: 'naogaon', nameBn: 'নওগাঁ', nameEn: 'Naogaon', lat: 24.7936, lng: 88.9318, offsetMinutes: 5, division: 'rajshahi' },
  { id: 'joypurhat', nameBn: 'জয়পুরহাট', nameEn: 'Joypurhat', lat: 25.0947, lng: 89.0224, offsetMinutes: 5, division: 'rajshahi' },
  { id: 'chapainawabganj', nameBn: 'চাঁপাইনবাবগঞ্জ', nameEn: 'Chapainawabganj', lat: 24.5965, lng: 88.2775, offsetMinutes: 7, division: 'rajshahi' },
  { id: 'sirajganj', nameBn: 'সিরাজগঞ্জ', nameEn: 'Sirajganj', lat: 24.4533, lng: 89.7008, offsetMinutes: 3, division: 'rajshahi' },

  // KHULNA DIVISION
  { id: 'khulna', nameBn: 'খুলনা', nameEn: 'Khulna', lat: 22.8456, lng: 89.5403, offsetMinutes: 4, division: 'khulna' },
  { id: 'jessore', nameBn: 'যশোর', nameEn: 'Jessore', lat: 23.1664, lng: 89.2081, offsetMinutes: 5, division: 'khulna' },
  { id: 'satkhira', nameBn: 'সাতক্ষীরা', nameEn: 'Satkhira', lat: 22.7185, lng: 89.0705, offsetMinutes: 5, division: 'khulna' },
  { id: 'bagerhat', nameBn: 'বাগেরহাট', nameEn: 'Bagerhat', lat: 22.6516, lng: 89.7859, offsetMinutes: 3, division: 'khulna' },
  { id: 'kushtia', nameBn: 'কুষ্টিয়া', nameEn: 'Kushtia', lat: 23.9014, lng: 89.1204, offsetMinutes: 5, division: 'khulna' },
  { id: 'meherpur', nameBn: 'মেহেরপুর', nameEn: 'Meherpur', lat: 23.7622, lng: 88.6318, offsetMinutes: 6, division: 'khulna' },
  { id: 'chuadanga', nameBn: 'চুয়াডাঙ্গা', nameEn: 'Chuadanga', lat: 23.6401, lng: 88.8418, offsetMinutes: 6, division: 'khulna' },
  { id: 'jhenaidah', nameBn: 'ঝিনাইদহ', nameEn: 'Jhenaidah', lat: 23.5450, lng: 89.1726, offsetMinutes: 5, division: 'khulna' },
  { id: 'magura', nameBn: 'মাগুরা', nameEn: 'Magura', lat: 23.4873, lng: 89.4136, offsetMinutes: 4, division: 'khulna' },
  { id: 'narail', nameBn: 'নড়াইল', nameEn: 'Narail', lat: 23.1725, lng: 89.5126, offsetMinutes: 4, division: 'khulna' },

  // BARISAL DIVISION
  { id: 'barisal', nameBn: 'বরিশাল', nameEn: 'Barisal', lat: 22.7010, lng: 90.3535, offsetMinutes: 1, division: 'barisal' },
  { id: 'patuakhali', nameBn: 'পটুয়াখালী', nameEn: 'Patuakhali', lat: 22.3597, lng: 90.3298, offsetMinutes: 1, division: 'barisal' },
  { id: 'bhola', nameBn: 'ভোলা', nameEn: 'Bhola', lat: 22.6859, lng: 90.6440, offsetMinutes: 0, division: 'barisal' },
  { id: 'pirojpur', nameBn: 'পিরোজপুর', nameEn: 'Pirojpur', lat: 22.5781, lng: 89.9708, offsetMinutes: 2, division: 'barisal' },
  { id: 'barguna', nameBn: 'বরগুনা', nameEn: 'Barguna', lat: 22.1586, lng: 90.1118, offsetMinutes: 2, division: 'barisal' },
  { id: 'jhalokati', nameBn: 'ঝালকাঠি', nameEn: 'Jhalokati', lat: 22.6416, lng: 90.1983, offsetMinutes: 1, division: 'barisal' },

  // SYLHET DIVISION
  { id: 'sylhet', nameBn: 'সিলেট', nameEn: 'Sylhet', lat: 24.8949, lng: 91.8687, offsetMinutes: -6, division: 'sylhet' },
  { id: 'moulvibazar', nameBn: 'মৌলভীবাজার', nameEn: 'Moulvibazar', lat: 24.4829, lng: 91.7685, offsetMinutes: -5, division: 'sylhet' },
  { id: 'habiganj', nameBn: 'হবিগঞ্জ', nameEn: 'Habiganj', lat: 24.3749, lng: 91.4135, offsetMinutes: -4, division: 'sylhet' },
  { id: 'sunamganj', nameBn: 'সুনামগঞ্জ', nameEn: 'Sunamganj', lat: 25.0658, lng: 91.3950, offsetMinutes: -5, division: 'sylhet' },

  // RANGPUR DIVISION
  { id: 'rangpur', nameBn: 'রংপুর', nameEn: 'Rangpur', lat: 25.7500, lng: 89.2500, offsetMinutes: 4, division: 'rangpur' },
  { id: 'dinajpur', nameBn: 'দিনাজপুর', nameEn: 'Dinajpur', lat: 25.6217, lng: 88.6354, offsetMinutes: 6, division: 'rangpur' },
  { id: 'kurigram', nameBn: 'কুড়িগ্রাম', nameEn: 'Kurigram', lat: 25.8054, lng: 89.6361, offsetMinutes: 3, division: 'rangpur' },
  { id: 'gaibandha', nameBn: 'গাইবান্ধা', nameEn: 'Gaibandha', lat: 25.3287, lng: 89.5280, offsetMinutes: 3, division: 'rangpur' },
  { id: 'lalmonirhat', nameBn: 'লালমনিরহাট', nameEn: 'Lalmonirhat', lat: 25.9129, lng: 89.4486, offsetMinutes: 3, division: 'rangpur' },
  { id: 'nilphamari', nameBn: 'নীলফামারী', nameEn: 'Nilphamari', lat: 25.9317, lng: 88.8560, offsetMinutes: 5, division: 'rangpur' },
  { id: 'panchagarh', nameBn: 'পঞ্চগড়', nameEn: 'Panchagarh', lat: 26.3431, lng: 88.5584, offsetMinutes: 7, division: 'rangpur' },
  { id: 'thakurgaon', nameBn: 'ঠাকুরগাঁও', nameEn: 'Thakurgaon', lat: 26.0337, lng: 88.4617, offsetMinutes: 7, division: 'rangpur' },

  // MYMENSINGH DIVISION
  { id: 'mymensingh', nameBn: 'ময়মনসিংহ', nameEn: 'Mymensingh', lat: 24.7471, lng: 90.4203, offsetMinutes: 0, division: 'mymensingh' },
  { id: 'jamalpur', nameBn: 'জামালপুর', nameEn: 'Jamalpur', lat: 24.9197, lng: 89.9481, offsetMinutes: 2, division: 'mymensingh' },
  { id: 'netrokona', nameBn: 'নেত্রকোণা', nameEn: 'Netrokona', lat: 24.8780, lng: 90.7270, offsetMinutes: -1, division: 'mymensingh' },
  { id: 'sherpur', nameBn: 'শেরপুর', nameEn: 'Sherpur', lat: 25.0189, lng: 90.0175, offsetMinutes: 1, division: 'mymensingh' },
];
