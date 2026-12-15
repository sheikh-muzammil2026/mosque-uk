export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

export const siteConfig = {
  mosqueName: "Al-Noor Grand Mosque & Islamic Centre",
  shortName: "Al-Noor Mosque",
  locationText: "Whitechapel, London • United Kingdom",
  streetAddress: "142 Whitechapel High Street",
  city: "London",
  postcode: "E1 7PT",
  country: "United Kingdom",
  phone: "020 7946 0821",
  email: "info@alnoor-mosque.org.uk",
  charityNumber: "1184920",
  timezone: "Europe/London",
  bank: {
    accountName: "AL-NOOR GRAND MOSQUE TRUST",
    sortCode: "20-45-67",
    accountNumber: "83920145",
  },
  donationUrl: "https://yourmosque.co.uk/donate",
  qrImageUrl:
    "https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=https://yourmosque.co.uk/donate",
  heroImageUrl:
    "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=2560&q=85",
};

export const DEFAULT_DISPLAY_CONFIG = {
  _id: "primary_display_config",
  prayerTimes: [
    { id: "fajr", name: "Fajr", arabic: "الفجر", adhan: "05:18", iqamah: "05:45" },
    { id: "dhuhr", name: "Dhuhr", arabic: "الظهر", adhan: "12:15", iqamah: "13:00" },
    { id: "asr", name: "Asr", arabic: "العصر", adhan: "15:42", iqamah: "16:15" },
    { id: "maghrib", name: "Maghrib", arabic: "المغرب", adhan: "18:24", iqamah: "18:29" },
    { id: "isha", name: "Isha", arabic: "العشاء", adhan: "19:52", iqamah: "20:15" },
  ],
  sunrise: "06:48",
  jumuah1: "13:15",
  jumuah2: "14:00",
  announcements: [
    {
      id: "ann-jumuah-1",
      category: "Jumu'ah Khutbah",
      title: "Friday Khutbah at 12:45 PM • Jama'ah at 01:15 PM",
      body: "Please use the rear car park and avoid blocking neighbours' driveways or double yellow lines.",
    },
    {
      id: "ann-madrasah-2",
      category: "Evening Madrasah",
      title: "New Term Admissions Open for Boys & Girls (Ages 5–16)",
      body: "Qa'idah, Tajweed, Hifz & Islamic Studies. Collect an application form from the Mosque Office.",
    },
    {
      id: "ann-appeal-3",
      category: "Community Appeal",
      title: "Support Your Local Mosque — Scan the QR Code on Screen",
      body: "Every pound donated helps maintain daily prayers, youth circles, and funeral care services.",
    },
  ],
  tvControl: {
    displayMode: "auto",
    forceSilentAlert: false,
    silentAlertText:
      "Please Straighten the Rows & Switch Mobile Phones to Silent",
    janazahAlert: {
      active: false,
      deceasedName: "",
      prayerTime: "",
      burialLocation: "",
    },
    reloadTimestamp: 0,
  },
  updatedAt: null,
};
