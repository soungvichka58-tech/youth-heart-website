"use client";

import React, { useState, useEffect } from "react";
import itcGroupPhoto from "./photo/Youth heart 05-2026-11.webp";
import classroomPhoto from "./photo/IMG_4111.jpg";
import donationPhoto from "./photo/photo_2026-05-28_10-57-46.jpg";
import schoolVisitPhoto from "./photo/Youth heart part5-06805.jpg";
import ruralStudentPhoto from "./photo/Youth heart part6-0277.jpg";
import {
  Heart,
  Sparkles,
  Camera,
  MapPin,
  BookOpen,
  Lightbulb,
  Users,
  History,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  X,
  Maximize2,
  Film,
  LayoutGrid,
  Layers,
  Award,
  GraduationCap,
  FolderOpen,
  Eye,
  CheckCircle2,
  Copy,
  Check,
  Gift,
  HandHeart,
  Globe,
  Menu,
  ArrowUpRight,
  HelpCircle,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

// ============================================================================
// 📸 [ដាក់រូបភាពរបស់អ្នកនៅទីនេះ / PUT YOUR PHOTOS HERE IN ONE PLACE!]
// ============================================================================
const USER_PHOTOS_CONFIG = {
  customLogoUrl: "",
  officialFacebookUrl:
    "https://www.facebook.com/search/top?q=%E1%9E%94%E1%9F%81%E1%9F%87%E1%9E%8A%E1%9E%BC%E1%9E%84%E1%9E%99%E1%9E%BB%E1%9E%9C%E1%9E%87%E1%9E%93%20Youth%20Heart%20Team",

  // ១. រូបភាពសម្រាប់ផ្នែកប្រវត្តិ និងដើមកំណើតនៅសាលាតិចណូ (ITC Origin Photos)
  originPhotos: [
    {
      id: "origin-main",
      codeVariable: "USER_PHOTOS_CONFIG.originPhotos[0].image",
      title:
        "ការរួមគ្នារបស់និស្សិតស្ម័គ្រចិត្ត វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC)",
      subtitle: "ដើមកំណើតនៃក្រុមការងារ បេះដូងយុវជន នៅសាលាតិចណូ",
      badge: "ដើមកំណើតនៅ ITC",
      image: itcGroupPhoto.src,
    },
    {
      id: "origin-sub",
      codeVariable: "USER_PHOTOS_CONFIG.originPhotos[1].image",
      title: "សកម្មភាពរៀបចំ និងវេចខ្ចប់សម្ភារសិក្សាមុនចេញបេសកកម្ម",
      subtitle: "កម្លាំងសាមគ្គីរបស់សមាជិកក្រុមការងារ បេះដូងយុវជន",
      badge: "ការត្រៀមបេសកកម្ម",
      image: donationPhoto.src,
    },
  ],

  // ២. រូបភាពសម្រាប់គោលបំណង និងសកម្មភាពចម្បងទាំង ៤ (4 Core Pillars Photos)
  pillarsPhotos: {
    pillar1: {
      id: "pillar-1",
      codeVariable: "USER_PHOTOS_CONFIG.pillarsPhotos.pillar1.image",
      image: classroomPhoto.src,
    },
    pillar2: {
      id: "pillar-2",
      codeVariable: "USER_PHOTOS_CONFIG.pillarsPhotos.pillar2.image",
      image: donationPhoto.src,
    },
    pillar3: {
      id: "pillar-3",
      codeVariable: "USER_PHOTOS_CONFIG.pillarsPhotos.pillar3.image",
      image: schoolVisitPhoto.src,
    },
    pillar4: {
      id: "pillar-4",
      codeVariable: "USER_PHOTOS_CONFIG.pillarsPhotos.pillar4.image",
      image: itcGroupPhoto.src,
    },
  },

  // ៣. កម្រងរូបភាពបេសកកម្មចាស់ៗ (Main Animated Gallery - Old Missions Showcase)
  pastMissionGallery: [
    {
      id: "mission-photo-1",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[0].image",
      category: "mission29",
      missionTag: "បេសកកម្មទី២៩ • Mission 29",
      location: "តំបន់ដាច់ស្រយាល តាមបណ្តាខេត្ត",
      title: "បេសកកម្មសប្បុរសធម៌លើកទី២៩ របស់ក្រុមការងារ បេះដូងយុវជន",
      description:
        "ស្នាមញញឹមនៃការចុះជួយសហគមន៍ និងសាលារៀនដាច់ស្រយាល ដោយនាំយកនូវក្តីស្រឡាញ់ពីនិស្សិត ITC និងសប្បុរសជន។",
      image: classroomPhoto.src,
      featuredSize: "large",
    },
    {
      id: "mission-photo-2",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[1].image",
      category: "study",
      missionTag: "ចែកសម្ភារសិក្សា • Study Kits",
      location: "សាលាបឋមសិក្សាតាមជនបទ",
      title: "ការចែកជូនសៀវភៅ កាតាប និងសម្ភារសិក្សាដល់សិស្សានុសិស្សក្រីក្រ",
      description:
        "ប្រមូលការបរិច្ចាគថវិកា សម្ភារសិក្សា សៀវភៅ និងខោអាវ ដើម្បីចែកជូនដល់ដៃប្អូនៗសិស្សានុសិស្សផ្ទាល់។",
      image: donationPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-3",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[2].image",
      category: "mission25",
      missionTag: "បេសកកម្មទី២៥ • Mission 25",
      location: "សហគមន៍ជនបទដាច់ស្រយាល",
      title: "អនុស្សាវរីយ៍បេសកកម្មមនុស្សធម៌លើកទី២៥",
      description:
        "ការចុះចែកគ្រឿងឧបភោគបរិភោគ និងសួរសុខទុក្ខគ្រួសារខ្វះខាតនៅតាមភូមិដាច់ស្រយាល។",
      image: ruralStudentPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-4",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[3].image",
      category: "education",
      missionTag: "ការអប់រំ & បំផុសគំនិត",
      location: "សាលារៀនតាមខេត្ត",
      title: "កម្មវិធីកម្សាន្ត ការអប់រំ និងបណ្តុះស្មារតីស្រឡាញ់ការសិក្សា",
      description:
        "បង្កើតភាពស្និទ្ធស្នាល ល្បែងសិក្សា និងផ្តល់ក្តីសង្ឃឹមដល់កុមារនៅតាមសាលារៀនដាច់ស្រយាល។",
      image: classroomPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-5",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[4].image",
      category: "volunteers",
      missionTag: "និស្សិតស្ម័គ្រចិត្ត ITC",
      location: "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC)",
      title: "ការងារក្រុម (Teamwork) និងភាពជាអ្នកដឹកនាំរបស់យុវជន",
      description:
        "ឱកាសសម្រាប់និស្សិត ITC និងយុវជនទូទៅក្នុងការអនុវត្តការងារស្ម័គ្រចិត្ត និងពង្រឹងជំនាញទន់ (Soft Skills)។",
      image: schoolVisitPhoto.src,
      featuredSize: "large",
    },
    {
      id: "mission-photo-6",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[5].image",
      category: "mission29",
      missionTag: "បេសកកម្មទី២៩ • Mission 29",
      location: "សហគមន៍តាមបណ្តាខេត្ត",
      title: "ការរួមចំណែកកែលម្អបរិស្ថានសាលា និងចែកអំណោយសប្បុរសធម៌",
      description:
        "សកម្មភាពរួមគ្នាដោយក្តីស្រឡាញ់រវាងក្រុមការងារបេះដូងយុវជន លោកគ្រូអ្នកគ្រូ និងសិស្សានុសិស្ស។",
      image: itcGroupPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-7",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[6].image",
      category: "study",
      missionTag: "គ្រឿងឧបភោគបរិភោគ",
      location: "ភូមិដាច់ស្រយាល",
      title: "ការចែកជូនគ្រឿងឧបភោគបរិភោគដល់គ្រួសារខ្វះខាត",
      description:
        "ជំនួយសប្បុរសធម៌រួមមានអង្ករ ស្បៀងអាហារ សម្លៀកបំពាក់ និងសម្ភារប្រើប្រាស់ប្រចាំថ្ងៃ។",
      image: classroomPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-8",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[7].image",
      category: "volunteers",
      missionTag: "គ្រួសារបេះដូងយុវជន",
      location: "បេសកកម្មតាមខេត្ត",
      title:
        "រូបភាពអនុស្សាវរីយ៍រួមគ្នានៃក្រុមការងារ បេះដូងយុវជន (Youth Heart Team)",
      description:
        "បេះដូងតែមួយ ដើម្បីស្នាមញញឹមកុមារ និងការអភិវឌ្ឍសហគមន៍ដាច់ស្រយាលនៅកម្ពុជា។",
      image: schoolVisitPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-9",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[8].image",
      category: "education",
      missionTag: "ការអប់រំ & បំផុសគំនិត",
      location: "សាលារៀនតាមខេត្ត",
      title: "ការចែករំលែកចំណេះដឹងជាមួយសិស្សានុសិស្ស",
      description: "សកម្មភាពសិក្សា និងការជួយគាំទ្រកុមារនៅក្នុងថ្នាក់រៀន។",
      image: classroomPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-10",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[9].image",
      category: "volunteers",
      missionTag: "និស្សិតស្ម័គ្រចិត្ត ITC",
      location: "សាលារៀនតាមខេត្ត",
      title: "សកម្មភាពស្ម័គ្រចិត្ត និងការអប់រំកុមារ",
      description:
        "ក្រុមយុវជនស្ម័គ្រចិត្តចូលរួមបង្កើតបរិយាកាសសិក្សាដ៏រីករាយ។",
      image: schoolVisitPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-11",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[10].image",
      category: "education",
      missionTag: "ការអប់រំ & បំផុសគំនិត",
      location: "សាលារៀនតាមខេត្ត",
      title: "ការណែនាំ និងលើកទឹកចិត្តសិស្សក្នុងថ្នាក់រៀន",
      description:
        "និស្សិតស្ម័គ្រចិត្តចូលរួមជួយណែនាំសិស្ស និងលើកទឹកចិត្តការសិក្សា។",
      image: classroomPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-12",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[11].image",
      category: "volunteers",
      missionTag: "និស្សិតស្ម័គ្រចិត្ត ITC",
      location: "សកម្មភាពសហគមន៍",
      title: "ការចូលរួមរបស់ក្រុមការងារ បេះដូងយុវជន",
      description:
        "យុវជនស្ម័គ្រចិត្តរួមគ្នាចូលរួមក្នុងសកម្មភាពជាមួយសហគមន៍។",
      image: donationPhoto.src,
      featuredSize: "normal",
    },
    {
      id: "mission-photo-13",
      codeVariable: "USER_PHOTOS_CONFIG.pastMissionGallery[12].image",
      category: "mission29",
      missionTag: "បេសកកម្មសប្បុរសធម៌ • Charity Mission",
      location: "សហគមន៍តាមបណ្តាខេត្ត",
      title: "ដំណើរបេសកកម្មសប្បុរសធម៌របស់ក្រុមការងារ",
      description:
        "ការចុះជួបសហគមន៍ និងចែករំលែកក្តីស្រឡាញ់ជាមួយកុមារ និងគ្រួសារ។",
      image: ruralStudentPhoto.src,
      featuredSize: "normal",
    },
  ],
};

type LightboxPhoto = {
  image: string;
  title: string;
  codeVariable?: string;
  description?: string;
  location?: string;
  missionTag?: string;
  subtitle?: string;
  badge?: string;
};

// ============================================================================
// 🎨 YOUTH HEART TEAM LOGO COMPONENT
// ============================================================================
const YouthHeartLogo = ({ className = "w-12 h-12", customUrl = "" }) => {
  if (customUrl) {
    return (
      <img
        src={customUrl}
        alt="Youth Heart Team Logo"
        className={`${className} rounded-full object-cover shadow-lg`}
      />
    );
  }

  return (
    <div
      className={`${className} rounded-full overflow-hidden shadow-lg shadow-[#46629E]/25 shrink-0 select-none ring-2 ring-white`}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Youth Heart Team Logo"
      >
        <circle cx="100" cy="100" r="98" fill="#46629E" />
        <path
          d="M 27 115 A 75 75 0 1 1 173 115"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
        <path
          d="M 55 62 C 45 62 42 74 44 85 C 45 94 49 99 49 104 C 49 108 35 112 24 118 L 22 138 L 54 138 L 58 118 C 63 112 72 108 77 106 L 68 103 C 68 98 71 92 72 84 C 73 72 68 62 55 62 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 143 63 C 130 63 125 76 123 93 L 120 100 L 126 99 C 129 104 132 106 132 109 C 125 112 138 116 141 122 L 143 140 L 178 140 L 176 118 C 169 113 158 109 156 105 L 162 100 C 160 85 156 63 143 63 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 100 50 C 84 50 79 63 80 79 C 81 90 85 97 87 102 L 84 105 C 72 110 61 116 58 128 L 54 152 L 146 152 L 142 128 C 139 116 128 110 116 105 L 113 102 C 115 97 119 90 120 79 C 121 63 116 50 100 50 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 95 121 C 91 114 82 113 77 118 C 71 124 73 134 81 141 L 95 151 L 109 141 C 117 134 119 124 113 118 C 108 113 99 114 95 121 Z"
          fill="#C92A2A"
        />
        <path
          d="M 111 131 C 109 127 104 127 101 130 C 98 133 99 139 103 143 L 111 149 L 119 143 C 123 139 124 133 121 130 C 118 127 113 127 111 131 Z"
          fill="#FFFFFF"
          stroke="#C92A2A"
          strokeWidth="3.5"
        />
        <text
          x="100"
          y="172"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="18.5"
          letterSpacing="0.3"
        >
          Youth Heart Team
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const originPhotos = USER_PHOTOS_CONFIG.originPhotos;
  const pillarsPhotos = USER_PHOTOS_CONFIG.pillarsPhotos;
  const galleryPhotos = USER_PHOTOS_CONFIG.pastMissionGallery;

  // Navigation & UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Slider state
  const [heroActiveIndex, setHeroActiveIndex] = useState(0);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);

  // Gallery Filter & View Mode ('bento' | 'spotlight')
  const [activeCategory, setActiveCategory] = useState("all");
  const [galleryViewMode, setGalleryViewMode] = useState<"bento" | "spotlight">(
    "bento"
  );
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isFilmstripPaused, setIsFilmstripPaused] = useState(false);

  // Interactive Donation Planner state
  const [selectedDonationTab, setSelectedDonationTab] = useState<
    "funds" | "supplies" | "clothes"
  >("funds");
  const [selectedImpactTier, setSelectedImpactTier] = useState(1);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Lightbox & Helper Modal state
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(
    null
  );
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showCodeVariablesOnCards, setShowCodeVariablesOnCards] =
    useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Load Google Fonts (Kantumruy Pro & Koulen for authentic Khmer UI)
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Kantumruy+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Koulen&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  // Auto-advance Hero Photo Slider
  useEffect(() => {
    if (!isHeroPlaying) return;
    const timer = setInterval(() => {
      setHeroActiveIndex((prev) => (prev + 1) % galleryPhotos.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isHeroPlaying, galleryPhotos.length]);

  // Filtered gallery photos
  const filteredGallery =
    activeCategory === "all"
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.category === activeCategory);

  // Copy donation message helper
  const donationTemplateMessage =
    "សួស្តីក្រុមការងារ បេះដូងយុវជន (Youth Heart Team)! ខ្ញុំចង់ចូលរួមបរិច្ចាគ (ថវិកា / សម្ភារសិក្សា / សម្លៀកបំពាក់) ដើម្បីគាំទ្របេសកកម្មសប្បុរសធម៌របស់ក្រុមការងារ។ សូមជួយណែនាំអំពីរបៀបប្រគល់អំណោយផង។";

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(donationTemplateMessage);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2600);
  };

  // Core 4 Pillars Data
  const corePillars = [
    {
      key: "pillar1" as const,
      number: "០១",
      titleKh: "១. បេសកកម្មសប្បុរសធម៌តាមខេត្ត (Charity Missions)",
      badge: "Mission ទី២៥, ទី២៩ ជាដើម",
      descriptionKh:
        "ក្រុមការងារតែងតែរៀបចំបេសកកម្មចុះជួយសហគមន៍នៅតាមតំបន់ដាច់ស្រយាលជាទៀងទាត់ (ដូចជា Mission ទី២៥, ទី២៩ ជាដើម) ដោយនាំយកក្តីស្រឡាញ់ទៅដល់សាលារៀនផ្ទាល់។",
      icon: MapPin,
      accentColor: "from-[#46629E] to-blue-500",
      borderGlow: "hover:border-[#46629E]",
      photoObj: pillarsPhotos.pillar1,
    },
    {
      key: "pillar2" as const,
      number: "០២",
      titleKh: "២. ការចែករំលែក និងជំនួយសម្ភារសិក្សា",
      badge: "សម្ភារសិក្សា & គ្រឿងឧបភោគបរិភោគ",
      descriptionKh:
        "ប្រមូលការបរិច្ចាគ (ថវិកា សម្ភារសិក្សា សៀវភៅ ប៊ិច កាតាប ខោអាវ ស្បែកជើង និងថ្នាំពេទ្យ) ដើម្បីយកទៅចែកជូនដល់សិស្សានុសិស្សក្រីក្រ និងគ្រួសារខ្វះខាតនៅតាមជនបទ។",
      icon: BookOpen,
      accentColor: "from-emerald-500 to-teal-500",
      borderGlow: "hover:border-emerald-500",
      photoObj: pillarsPhotos.pillar2,
    },
    {
      key: "pillar3" as const,
      number: "០៣",
      titleKh: "៣. ការអប់រំ និងការបំផុសគំនិត",
      badge: "បណ្តុះស្មារតី និងក្តីសង្ឃឹមកុមារ",
      descriptionKh:
        "ចុះបង្កើតកម្មវិធីកម្សាន្ត ការអប់រំ និងបណ្តុះស្មារតីដល់កុមារនៅតាមសាលារៀនដាច់ស្រយាល ឲ្យស្រឡាញ់ការសិក្សា និងមានក្តីសង្ឃឹមក្នុងជីវិត។",
      icon: Lightbulb,
      accentColor: "from-amber-500 to-orange-500",
      borderGlow: "hover:border-amber-500",
      photoObj: pillarsPhotos.pillar3,
    },
    {
      key: "pillar4" as const,
      number: "០៤",
      titleKh: "៤. ការលើកកម្ពស់ស្មារតីសង្គមក្នុងចំណោមយុវជន",
      badge: "Soft Skills, Teamwork & Leadership",
      descriptionKh:
        "បង្កើតឱកាសឲ្យនិស្សិត ITC និងយុវជនទូទៅបានអនុវត្តការងារស្ម័គ្រចិត្ត ពង្រឹងជំនាញទន់ (Soft skills) ការងារក្រុម (Teamwork) និងភាពជាអ្នកដឹកនាំ។",
      icon: Users,
      accentColor: "from-[#C92A2A] to-rose-500",
      borderGlow: "hover:border-[#C92A2A]",
      photoObj: pillarsPhotos.pillar4,
    },
  ];

  // Impact Tiers for Interactive Donation Simulator
  const impactTiers = [
    {
      id: 0,
      badge: "ឈុតសិក្សាបឋម",
      title: "គាំទ្រសម្ភារសិក្សាសិស្ស ១ នាក់",
      items: ["សៀវភៅសរសេរ ៥ ក្បាល", "ប៊ិច ខ្មៅដៃ បន្ទាត់ និងជ័រលុប", "កាបូប ឬថង់ដាក់សម្ភារសិក្សា"],
      quote: "ជួយឲ្យកុមារម្នាក់មានសម្ភារសិក្សាគ្រប់គ្រាន់សម្រាប់ចូលរៀនដោយទំនុកចិត្ត។",
    },
    {
      id: 1,
      badge: "ពេញនិយមបំផុត",
      title: "គាំទ្រកញ្ចប់សិក្សា & សុខភាពកុមារ ៥ នាក់",
      items: [
        "ឈុតសៀវភៅ ប៊ិច និងសម្ភារសិក្សា ៥ ឈុត",
        "សម្លៀកបំពាក់សិស្ស ឬខោអាវប្រើប្រាស់",
        "ថ្នាំពេទ្យបឋម និងសម្ភារអនាម័យ",
      ],
      quote: "ផ្តល់ស្នាមញញឹម និងកម្លាំងចិត្តដល់សិស្សានុសិស្សនៅសាលាដាច់ស្រយាល។",
    },
    {
      id: 2,
      badge: "គាំទ្រថ្នាក់រៀន",
      title: "រួមចំណែកគាំទ្របេសកកម្មសាលារៀនតាមខេត្ត",
      items: [
        "សម្ភារសិក្សាសម្រាប់សិស្សានុសិស្សក្នុងថ្នាក់",
        "គ្រឿងឧបភោគបរិភោគសម្រាប់គ្រួសារខ្វះខាត",
        "សម្ភារល្បែងសិក្សា និងកម្មវិធីបំផុសគំនិត",
      ],
      quote: "រួមគ្នាបង្កើតការផ្លាស់ប្តូរវិជ្ជមានដល់សហគមន៍ជនបទទាំងមូល។",
    },
  ];

  // Mission stories
  const blogspotStories = [
    {
      tag: "Mission 29 • កំណត់ហេតុបេសកកម្ម",
      title: "ស្នាមញញឹមកុមារនៅតំបន់ដាច់ស្រយាល ក្នុងបេសកកម្មសប្បុរសធម៌លើកទី២៩",
      excerpt:
        "ការធ្វើដំណើរឆ្លងកាត់ផ្លូវឆ្ងាយរបស់និស្សិតស្ម័គ្រចិត្ត ITC ដើម្បីនាំយកសៀវភៅ ប៊ិច សម្លៀកបំពាក់ និងកម្មវិធីអប់រំទៅដល់ដៃកុមារ។",
      image: classroomPhoto.src,
      readLabel: "រឿងរ៉ាវពីបេសកកម្ម",
    },
    {
      tag: "ការប្រមូលអំណោយ • Donation Drive",
      title: "របស់ប្រើប្រាស់ចាស់ៗរបស់អ្នក គឺជាក្តីសង្ឃឹមថ្មីសម្រាប់គ្រួសារខ្វះខាត",
      excerpt:
        "សម្លៀកបំពាក់ ស្បែកជើង កាបូប និងសម្ភារសិក្សាដែលសប្បុរសជនបានបរិច្ចាគ ត្រូវបានក្រុមការងាររៀបចំ និងវេចខ្ចប់យ៉ាងយកចិត្តទុកដាក់។",
      image: donationPhoto.src,
      readLabel: "មើលសកម្មភាពវេចខ្ចប់",
    },
    {
      tag: "Mission 25 • អនុស្សាវរីយ៍មនុស្សធម៌",
      title: "បេះដូងតែមួយពីសាលាតិចណូ (ITC) ឆ្ពោះទៅកាន់សហគមន៍ជនបទ",
      excerpt:
        "រំលឹកអនុស្សាវរីយ៍នៃការចុះសួរសុខទុក្ខ ចែកគ្រឿងឧបភោគបរិភោគ និងបណ្តុះស្មារតីស្រឡាញ់ការសិក្សាដល់ប្អូនៗកុមារ។",
      image: ruralStudentPhoto.src,
      readLabel: "មើលកម្រងអត្ថបទពេញ",
    },
  ];

  // FAQs for Donors & Volunteers
  const faqs = [
    {
      q: "តើខ្ញុំអាចបរិច្ចាគអ្វីខ្លះដល់ក្រុមការងារ បេះដូងយុវជន?",
      a: "អ្នកអាចបរិច្ចាគជាថវិកា (សម្រាប់ទិញប៊ិច សៀវភៅ ថ្នាំពេទ្យ និងស្បៀង) ឬជាសម្ភារៈប្រើប្រាស់ដែលនៅមានសភាពល្អ ដូចជា សម្លៀកបំពាក់ ស្បែកជើង កាបូប និងសម្ភារសិក្សាគ្រប់ប្រភេទ។",
    },
    {
      q: "តើខ្ញុំអាចទំនាក់ទំនងប្រគល់អំណោយនៅទីណា?",
      a: "ក្រុមការងារមានមូលដ្ឋាននៅ វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC - សាលាតិចណូ)។ សូមទាក់ទងមកកាន់ទំព័រ Facebook ផ្លូវការរបស់ក្រុមការងារ ដើម្បីណាត់ជួបប្រគល់សម្ភារៈ ឬសាកសួរព័ត៌មានលម្អិត។",
    },
    {
      q: "តើនិស្សិត ឬយុវជនទូទៅអាចចូលរួមជាសមាជិកស្ម័គ្រចិត្តបានទេ?",
      a: "ពិតជាបាន! ក្រុមការងារ បេះដូងយុវជន តែងតែស្វាគមន៍និស្សិត ITC និងយុវជនដែលមានទឹកចិត្តចង់ចូលរួមការងារសង្គម រៀបចំបេសកកម្ម និងពង្រឹងជំនាញ Teamwork ព្រមទាំង Leadership។",
    },
  ];

  return (
    <>
      <style>{`
        .font-khmer {
          font-family: 'Kantumruy Pro', 'Plus Jakarta Sans', sans-serif;
          line-height: 1.85;
        }
        .font-khmer-title {
          font-family: 'Koulen', 'Kantumruy Pro', sans-serif;
          letter-spacing: 0.02em;
        }
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marqueeScroll 42s linear infinite;
        }
        .animate-marquee.paused {
          animation-play-state: paused;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float-slow {
          animation: floatSlow 5s ease-in-out infinite;
        }
      `}</style>

      <div className="min-h-screen bg-[#FCFBF9] text-slate-900 font-khmer overflow-x-hidden selection:bg-[#46629E] selection:text-white">
        {/* ====================================================================
            1. KHMER GLASSMORPHIC NAVBAR (WITH MOBILE MENU)
            ==================================================================== */}
        <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3">
              <YouthHeartLogo className="h-12 w-12" customUrl={USER_PHOTOS_CONFIG.customLogoUrl} />
              <span>
                <span className="font-khmer-title block text-base text-slate-900 sm:text-lg">ក្រុមការងារ បេះដូងយុវជន</span>
                <span className="block text-xs text-slate-500">Youth Heart Team • ITC</span>
              </span>
            </a>
            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex">
              <a href="#donate" className="hover:text-[#46629E]">របៀបបរិច្ចាគ</a>
              <a href="#about" className="hover:text-[#46629E]">អំពីយើង</a>
              <a href="#missions" className="hover:text-[#46629E]">បេសកកម្ម</a>
              <a href="#stories" className="hover:text-[#46629E]">រឿងរ៉ាវ</a>
            </nav>
            <div className="flex items-center gap-2">
              <a href="#donate" className="hidden items-center gap-2 rounded-full bg-[#C92A2A] px-4 py-2.5 text-sm font-bold text-white sm:inline-flex">
                <Heart className="h-4 w-4 fill-current" /> ចូលរួមបរិច្ចាគ
              </a>
              <button
                type="button"
                aria-label={mobileMenuOpen ? "បិទម៉ឺនុយ" : "បើកម៉ឺនុយ"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          {mobileMenuOpen && (
            <nav className="grid gap-1 border-t border-slate-100 bg-white p-3 lg:hidden">
              {[
                ["#donate", "របៀបបរិច្ចាគ"],
                ["#about", "អំពីយើង"],
                ["#missions", "បេសកកម្ម"],
                ["#stories", "រឿងរ៉ាវ"],
              ].map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <main className="pt-20">
          <section id="top" className="relative overflow-hidden">
            <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
            <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-rose-100/70 blur-3xl" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
              <div className="text-center lg:text-left">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-[#46629E] shadow-sm sm:text-sm">
                  <GraduationCap className="h-4 w-4" /> ក្រុមស្ម័គ្រចិត្ត • វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា
                </span>
                <h1 className="font-khmer-title mt-6 text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  ចែករំលែកអ្វីដែលមាន
                  <span className="mt-2 block bg-gradient-to-r from-[#46629E] to-[#C92A2A] bg-clip-text text-transparent">បង្កើតស្នាមញញឹមថ្មី</span>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                  Youth Heart Team នាំយកសម្លៀកបំពាក់ សម្ភារសិក្សា និងជំនួយចាំបាច់ទៅកាន់កុមារ និងសហគមន៍ដែលត្រូវការជំនួយនៅកម្ពុជា។
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                  <a href="#donate" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C92A2A] px-6 py-3.5 text-sm font-bold text-white shadow-lg">
                    <HandHeart className="h-5 w-5" /> ស្វែងយល់ពីរបៀបជួយ <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a href="#missions" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700">
                    <Camera className="h-5 w-5" /> មើលសកម្មភាព
                  </a>
                </div>
                <div className="mt-7 flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500 lg:justify-start">
                  <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-600" /> ទទួលសម្ភារដែលនៅប្រើបាន</span>
                  <span className="inline-flex items-center gap-1.5"><Globe className="h-4 w-4 text-[#46629E]" /> ជួយសហគមន៍នៅកម្ពុជា</span>
                </div>
              </div>
              <div className="mx-auto w-full max-w-xl">
                <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-amber-500" /> រឿងរ៉ាវពីបេសកកម្ម</span>
                  <button type="button" onClick={() => setIsHeroPlaying((playing) => !playing)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
                    {isHeroPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    {isHeroPlaying ? "ផ្អាក" : "បន្ត"}
                  </button>
                </div>
                {galleryPhotos[heroActiveIndex] && (
                  <article className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-900 shadow-xl">
                    <img src={galleryPhotos[heroActiveIndex].image} alt={galleryPhotos[heroActiveIndex].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">{galleryPhotos[heroActiveIndex].missionTag}</span>
                    <button type="button" aria-label="រូបភាពមុន" onClick={() => setHeroActiveIndex((index) => (index - 1 + galleryPhotos.length) % galleryPhotos.length)} className="absolute left-3 top-1/2 rounded-full bg-black/40 p-2.5 text-white"><ChevronLeft className="h-5 w-5" /></button>
                    <button type="button" aria-label="រូបភាពបន្ទាប់" onClick={() => setHeroActiveIndex((index) => (index + 1) % galleryPhotos.length)} className="absolute right-3 top-1/2 rounded-full bg-black/40 p-2.5 text-white"><ChevronRight className="h-5 w-5" /></button>
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                      <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-300"><MapPin className="h-3.5 w-3.5" />{galleryPhotos[heroActiveIndex].location}</span>
                      <h2 className="text-lg font-extrabold leading-snug sm:text-2xl">{galleryPhotos[heroActiveIndex].title}</h2>
                      <p className="mt-2 line-clamp-2 text-xs text-slate-200 sm:text-sm">{galleryPhotos[heroActiveIndex].description}</p>
                      <button type="button" onClick={() => setLightboxPhoto(galleryPhotos[heroActiveIndex])} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-xs font-bold"><Maximize2 className="h-4 w-4" /> មើលរូបធំ</button>
                    </div>
                  </article>
                )}
                <div className="mt-4 flex justify-center gap-2">
                  {galleryPhotos.map((photo, index) => (
                    <button key={photo.id} type="button" aria-label={`រូបភាព ${index + 1}`} onClick={() => setHeroActiveIndex(index)} className={`h-2.5 rounded-full transition-all ${heroActiveIndex === index ? "w-8 bg-[#C92A2A]" : "w-2.5 bg-slate-300"}`} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="overflow-hidden border-y border-slate-200 bg-white/70 py-5">
            <div className="mx-auto mb-3 flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E] sm:text-sm">
                <Film className="h-4 w-4" /> អនុស្សាវរីយ៍ពីបេសកកម្ម
              </span>
              <button
                type="button"
                onClick={() => setIsFilmstripPaused((paused) => !paused)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700"
              >
                {isFilmstripPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                {isFilmstripPaused ? "បន្ត" : "ផ្អាក"}
              </button>
            </div>
            <div
              className="overflow-hidden"
              onMouseEnter={() => setIsFilmstripPaused(true)}
              onMouseLeave={() => setIsFilmstripPaused(false)}
            >
              <div className={`animate-marquee gap-3 px-4 ${isFilmstripPaused ? "paused" : ""}`}>
                {[...galleryPhotos, ...galleryPhotos].map((photo, index) => (
                  <button
                    key={`${photo.id}-reel-${index}`}
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="relative h-28 w-48 shrink-0 overflow-hidden rounded-xl bg-slate-900 sm:h-36 sm:w-64"
                  >
                    <img src={photo.image} alt={photo.title} className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-slate-950/90 to-transparent px-3 pb-2 pt-5 text-left text-xs font-bold text-white">{photo.missionTag}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section id="donate" className="scroll-mt-24 border-y border-slate-200 bg-white py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto mb-10 max-w-3xl text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-[#C92A2A]"><Heart className="h-4 w-4 fill-current" /> របៀបចូលរួមចែករំលែក</span>
                <h2 className="font-khmer-title mt-3 text-3xl text-slate-900 sm:text-4xl">អំណោយតូចៗ បង្កើតភាពខុសគ្នាធំ</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">ចែករំលែកថវិកា សម្ភារសិក្សា ឬសម្ភារប្រើប្រាស់ដែលនៅមានសភាពល្អ ដើម្បីគាំទ្រកុមារ និងសហគមន៍។</p>
              </div>
              <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-3xl bg-[#46629E] p-6 text-white shadow-xl sm:p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><Gift className="h-6 w-6" /></span>
                  <h3 className="font-khmer-title mt-5 text-2xl">រាល់ការចែករំលែកមានន័យ</h3>
                  <p className="mt-3 text-sm leading-relaxed text-blue-50">អំណោយជាសម្ភារៈអាចជា សម្លៀកបំពាក់ ស្បែកជើង និងកាបូបដែលនៅល្អ។ ថវិកាជួយទិញប៊ិច សៀវភៅ ថ្នាំពេទ្យ និងរបស់ចាំបាច់សម្រាប់បេសកកម្ម។</p>
                  <div className="mt-5 flex flex-wrap gap-2">{["សម្លៀកបំពាក់", "ស្បែកជើង", "កាបូប", "សៀវភៅ", "ថ្នាំពេទ្យ"].map((item) => <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs">{item}</span>)}</div>
                  <a href={USER_PHOTOS_CONFIG.officialFacebookUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#46629E]">សាកសួរអំពីការបរិច្ចាគ <ExternalLink className="h-4 w-4" /></a>
                  <p className="mt-3 text-xs text-blue-100">សូមទាក់ទងក្រុមការងារមុនប្រគល់អំណោយ ដើម្បីសាកសួរព័ត៌មាន។</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-[#FCFBF9] p-5 sm:p-7">
                  <div className="flex flex-wrap gap-2">
                    {(["funds", "supplies", "clothes"] as const).map((tab) => (
                      <button key={tab} type="button" aria-pressed={selectedDonationTab === tab} onClick={() => setSelectedDonationTab(tab)} className={`rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${selectedDonationTab === tab ? "bg-[#46629E] text-white" : "bg-white text-slate-600"}`}>
                        {tab === "funds" ? "ថវិកា" : tab === "supplies" ? "សម្ភារសិក្សា" : "សម្ភារប្រើប្រាស់"}
                      </button>
                    ))}
                  </div>
                  <p className="mt-5 rounded-xl bg-blue-50 p-4 text-xs leading-relaxed text-blue-900">
                    {selectedDonationTab === "funds" ? "ថវិកាជួយទិញប៊ិច សៀវភៅ ថ្នាំពេទ្យ និងរបស់ចាំបាច់សម្រាប់បេសកកម្ម។" : selectedDonationTab === "supplies" ? "សៀវភៅ ប៊ិច កាបូប និងសម្ភារសិក្សាផ្សេងៗ ជួយគាំទ្រការរៀនសូត្ររបស់កុមារ។" : "សម្លៀកបំពាក់ ស្បែកជើង និងកាបូបដែលនៅល្អ អាចផ្តល់ប្រយោជន៍ដល់អ្នកដែលត្រូវការ។"}
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {impactTiers.map((tier, index) => <button key={tier.id} type="button" aria-pressed={selectedImpactTier === index} onClick={() => setSelectedImpactTier(index)} className={`rounded-xl border p-3 text-left ${selectedImpactTier === index ? "border-[#46629E] bg-white shadow" : "border-slate-200 bg-white/60"}`}><span className="text-[11px] font-bold text-[#46629E]">{tier.badge}</span><span className="mt-1 block text-xs font-bold text-slate-800">{tier.title}</span></button>)}
                  </div>
                  <div className="mt-4 rounded-xl bg-white p-4">
                    <p className="text-sm font-bold text-slate-800">{impactTiers[selectedImpactTier].quote}</p>
                    <ul className="mt-3 space-y-2">{impactTiers[selectedImpactTier].items.map((item) => <li key={item} className="flex gap-2 text-xs text-slate-600"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />{item}</li>)}</ul>
                    <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">{donationTemplateMessage}</p>
                    <button type="button" onClick={handleCopyMessage} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700">
                      {copiedMessage ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}{copiedMessage ? "បានចម្លងសារ" : "ចម្លងសារគំរូ"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="scroll-mt-24 py-16 md:py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E]"><History className="h-4 w-4" /> អំពីក្រុមការងារ</span>
                <h2 className="font-khmer-title mt-3 text-3xl leading-snug text-slate-900 sm:text-4xl">បេះដូងយុវជន ចាប់ផ្តើមពីទឹកចិត្តចង់ជួយសង្គម</h2>
                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">ក្រុមការងារ បេះដូងយុវជន ជាក្រុមស្ម័គ្រចិត្តរបស់និស្សិតនៅវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC)។ យើងរួមគ្នារៀបចំបេសកកម្ម ដើម្បីចែករំលែកសម្ភារចាំបាច់ និងក្តីសង្ឃឹមទៅកាន់កុមារ និងសហគមន៍នៅតំបន់ដាច់ស្រយាល។</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {corePillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return <div key={pillar.key} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accentColor} text-white`}><Icon className="h-5 w-5" /></span><span><span className="block text-sm font-bold">{pillar.titleKh}</span><span className="mt-1 block text-xs leading-relaxed text-slate-500">{pillar.descriptionKh}</span></span></div>;
                  })}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {originPhotos.map((photo, index) => <button key={photo.id} type="button" onClick={() => setLightboxPhoto(photo)} className={`group relative overflow-hidden rounded-2xl text-left ${index === 0 ? "sm:col-span-2" : ""}`}><img src={photo.image} alt={photo.title} className={`w-full object-cover transition group-hover:scale-105 ${index === 0 ? "aspect-video" : "aspect-[4/3]"}`} /><span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><span className="absolute bottom-4 left-4 right-4 text-sm font-bold text-white">{photo.title}</span></button>)}
              </div>
            </div>
          </section>

          <section className="border-y border-slate-200 bg-white py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto mb-10 max-w-2xl text-center"><span className="text-xs font-bold text-[#C92A2A]"><Award className="mr-1 inline h-4 w-4" /> សកម្មភាពចម្បង</span><h2 className="font-khmer-title mt-3 text-3xl text-slate-900 sm:text-4xl">រួមគ្នាដើម្បីសហគមន៍រឹងមាំ</h2></div>
              <div className="grid gap-5 md:grid-cols-2">
                {corePillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return <article key={pillar.key} className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FCFBF9]"><div className="relative aspect-video overflow-hidden bg-slate-900"><img src={pillar.photoObj.image} alt={pillar.titleKh} className="h-full w-full object-cover" /><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">{pillar.badge}</span></div><div className="flex gap-4 p-5"><span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accentColor} text-white`}><Icon className="h-5 w-5" /></span><span><span className="font-bold">{pillar.titleKh}</span><span className="mt-2 block text-sm leading-relaxed text-slate-600">{pillar.descriptionKh}</span></span></div></article>;
                })}
              </div>
            </div>
          </section>

          <section id="missions" className="scroll-mt-24 py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div><span className="inline-flex items-center gap-2 text-xs font-bold text-[#C92A2A]"><Film className="h-4 w-4" /> កម្រងរូបភាពបេសកកម្ម</span><h2 className="font-khmer-title mt-2 text-3xl text-slate-900 sm:text-4xl">សកម្មភាព និងអនុស្សាវរីយ៍</h2></div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setShowCodeVariablesOnCards((show) => !show)} className={`rounded-lg px-3 py-2 text-xs font-bold ${showCodeVariablesOnCards ? "bg-emerald-700 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}><Code2 className="mr-1 inline h-4 w-4" />{showCodeVariablesOnCards ? "លាក់ទីតាំងកូដ" : "បង្ហាញទីតាំងកូដ"}</button>
                  <button type="button" onClick={() => setGalleryViewMode("bento")} className={`rounded-lg px-3 py-2 text-xs font-bold ${galleryViewMode === "bento" ? "bg-[#46629E] text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}><LayoutGrid className="mr-1 inline h-4 w-4" /> ក្រឡាចត្រង្គ</button>
                  <button type="button" onClick={() => setGalleryViewMode("spotlight")} className={`rounded-lg px-3 py-2 text-xs font-bold ${galleryViewMode === "spotlight" ? "bg-[#46629E] text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}><Layers className="mr-1 inline h-4 w-4" /> រូបធំ</button>
                </div>
              </div>
              <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                {[["all", "ទាំងអស់"], ...Array.from(new Map(galleryPhotos.map((photo) => [photo.category, photo.missionTag])).entries())].map(([category, label]) => <button key={category} type="button" onClick={() => { setActiveCategory(category); setSpotlightIndex(0); }} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold ${activeCategory === category ? "bg-slate-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}>{label}</button>)}
              </div>
              {galleryViewMode === "bento" ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredGallery.map((photo) => <article key={photo.id} className={`group relative overflow-hidden rounded-2xl bg-slate-900 ${photo.featuredSize === "large" && activeCategory === "all" ? "sm:col-span-2 aspect-video" : "aspect-[4/3]"}`}><img src={photo.image} alt={photo.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/10" /><span className="absolute left-4 right-4 top-4 flex justify-between gap-2"><span className="truncate rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">{photo.missionTag}</span><button type="button" aria-label="មើលរូបភាពធំ" onClick={() => setLightboxPhoto(photo)} className="rounded-full bg-black/50 p-2 text-white"><Eye className="h-4 w-4" /></button></span><span className="absolute inset-x-0 bottom-0 p-5 text-white"><span className="flex items-center gap-1 text-xs text-amber-300"><MapPin className="h-3.5 w-3.5" />{photo.location}</span><span className="mt-1 block font-bold">{photo.title}</span><span className="mt-1 line-clamp-2 block text-xs text-slate-200">{photo.description}</span>{showCodeVariablesOnCards && <span className="mt-2 block truncate font-mono text-[10px] text-emerald-200">{photo.codeVariable}</span>}</span></article>)}
                </div>
              ) : filteredGallery.length > 0 && (
                <article className="relative overflow-hidden rounded-3xl bg-slate-950">
                  <img src={filteredGallery[spotlightIndex % filteredGallery.length].image} alt={filteredGallery[spotlightIndex % filteredGallery.length].title} className="aspect-video max-h-[600px] w-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
                  <button type="button" aria-label="មុន" onClick={() => setSpotlightIndex((index) => (index - 1 + filteredGallery.length) % filteredGallery.length)} className="absolute left-4 top-1/2 rounded-full bg-black/50 p-3 text-white"><ChevronLeft className="h-6 w-6" /></button>
                  <button type="button" aria-label="បន្ទាប់" onClick={() => setSpotlightIndex((index) => (index + 1) % filteredGallery.length)} className="absolute right-4 top-1/2 rounded-full bg-black/50 p-3 text-white"><ChevronRight className="h-6 w-6" /></button>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10"><span className="text-xs font-bold text-amber-300">{filteredGallery[spotlightIndex % filteredGallery.length].missionTag}</span><h3 className="mt-2 text-xl font-extrabold sm:text-3xl">{filteredGallery[spotlightIndex % filteredGallery.length].title}</h3><p className="mt-2 max-w-2xl text-sm text-slate-200">{filteredGallery[spotlightIndex % filteredGallery.length].description}</p></div>
                </article>
              )}
            </div>
          </section>

          <section id="stories" className="scroll-mt-24 border-y border-slate-200 bg-white py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto mb-10 max-w-2xl text-center"><span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E]"><Globe className="h-4 w-4" /> រឿងរ៉ាវពីក្រុមការងារ</span><h2 className="font-khmer-title mt-3 text-3xl text-slate-900 sm:text-4xl">កំណត់ហេតុ និងរឿងរ៉ាវបេសកកម្ម</h2></div>
              <div className="grid gap-5 md:grid-cols-3">
                {blogspotStories.map((story) => <article key={story.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FCFBF9]"><img src={story.image} alt="" className="aspect-[16/10] w-full object-cover" /><div className="p-5"><span className="text-xs font-bold text-[#C92A2A]">{story.tag}</span><h3 className="mt-2 font-bold text-slate-900">{story.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{story.excerpt}</p><span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#46629E]">{story.readLabel}</span></div></article>)}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 text-center"><span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E]"><HelpCircle className="h-4 w-4" /> សំណួរដែលសួរញឹកញាប់</span><h2 className="font-khmer-title mt-3 text-3xl text-slate-900">ចង់ដឹងបន្ថែម?</h2></div>
              <div className="space-y-3">{faqs.map((faq, index) => <article key={faq.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><button type="button" aria-expanded={openFaqIndex === index} onClick={() => setOpenFaqIndex((current) => current === index ? null : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-800">{faq.q}<ChevronDown className={`h-4 w-4 shrink-0 transition ${openFaqIndex === index ? "rotate-180 text-[#46629E]" : "text-slate-400"}`} /></button>{openFaqIndex === index && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{faq.a}</p>}</article>)}</div>
            </div>
          </section>
        </main>

        <footer className="bg-slate-950 py-9 text-slate-300">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <a href="#top" className="flex items-center gap-3"><YouthHeartLogo className="h-12 w-12" customUrl={USER_PHOTOS_CONFIG.customLogoUrl} /><span><span className="font-khmer-title block text-lg text-white">ក្រុមការងារ បេះដូងយុវជន</span><span className="text-xs text-slate-400">Youth Heart Team • ITC</span></span></a>
            <div className="flex flex-wrap gap-3"><a href={USER_PHOTOS_CONFIG.officialFacebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#46629E] px-4 py-2 text-xs font-bold text-white">Facebook <ExternalLink className="h-4 w-4" /></a><button type="button" onClick={() => setShowCodeModal(true)} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-bold"><Code2 className="h-4 w-4" /> របៀបកែរូបភាព</button></div>
          </div>
          <p className="mx-auto mt-7 max-w-7xl border-t border-slate-800 px-4 pt-5 text-xs text-slate-500 sm:px-6 lg:px-8">© 2026 Youth Heart Team • Institute of Technology of Cambodia</p>
        </footer>

        {lightboxPhoto && (
          <div role="presentation" onClick={() => setLightboxPhoto(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4">
            <div role="dialog" aria-modal="true" aria-label={lightboxPhoto.title} onClick={(event) => event.stopPropagation()} className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-slate-900 text-white">
              <button type="button" aria-label="បិទ" onClick={() => setLightboxPhoto(null)} className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2"><X className="h-5 w-5" /></button>
              <img src={lightboxPhoto.image} alt={lightboxPhoto.title} className="max-h-[75vh] w-full bg-black object-contain" />
              <div className="p-5"><h2 className="font-bold">{lightboxPhoto.title}</h2>{lightboxPhoto.description && <p className="mt-2 text-sm text-slate-300">{lightboxPhoto.description}</p>}</div>
            </div>
          </div>
        )}

        {showCodeModal && (
          <div role="presentation" onClick={() => setShowCodeModal(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
            <div role="dialog" aria-modal="true" aria-labelledby="photo-guide-title" onClick={(event) => event.stopPropagation()} className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
              <button type="button" aria-label="បិទ" onClick={() => setShowCodeModal(false)} className="absolute right-4 top-4 rounded-lg p-2 text-slate-500"><X className="h-5 w-5" /></button>
              <FolderOpen className="h-8 w-8 text-amber-600" />
              <h2 id="photo-guide-title" className="font-khmer-title mt-4 text-2xl text-slate-900">របៀបដាក់រូបភាពក្នុងគេហទំព័រ</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">ដាក់រូបភាពថ្មីក្នុងថត <code>app/photo</code> បន្ទាប់មកកែ import និងជ្រើសរូបភាពនៅផ្នែក <code>USER_PHOTOS_CONFIG</code> ក្នុង <code>app/page.tsx</code>។</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}