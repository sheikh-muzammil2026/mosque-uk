export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

export const siteConfig = {
  mosqueName: "Al-Noor Grand Mosque & Islamic Centre",
  shortName: "Al-Noor Mosque",
  taglines: [
    "A Sanctuary of Peace & Worship",
    "Daily 5-Waqt Congregation",
    "Qur'an & Islamic Education",
    "Serving the UK Muslim Community",
  ],
  locationText: "Whitechapel, London • United Kingdom",
  streetAddress: "142 Whitechapel High Street",
  city: "London",
  postcode: "E1 7PT",
  country: "United Kingdom",
  phone: "020 7946 0821",
  janazahPhone: "020 7946 0821",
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

export const DEFAULT_MOSQUE_CONFIG = {
  _id: "primary_display_config",
  identity: {
    mosqueName: siteConfig.mosqueName,
    shortName: siteConfig.shortName,
    taglines: [...siteConfig.taglines],
    locationText: siteConfig.locationText,
    streetAddress: siteConfig.streetAddress,
    city: siteConfig.city,
    postcode: siteConfig.postcode,
    country: siteConfig.country,
    phone: siteConfig.phone,
    janazahPhone: siteConfig.janazahPhone,
    email: siteConfig.email,
    charityNumber: siteConfig.charityNumber,
    timezone: siteConfig.timezone,
    heroImageUrl: siteConfig.heroImageUrl,
  },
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
      accent: "amber",
      title: "Building Strong Muslim Families in Modern Britain",
      description:
        "English reminder starts at 12:45 PM followed by Arabic Khutbah & Salah at 01:15 PM. Please use the rear car park and keep neighbours' driveways clear.",
      body: "English reminder starts at 12:45 PM followed by Arabic Khutbah & Salah at 01:15 PM. Please use the rear car park and keep neighbours' driveways clear.",
      meta: "This Friday • Main Prayer Hall",
      active: true,
    },
    {
      id: "ann-madrasah-2",
      category: "Madrasah Admissions",
      accent: "emerald",
      title: "Evening Maktab & Weekend Tajweed Enrolment Open",
      description:
        "Structured Qa'idah, Qur'an recitation with Tajweed, and Islamic studies for boys and girls aged 5–16. Limited seats available for the new term.",
      body: "Structured Qa'idah, Qur'an recitation with Tajweed, and Islamic studies for boys and girls aged 5–16. Limited seats available for the new term.",
      meta: "Mon–Fri • 5:00 PM – 7:00 PM",
      active: true,
    },
    {
      id: "ann-etiquette-3",
      category: "Mosque Etiquette",
      accent: "rose",
      title: "Please Switch Mobile Phones to Silent Before Salah",
      description:
        "Help maintain the serenity of the House of Allah and the concentration of fellow worshippers during congregational prayers.",
      body: "Help maintain the serenity of the House of Allah and the concentration of fellow worshippers during congregational prayers.",
      meta: "Mosque Management Committee",
      active: true,
    },
    {
      id: "ann-welfare-4",
      category: "Community Welfare",
      accent: "amber",
      title: "Weekly Food Bank & Senior Citizens Tea Morning",
      description:
        "Join us every Wednesday morning in the community hall for warm refreshments, friendly company, and local support services.",
      body: "Join us every Wednesday morning in the community hall for warm refreshments, friendly company, and local support services.",
      meta: "Wednesdays • 10:30 AM – 12:30 PM",
      active: true,
    },
  ],
  notices: {
    autoSlideSeconds: 9,
    hadith: {
      arabic:
        "مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ",
      english:
        "Whoever builds a mosque for the sake of Allah, Allah will build for him a house like it in Paradise.",
      reference: "Sahih al-Bukhari 450 • Sahih Muslim 533",
    },
  },
  servicesConfig: {
    autoSlideSeconds: 5,
    items: [
      {
        id: "maktab",
        iconKey: "BookOpen",
        shortName: "Madrasah",
        tag: "Ages 5 – 16",
        title: "Evening & Weekend Madrasah",
        description:
          "Structured Qa'idah, Qur'an recitation with Tajweed, Hifz classes, and essential Islamic manners taught by qualified UK-based teachers.",
        schedule: "Mon–Fri: 5:00 PM – 7:00 PM • Sat–Sun: 10:00 AM – 1:00 PM",
        actionText: "Enrol Child",
        href: "#enrol-maktab",
        active: true,
      },
      {
        id: "nikah",
        iconKey: "HeartHandshake",
        shortName: "Nikah",
        tag: "Marriage Service",
        title: "Islamic Nikah & Pre-Marital Guidance",
        description:
          "Official Islamic marriage ceremonies conducted at the mosque with certified Nikah certificates, pre-marital counselling, and family guidance.",
        schedule: "By Appointment • Certificate Issued",
        actionText: "Book Nikah",
        href: "#book-nikah",
        active: true,
      },
      {
        id: "janazah",
        iconKey: "ShieldCheck",
        shortName: "Janazah",
        tag: "24/7 Urgent Support",
        title: "Janazah & Bereavement Care",
        description:
          "Complete funeral arrangements including Ghusl facilities, shroud (Kafan), Janazah prayer coordination, and liaison with local UK Muslim cemeteries.",
        schedule: "Emergency Helpline Available 24/7",
        actionText: "Funeral Desk",
        href: "#janazah-support",
        active: true,
      },
      {
        id: "new-muslims",
        iconKey: "Sparkles",
        shortName: "Shahadah",
        tag: "Welcome & Support",
        title: "New Muslim Shahadah & Mentoring",
        description:
          "A warm, confidential space for those exploring Islam or taking their Shahadah, paired with one-to-one foundational learning and community support.",
        schedule: "Every Saturday • 2:30 PM – 4:00 PM",
        actionText: "Speak to an Imam",
        href: "#new-muslim",
        active: true,
      },
      {
        id: "youth",
        iconKey: "Users",
        shortName: "Youth",
        tag: "Brothers & Sisters",
        title: "Youth Halaqah & Study Circles",
        description:
          "Weekly interactive discussions, Seerah nights, and mentorship programmes empowering British Muslim youth in faith, education, and character.",
        schedule: "Friday After Isha • Youth Lounge",
        actionText: "View Schedule",
        href: "#youth-programme",
        active: true,
      },
      {
        id: "counselling",
        iconKey: "MessageSquareHeart",
        shortName: "Imam Advice",
        tag: "Confidential",
        title: "Imam Surgery & Family Advice",
        description:
          "Private consultations with our resident Imams for religious rulings (Fatwa), family reconciliation, and spiritual wellbeing.",
        schedule: "Tue & Thu: 6:00 PM – 8:00 PM",
        actionText: "Request Slot",
        href: "#imam-surgery",
        active: true,
      },
    ],
  },
  leadership: {
    imams: [
      {
        id: "imam-1",
        name: "Shaykh Maulana Yusuf Al-Mahmood",
        role: "Head Imam & Khatib",
        image:
          "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=800&q=80",
        qualifications: "Alimiyyah & Ijazah in Qira'at • UK Chaplaincy Certified",
        bio: "Leads daily congregational prayers, Friday English & Arabic Khutbahs, Nikah ceremonies, and weekly Tafsir circles for adults and youth.",
        surgeryTime: "Tue & Thu • 6:00 PM – 8:00 PM",
        languages: ["English", "Arabic", "Bengali", "Urdu"],
        email: "imam.yusuf@alnoor-mosque.org.uk",
      },
      {
        id: "imam-2",
        name: "Qari Hafiz Ibrahim Hassan",
        role: "Senior Qari & Madrasah Head",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
        qualifications:
          "Hifz-ul-Qur'an & Tajweed Specialist • DBS Enhanced Checked",
        bio: "Supervises the Evening & Weekend Madrasah curriculum, Hifz memorisation programme, and Taraweeh recitation during Ramadan.",
        surgeryTime: "Mon – Fri • 4:30 PM – 5:30 PM",
        languages: ["English", "Arabic"],
        email: "madrasah@alnoor-mosque.org.uk",
      },
      {
        id: "imam-3",
        name: "Ustadh Tariq Al-Mansoor",
        role: "Youth & Community Scholar",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
        qualifications: "BA Islamic Studies • Youth Mentoring & Chaplaincy",
        bio: "Leads weekly youth Halaqah, new Muslim mentoring, and community educational workshops.",
        surgeryTime: "Sat • 11:30 AM – 1:30 PM",
        languages: ["English", "Arabic", "Urdu"],
        email: "youth@alnoor-mosque.org.uk",
      },
      {
        id: "imam-4",
        name: "Maulana Bilal Ahmed",
        role: "Assistant Imam & Tajweed Teacher",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
        qualifications: "Alimiyyah Graduate • Qur'an Recitation Specialist",
        bio: "Assists with daily congregational prayers, evening Maktab classes, and adult Qur'an correction sessions.",
        surgeryTime: "Wed & Fri • 5:00 PM – 6:30 PM",
        languages: ["English", "Arabic", "Bengali"],
        email: "bilal@alnoor-mosque.org.uk",
      },
    ],
    trustees: [
      {
        id: "tr-1",
        name: "Dr. Tariq Rahman",
        position: "Chair of Trustees",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
        responsibility:
          "Strategic Governance, Community Relations & Interfaith",
        verified: "DBS & Charity Commission Verified",
      },
      {
        id: "tr-2",
        name: "Br. Khalid Mahmood",
        position: "General Secretary",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
        responsibility:
          "Mosque Operations, Nikah Registry & Facility Management",
        verified: "DBS & Charity Commission Verified",
      },
      {
        id: "tr-3",
        name: "Br. Zubair Ahmed (ACCA)",
        position: "Hon. Treasurer",
        image:
          "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
        responsibility:
          "Financial Audits, Gift Aid Claims & Zakat Distribution",
        verified: "Chartered Certified Accountant",
      },
      {
        id: "tr-4",
        name: "Br. Farhan Siddiqui",
        position: "Safeguarding & Welfare Lead",
        image:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
        responsibility:
          "Child Protection, Madrasah Compliance & Community Welfare",
        verified: "Level 3 Safeguarding Certified",
      },
      {
        id: "tr-5",
        name: "Br. Imran Choudhury",
        position: "Development & Outreach Trustee",
        image:
          "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=800&q=80",
        responsibility: "Mosque Expansion Projects & Local Council Liaison",
        verified: "DBS & Charity Commission Verified",
      },
    ],
  },
  donation: {
    presetAmounts: [10, 25, 50, 100],
    donationFunds: [
      {
        id: "general",
        label: "General Mosque Fund",
        sub: "Sadaqah & Daily Operations",
      },
      {
        id: "zakat",
        label: "Zakat Al-Mal",
        sub: "100% Eligible Distribution",
      },
      {
        id: "madrasah",
        label: "Madrasah & Youth",
        sub: "Qur'an & Islamic Education",
      },
      {
        id: "expansion",
        label: "Mosque Expansion",
        sub: "Sadaqah Jariyah Project",
      },
    ],
    bank: { ...siteConfig.bank },
    donationUrl: siteConfig.donationUrl,
    qrImageUrl: siteConfig.qrImageUrl,
    tickerMessages: [
      "“Charity does not decrease wealth.” — Sahih Muslim 2588",
      "100% Zakat Distribution Policy",
      "UK HMRC Gift Aid Eligible (+25% at £0 Extra Cost)",
      "Zero Platform Fees on Direct Bank Transfer",
    ],
  },
  faqSection: {
    visitBookingHref: "#visit-us",
    visitorSteps: [
      {
        id: "step-1",
        iconKey: "Footprints",
        title: "Shoes Off at Entrance",
        detail:
          "Use the numbered shoe racks in the foyer before entering carpeted areas.",
      },
      {
        id: "step-2",
        iconKey: "Users",
        title: "Modest Dress & Welcome Desk",
        detail:
          "Loose, modest attire is appreciated; scarves are available at reception.",
      },
      {
        id: "step-3",
        iconKey: "BookOpen",
        title: "Quiet & Respectful Atmosphere",
        detail:
          "Switch mobile phones to silent and feel free to observe Salah from the back.",
      },
    ],
    faqs: [
      {
        id: "faq-1",
        category: "Visiting & Etiquette",
        question:
          "Can non-Muslim neighbours or school groups visit the mosque?",
        answer:
          "Yes, everyone is warmly welcome. We host guided mosque tours for local schools, faith groups, and neighbours throughout the week. Please dress modestly (covering shoulders and knees) and remove shoes at the entrance shoe racks before stepping onto the prayer hall carpet.",
      },
      {
        id: "faq-2",
        category: "Jumu'ah & Parking",
        question:
          "What time should I arrive for Jumu'ah prayer and where can I park?",
        answer:
          "We recommend arriving at least 20 minutes before the Khutbah. Our rear mosque car park provides 45 free spaces for worshippers. During peak Friday hours, please use nearby public pay-and-display bays and never block neighbours' driveways or bus lanes.",
      },
      {
        id: "faq-3",
        category: "Sisters & Families",
        question:
          "Are there dedicated facilities for sisters and mothers with young children?",
        answer:
          "Yes. Sisters have a dedicated entrance, private Wudu (ablution) area, and spacious prayer hall on the first floor with step-free lift access and live audio-visual relay from the main Mihrab.",
      },
      {
        id: "faq-4",
        category: "Madrasah & Education",
        question:
          "How do I enrol my child in the Evening or Weekend Madrasah?",
        answer:
          "Children aged 5 to 16 can join our structured Qa'idah, Qur'an Tajweed, and Islamic Studies classes. You can submit an online enquiry through our Services section or visit the Madrasah office Monday to Friday between 5:00 PM and 7:00 PM.",
      },
      {
        id: "faq-5",
        category: "Nikah & Janazah",
        question:
          "Does the mosque issue official Islamic Nikah certificates and handle Janazah?",
        answer:
          "Yes. Our resident Imams conduct Islamic Nikah ceremonies with official mosque certification and pre-marital guidance. For bereavement and Janazah arrangements, our 24/7 funeral helpline coordinates Ghusl, Kafan, prayer, and local UK Muslim burial logistics.",
      },
      {
        id: "faq-6",
        category: "Donations & Zakat",
        question:
          "Is my Zakat kept separate from general mosque funds and eligible for Gift Aid?",
        answer:
          "Yes, we operate a strict 100% Zakat distribution policy in a ring-fenced fund for eligible recipients. If you are a UK taxpayer, selecting Gift Aid allows us to reclaim an extra 25p from HMRC on every £1 donated at zero extra cost to you.",
      },
    ],
  },
  locationFooter: {
    parkingNoticeTitle: "Jumu'ah & Taraweeh Parking Etiquette",
    parkingNoticeBody:
      "Please do not block neighbours' driveways, double yellow lines, or bus lanes. Respecting our neighbours is part of our Islamic character.",
    carParkTitle: "Mosque Rear Car Park",
    carParkDetails: "45 spaces available • Free for worshippers during Salah",
    transitTitle: "Public Transport",
    transitDetails: "4 mins walk from Underground & High Street Bus Stops",
    accessibilityDetails:
      "Step-free ground floor entrance, lift access to all floors, accessible Wudu facilities, and dedicated Blue Badge bays.",
    openingHours:
      "Open daily from 30 minutes before Fajr until 30 minutes after Isha Jama'ah. Separate Sisters' Wudu & Prayer Hall.",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.823934406152!2d-0.0725!3d51.5155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzU1LjgiTiAwwrAwNCcyMS4wIlc!5e0!3m2!1sen!2suk!4v1700000000000",
    directionsUrl: "https://maps.google.com/?q=E1+7PT",
    whatsappUrl: "https://wa.me/442079460821",
    quickLinks: [
      { label: "Daily Salah Timetable", href: "#" },
      { label: "Live Mosque Announcements", href: "#announcements" },
      { label: "Madrasah & Nikah Services", href: "#services" },
      { label: "Donate & Gift Aid", href: "#donate" },
      { label: "Committee Login", href: "/dashboard/tv-control" },
    ],
    policyLinks: [
      { label: "Safeguarding Policy", href: "#safeguarding" },
      { label: "Privacy & GDPR", href: "#privacy" },
      { label: "Monthly Salah PDF", href: "#monthly-timetable" },
    ],
  },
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

export const DEFAULT_DISPLAY_CONFIG = DEFAULT_MOSQUE_CONFIG;
