"use client";

import React, { useState, useEffect, useMemo } from "react";
import itcGroupPhoto from "./photo/Youth heart 05-2026-11.webp";
import classroomPhoto from "./photo/IMG_4111.jpg";
import donationPhoto from "./photo/photo_2026-05-28_10-57-46.jpg";
import schoolVisitPhoto from "./photo/Youth heart part5-06805.jpg";
import ruralStudentPhoto from "./photo/Youth heart part6-0277.jpg";
import {
  BLOGSPOT_ARCHIVE_MONTHS,
  BLOGSPOT_POSTS,
  BLOGSPOT_SITE_INFO,
  type BlogspotPost,
} from "./blogspot-data";
import {
  Heart,
  Sparkles,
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
  Search,
  List,
  Calendar,
  Tag,
  Phone,
  Mail,
  Rss,
  Newspaper,
  Video,
  Send,
} from "lucide-react";

// ============================================================================
// 📸 [ដាក់រូបភាពរបស់អ្នកនៅទីនេះ / PUT YOUR PHOTOS HERE IN ONE PLACE!]
// ============================================================================
const USER_PHOTOS_CONFIG = {
  customLogoUrl: "",
  officialFacebookUrl: BLOGSPOT_SITE_INFO.facebookUrl,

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
      description: "ក្រុមយុវជនស្ម័គ្រចិត្តចូលរួមបង្កើតបរិយាកាសសិក្សាដ៏រីករាយ។",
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
      description: "យុវជនស្ម័គ្រចិត្តរួមគ្នាចូលរួមក្នុងសកម្មភាពជាមួយសហគមន៍។",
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

const BLOGSPOT_POSTS_PER_PAGE = 4;

const contactPhones = BLOGSPOT_SITE_INFO.phone
  .split("/")
  .map((item) => item.trim())
  .filter(Boolean);

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}

async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for non-HTTPS contexts
    }
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

// ============================================================================
// 🎨 YOUTH HEART TEAM LOGO COMPONENT
// ============================================================================
const YouthHeartLogo = ({ className = "w-12 h-12", customUrl = "" }) => {
  if (customUrl) {
    return (
      <img
        src={customUrl}
        alt="Youth Heart Team Logo"
        referrerPolicy="no-referrer"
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

  // Navigation state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Slider state
  const [heroActiveIndex, setHeroActiveIndex] = useState(0);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);

  // Gallery Filter & View Mode ('bento' | 'spotlight')
  const [activeCategory, setActiveCategory] = useState("all");
  const [galleryViewMode, setGalleryViewMode] = useState<"bento" | "spotlight">(
    "bento",
  );
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isFilmstripPaused, setIsFilmstripPaused] = useState(false);
  const [isTickerPaused, setIsTickerPaused] = useState(false);

  // Interactive Donation Planner state
  const [selectedDonationTab, setSelectedDonationTab] = useState<
    "funds" | "supplies" | "clothes"
  >("funds");
  const [selectedImpactTier, setSelectedImpactTier] = useState(1);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Blogspot UI state (ported from youthheartteam.blogspot.com)
  const [blogspotViewMode, setBlogspotViewMode] = useState<"grid" | "list">(
    "grid",
  );
  const [blogspotSearch, setBlogspotSearch] = useState("");
  const [blogspotArchiveFilter, setBlogspotArchiveFilter] = useState<
    "all" | "2015-05" | "2014-11" | "2014-10"
  >("all");
  const [blogspotPage, setBlogspotPage] = useState(1);
  const [blogspotFeaturedIndex, setBlogspotFeaturedIndex] = useState(0);
  const [sidebarTab, setSidebarTab] = useState<"popular" | "archive" | "about">(
    "popular",
  );
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogspotPost | null>(
    null,
  );

  // Blogspot Contact Form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<string | null>(null);

  // Lightbox & Helper Modal state
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(
    null,
  );
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showCodeVariablesOnCards, setShowCodeVariablesOnCards] =
    useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Load Google Fonts (Kantumruy Pro, Koulen, Hanuman, Plus Jakarta Sans)
  useEffect(() => {
    const id = "yht-google-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.href =
      "https://fonts.googleapis.com/css2?family=Hanuman:wght@400;700&family=Kantumruy+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Koulen&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, []);

  // Close topmost modal on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (lightboxPhoto) {
        setLightboxPhoto(null);
      } else if (selectedBlogPost) {
        setSelectedBlogPost(null);
      } else if (showCodeModal) {
        setShowCodeModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxPhoto, selectedBlogPost, showCodeModal]);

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

  // Blogspot featured, filtered, and paginated posts
  const featuredBlogspotPosts = useMemo(
    () => BLOGSPOT_POSTS.filter((post) => post.isPopular),
    [],
  );

  const filteredBlogspotPosts = useMemo(() => {
    const query = blogspotSearch.trim().toLowerCase();
    return BLOGSPOT_POSTS.filter((post) => {
      const matchesArchive =
        blogspotArchiveFilter === "all" ||
        post.archiveKey === blogspotArchiveFilter;
      if (!matchesArchive) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.missionLabel.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.fullText.toLowerCase().includes(query)
      );
    });
  }, [blogspotSearch, blogspotArchiveFilter]);

  const totalBlogspotPages = Math.max(
    1,
    Math.ceil(filteredBlogspotPosts.length / BLOGSPOT_POSTS_PER_PAGE),
  );
  const safeBlogspotPage = Math.min(blogspotPage, totalBlogspotPages);
  const paginatedBlogspotPosts = filteredBlogspotPosts.slice(
    (safeBlogspotPage - 1) * BLOGSPOT_POSTS_PER_PAGE,
    safeBlogspotPage * BLOGSPOT_POSTS_PER_PAGE,
  );

  // Copy donation message helper
  const donationTemplateMessage =
    "សួស្តីក្រុមការងារ បេះដូងយុវជន (Youth Heart Team)! ខ្ញុំចង់ចូលរួមបរិច្ចាគ (ថវិកា / សម្ភារសិក្សា / សម្លៀកបំពាក់) ដើម្បីគាំទ្របេសកកម្មសប្បុរសធម៌របស់ក្រុមការងារ។ សូមជួយណែនាំអំពីរបៀបប្រគល់អំណោយផង។";

  const handleCopyMessage = async () => {
    const ok = await copyTextSafely(donationTemplateMessage);
    if (ok) {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2600);
    }
  };

  const handleContactSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) {
      setContactStatus("សូមបំពេញ Email និងសាររបស់អ្នកជាមុនសិន។");
      return;
    }
    const formatted = `Name: ${contactName.trim() || "Donor / Supporter"}\nEmail: ${contactEmail.trim()}\n\n${contactMessage.trim()}`;
    const subject = encodeURIComponent(
      `Youth Heart Team Inquiry from ${contactName.trim() || contactEmail.trim()}`,
    );
    const body = encodeURIComponent(formatted);
    await copyTextSafely(formatted);
    window.location.href = `mailto:${BLOGSPOT_SITE_INFO.emails[0]}?subject=${subject}&body=${body}`;
    setContactStatus(
      `បានបើកកម្មវិធីផ្ញើអ៊ីមែល និងចម្លងសាររួចរាល់! អ្នកក៏អាចទាក់ទងតាម Facebook ឬ ${BLOGSPOT_SITE_INFO.phone} បានផងដែរ។`,
    );
  };

  // Core 4 Pillars Data
  const corePillars = [
    {
      key: "pillar1" as const,
      number: "០១",
      titleKh: "១. បេសកកម្មសប្បុរសធម៌តាមខេត្ត (Charity Missions)",
      badge: "Mission ទី១ ដល់ ទី២៩+",
      descriptionKh:
        "ក្រុមការងារតែងតែរៀបចំបេសកកម្មចុះជួយសហគមន៍នៅតាមតំបន់ដាច់ស្រយាលជាទៀងទាត់ (តាំងពី Mission ទី១ ឆ្នាំ២០១១ រហូតដល់បច្ចុប្បន្ន) ដោយនាំយកក្តីស្រឡាញ់ទៅដល់សាលារៀនផ្ទាល់។",
      icon: MapPin,
      accentColor: "from-[#46629E] to-blue-500",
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
      photoObj: pillarsPhotos.pillar4,
    },
  ];

  // Impact Tiers for Interactive Donation Simulator
  const impactTiers = [
    {
      id: 0,
      badge: "ឈុតសិក្សាបឋម",
      title: "គាំទ្រសម្ភារសិក្សាសិស្ស ១ នាក់",
      items: [
        "សៀវភៅសរសេរ ៥ ក្បាល",
        "ប៊ិច ខ្មៅដៃ បន្ទាត់ និងជ័រលុប",
        "កាបូប ឬថង់ដាក់សម្ភារសិក្សា",
      ],
      quote:
        "ជួយឲ្យកុមារម្នាក់មានសម្ភារសិក្សាគ្រប់គ្រាន់សម្រាប់ចូលរៀនដោយទំនុកចិត្ត។",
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

  // FAQs for Donors & Volunteers
  const faqs = [
    {
      q: "តើខ្ញុំអាចបរិច្ចាគអ្វីខ្លះដល់ក្រុមការងារ បេះដូងយុវជន?",
      a: "អ្នកអាចបរិច្ចាគជាថវិកា (សម្រាប់ទិញប៊ិច សៀវភៅ ថ្នាំពេទ្យ និងស្បៀង) ឬជាសម្ភារៈប្រើប្រាស់ដែលនៅមានសភាពល្អ ដូចជា សម្លៀកបំពាក់ ស្បែកជើង កាបូប និងសម្ភារសិក្សាគ្រប់ប្រភេទ។",
    },
    {
      q: "តើខ្ញុំអាចទំនាក់ទំនងប្រគល់អំណោយនៅទីណា?",
      a: "ក្រុមការងារមានមូលដ្ឋាននៅ វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC - សាលាតិចណូ)។ អ្នកអាចទូរស័ព្ទមកលេខ  010814529 / 011216191 អ៊ីមែល soungvichka58@gmail.com/ mengsotheaareak168@gmail.com ឬទាក់ទងទំព័រ Facebook YouthHeartTeam https://www.facebook.com/YouthHeartTeam",
    },
    {
      q: "តើនិស្សិត ឬយុវជនទូទៅអាចចូលរួមជាសមាជិកស្ម័គ្រចិត្តបានទេ?",
      a: "ពិតជាបាន! ក្រុមការងារ បេះដូងយុវជន តែងតែស្វាគមន៍និស្សិត ITC និងយុវជនដែលមានទឹកចិត្តចង់ចូលរួមការងារសង្គម រៀបចំបេសកកម្ម និងពង្រឹងជំនាញ Teamwork ព្រមទាំង Leadership។",
    },
  ];

  const activeFeaturedBlogPost =
    featuredBlogspotPosts[blogspotFeaturedIndex % featuredBlogspotPosts.length];

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-slate-900 font-khmer overflow-x-hidden selection:bg-[#46629E] selection:text-white">
      {/* ====================================================================
          1. KHMER GLASSMORPHIC NAVBAR
          ==================================================================== */}
      <header className="fixed inset-x-0 top-0 z-40 shadow-sm">
        <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3">
              <YouthHeartLogo
                className="h-11 w-11 sm:h-12 sm:w-12"
                customUrl={USER_PHOTOS_CONFIG.customLogoUrl}
              />
              <span>
                <span className="font-khmer-title block text-base text-slate-900 sm:text-lg">
                  ក្រុមការងារ បេះដូងយុវជន
                </span>
                <span className="block text-xs text-slate-500">
                  Youth Heart Team • ITC
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex">
              <a href="#donate" className="hover:text-[#46629E]">
                របៀបបរិច្ចាគ
              </a>
              <a href="#about" className="hover:text-[#46629E]">
                អំពីយើង
              </a>
              <a href="#missions" className="hover:text-[#46629E]">
                បេសកកម្ម
              </a>
              <a
                href="#stories"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4c66a4]/10 px-3 py-1 text-[#4c66a4] hover:bg-[#4c66a4] hover:text-white transition"
              >
                <Newspaper className="h-3.5 w-3.5" /> បេសកម្មមុនៗ
              </a>
              <a href="#contact-widget" className="hover:text-[#46629E]">
                ទំនាក់ទំនង
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#donate"
                className="hidden items-center gap-2 rounded-full bg-[#C92A2A] px-4 py-2 text-sm font-bold text-white sm:inline-flex"
              >
                <Heart className="h-4 w-4 fill-current" /> ចូលរួមបរិច្ចាគ
              </a>
              <button
                type="button"
                aria-label={mobileMenuOpen ? "បិទម៉ឺនុយ" : "បើកម៉ឺនុយ"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
          {mobileMenuOpen && (
            <nav className="grid gap-1 border-t border-slate-100 bg-white p-3 lg:hidden">
              {[
                ["#donate", "របៀបបរិច្ចាគ"],
                ["#about", "អំពីយើង"],
                ["#missions", "បេសកកម្ម"],
                ["#stories", "បេសកម្មមុនៗ"],
                ["#contact-widget", "ទំនាក់ទំនង"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="pt-16 sm:pt-20">
        {/* ====================================================================
            2. HERO SECTION
            ==================================================================== */}
        <section id="top" className="relative overflow-hidden scroll-mt-20">
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-rose-100/70 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
            <div className="text-center lg:text-left">
              <span className="animate-float-slow inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-[#46629E] shadow-sm sm:text-sm">
                <GraduationCap className="h-4 w-4" /> ក្រុមស្ម័គ្រចិត្ត •
                វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា
              </span>
              <h1 className="font-khmer-title mt-6 text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                ចែករំលែកអ្វីដែលមាន
                <span className="mt-2 block bg-gradient-to-r from-[#46629E] to-[#C92A2A] bg-clip-text text-transparent">
                  បង្កើតស្នាមញញឹមថ្មី
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                {BLOGSPOT_SITE_INFO.taglineKh} — Youth Heart Team
                នាំយកសម្លៀកបំពាក់ សម្ភារសិក្សា និងជំនួយចាំបាច់ទៅកាន់កុមារ
                និងសហគមន៍ដែលត្រូវការជំនួយនៅកម្ពុជា។
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <a
                  href="#donate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C92A2A] px-6 py-3.5 text-sm font-bold text-white shadow-lg"
                >
                  <HandHeart className="h-5 w-5" /> ស្វែងយល់ពីរបៀបជួយ{" "}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#stories"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700"
                >
                  <Newspaper className="h-5 w-5 text-[#4c66a4]" /> មើលបណ្ណសារ
                  Blogspot (2011–2015)
                </a>
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500 lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />{" "}
                  ទទួលសម្ភារដែលនៅប្រើបាន
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#46629E]" />{" "}
                  ជួយសហគមន៍នៅកម្ពុជា
                </span>
              </div>
            </div>

            <div className="mx-auto w-full max-w-xl">
              <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-500" />{" "}
                  រឿងរ៉ាវពីបេសកកម្ម
                </span>
                <button
                  type="button"
                  onClick={() => setIsHeroPlaying((playing) => !playing)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5"
                >
                  {isHeroPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  {isHeroPlaying ? "ផ្អាក" : "បន្ត"}
                </button>
              </div>
              {galleryPhotos[heroActiveIndex] && (
                <article className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-900 shadow-xl">
                  <img
                    src={galleryPhotos[heroActiveIndex].image}
                    alt={galleryPhotos[heroActiveIndex].title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    {galleryPhotos[heroActiveIndex].missionTag}
                  </span>
                  <button
                    type="button"
                    aria-label="រូបភាពមុន"
                    onClick={() =>
                      setHeroActiveIndex(
                        (index) =>
                          (index - 1 + galleryPhotos.length) %
                          galleryPhotos.length,
                      )
                    }
                    className="absolute left-3 top-1/2 rounded-full bg-black/40 p-2.5 text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="រូបភាពបន្ទាប់"
                    onClick={() =>
                      setHeroActiveIndex(
                        (index) => (index + 1) % galleryPhotos.length,
                      )
                    }
                    className="absolute right-3 top-1/2 rounded-full bg-black/40 p-2.5 text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                    <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                      {galleryPhotos[heroActiveIndex].location}
                    </span>
                    <h2 className="text-lg font-extrabold leading-snug sm:text-2xl">
                      {galleryPhotos[heroActiveIndex].title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-200 sm:text-sm">
                      {galleryPhotos[heroActiveIndex].description}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto(galleryPhotos[heroActiveIndex])
                      }
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-xs font-bold"
                    >
                      <Maximize2 className="h-4 w-4" /> មើលរូបធំ
                    </button>
                  </div>
                </article>
              )}
              <div className="mt-4 flex justify-center gap-2">
                {galleryPhotos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    aria-label={`រូបភាព ${index + 1}`}
                    onClick={() => setHeroActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      heroActiveIndex === index
                        ? "w-8 bg-[#C92A2A]"
                        : "w-2.5 bg-slate-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. BLOGSPOT BREAKING NEWS TICKER (ព័ត៌មានថ្មីៗ - #newsticker)
            ==================================================================== */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded bg-[#4c66a4] px-3 py-1 text-xs font-bold text-white">
              <Newspaper className="h-3.5 w-3.5" /> ព័ត៌មានថ្មីៗ
            </span>
            <div
              className="flex-1 overflow-hidden"
              onMouseEnter={() => setIsTickerPaused(true)}
              onMouseLeave={() => setIsTickerPaused(false)}
            >
              <div
                className={`animate-marquee items-center gap-6 ${
                  isTickerPaused ? "paused" : ""
                }`}
              >
                {[...BLOGSPOT_POSTS, ...BLOGSPOT_POSTS].map((post, index) => (
                  <button
                    key={`${post.id}-ticker-${index}`}
                    type="button"
                    onClick={() => setSelectedBlogPost(post)}
                    className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#4c66a4]"
                  >
                    <img
                      src={post.coverImage}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded border border-slate-200 object-cover"
                    />
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-[#cc181e]">
                      {post.missionLabel}
                    </span>
                    <span>{post.title}</span>
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              aria-label={
                isTickerPaused ? "បន្តព័ត៌មានរំកិល" : "ផ្អាកព័ត៌មានរំកិល"
              }
              onClick={() => setIsTickerPaused((paused) => !paused)}
              className="shrink-0 rounded border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:text-slate-900"
            >
              {isTickerPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </section>

        {/* ====================================================================
            4. INFINITE PHOTO MEMORIES FILMSTRIP
            ==================================================================== */}
        <section className="overflow-hidden border-b border-slate-200 bg-white/70 py-5">
          <div className="mx-auto mb-3 flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E] sm:text-sm">
              <Film className="h-4 w-4" /> អនុស្សាវរីយ៍ពីបេសកកម្ម
            </span>
            <button
              type="button"
              onClick={() => setIsFilmstripPaused((paused) => !paused)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700"
            >
              {isFilmstripPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
              {isFilmstripPaused ? "បន្ត" : "ផ្អាក"}
            </button>
          </div>
          <div
            className="overflow-hidden"
            onMouseEnter={() => setIsFilmstripPaused(true)}
            onMouseLeave={() => setIsFilmstripPaused(false)}
          >
            <div
              className={`animate-marquee gap-3 px-4 ${
                isFilmstripPaused ? "paused" : ""
              }`}
            >
              {[...galleryPhotos, ...galleryPhotos].map((photo, index) => (
                <button
                  key={`${photo.id}-reel-${index}`}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="relative h-28 w-48 shrink-0 overflow-hidden rounded-xl bg-slate-900 sm:h-36 sm:w-64"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-slate-950/90 to-transparent px-3 pb-2 pt-5 text-left text-xs font-bold text-white">
                    {photo.missionTag}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. INTERACTIVE DONATION PLANNER
            ==================================================================== */}
        <section
          id="donate"
          className="scroll-mt-32 border-b border-slate-200 bg-white py-16 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-[#C92A2A]">
                <Heart className="h-4 w-4 fill-current" /> របៀបចូលរួមចែករំលែក
              </span>
              <h2 className="font-khmer-title mt-3 text-3xl text-slate-900 sm:text-4xl">
                អំណោយតូចៗ បង្កើតភាពខុសគ្នាធំ
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                ចែករំលែកថវិកា សម្ភារសិក្សា ឬសម្ភារប្រើប្រាស់ដែលនៅមានសភាពល្អ
                ដើម្បីគាំទ្រកុមារ និងសហគមន៍។
              </p>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-3xl bg-[#46629E] p-6 text-white shadow-xl sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Gift className="h-6 w-6" />
                </span>
                <h3 className="font-khmer-title mt-5 text-2xl">
                  រាល់ការចែករំលែកមានន័យ
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-50">
                  អំណោយជាសម្ភារៈអាចជា សម្លៀកបំពាក់ ស្បែកជើង និងកាបូបដែលនៅល្អ។
                  ថវិកាជួយទិញប៊ិច សៀវភៅ ថ្នាំពេទ្យ
                  និងរបស់ចាំបាច់សម្រាប់បេសកកម្ម។
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "សម្លៀកបំពាក់",
                    "ស្បែកជើង",
                    "កាបូប",
                    "សៀវភៅ",
                    "ថ្នាំពេទ្យ",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={USER_PHOTOS_CONFIG.officialFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#46629E]"
                  >
                    សាកសួរតាម Facebook <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={toTelHref(
                      contactPhones[0] ?? BLOGSPOT_SITE_INFO.phone,
                    )}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-bold text-white"
                  >
                    <Phone className="h-4 w-4" />{" "}
                    {BLOGSPOT_SITE_INFO.phoneDisplay}
                  </a>
                </div>
                <p className="mt-3 text-xs text-blue-100">
                  សូមទាក់ទងក្រុមការងារមុនប្រគល់អំណោយ ដើម្បីសាកសួរព័ត៌មាន។
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-[#FCFBF9] p-5 sm:p-7">
                <div className="flex flex-wrap gap-2">
                  {(["funds", "supplies", "clothes"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={selectedDonationTab === tab}
                      onClick={() => setSelectedDonationTab(tab)}
                      className={`rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${
                        selectedDonationTab === tab
                          ? "bg-[#46629E] text-white"
                          : "bg-white text-slate-600"
                      }`}
                    >
                      {tab === "funds"
                        ? "ថវិកា"
                        : tab === "supplies"
                          ? "សម្ភារសិក្សា"
                          : "សម្ភារប្រើប្រាស់"}
                    </button>
                  ))}
                </div>
                <p className="mt-5 rounded-xl bg-blue-50 p-4 text-xs leading-relaxed text-blue-900">
                  {selectedDonationTab === "funds"
                    ? "ថវិកាជួយទិញប៊ិច សៀវភៅ ថ្នាំពេទ្យ និងរបស់ចាំបាច់សម្រាប់បេសកកម្ម។"
                    : selectedDonationTab === "supplies"
                      ? "សៀវភៅ ប៊ិច កាបូប និងសម្ភារសិក្សាផ្សេងៗ ជួយគាំទ្រការរៀនសូត្ររបស់កុមារ។"
                      : "សម្លៀកបំពាក់ ស្បែកជើង និងកាបូបដែលនៅល្អ អាចផ្តល់ប្រយោជន៍ដល់អ្នកដែលត្រូវការ។"}
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {impactTiers.map((tier, index) => (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={selectedImpactTier === index}
                      onClick={() => setSelectedImpactTier(index)}
                      className={`rounded-xl border p-3 text-left ${
                        selectedImpactTier === index
                          ? "border-[#46629E] bg-white shadow"
                          : "border-slate-200 bg-white/60"
                      }`}
                    >
                      <span className="text-[11px] font-bold text-[#46629E]">
                        {tier.badge}
                      </span>
                      <span className="mt-1 block text-xs font-bold text-slate-800">
                        {tier.title}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-xl bg-white p-4">
                  <p className="text-sm font-bold text-slate-800">
                    {impactTiers[selectedImpactTier].quote}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {impactTiers[selectedImpactTier].items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                    {donationTemplateMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700"
                  >
                    {copiedMessage ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copiedMessage ? "បានចម្លងសារ" : "ចម្លងសារគំរូ"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. ABOUT & ORIGIN STORY (ITC + BLOGSPOT ORIGIN)
            ==================================================================== */}
        <section id="about" className="scroll-mt-32 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E]">
                <History className="h-4 w-4" /> អំពីក្រុមការងារ
              </span>
              <h2 className="font-khmer-title mt-3 text-3xl leading-snug text-slate-900 sm:text-4xl">
                បេះដូងយុវជន ចាប់ផ្តើមពីទឹកចិត្តចង់ជួយសង្គម
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                ក្រុមការងារ បេះដូងយុវជន (Youth Heart Team)
                គឺជាក្រុមស្ម័គ្រចិត្តរបស់និស្សិតនៅវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា
                (ITC - ជាពិសេសនិស្សិតផ្នែក Industrial and Mechanical
                Engineering) ដែលបានចាប់ផ្តើមបេសកកម្មទី១ កាលពីថ្ងៃទី ២៧ ខែមិនា
                ឆ្នាំ ២០១១ ដើម្បីចែករំលែកសម្ភារចាំបាច់ និងក្តីសង្ឃឹមទៅកាន់កុមារ
                និងសហគមន៍នៅតំបន់ដាច់ស្រយាល។
              </p>
              <div className="mt-6 space-y-3">
                {BLOGSPOT_SITE_INFO.aboutSections.map((section) => (
                  <div
                    key={section.heading}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <span className="block text-xs font-extrabold uppercase tracking-wider text-[#4c66a4]">
                      {section.heading}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {originPhotos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className={`group relative overflow-hidden rounded-2xl text-left ${
                    index === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className={`w-full object-cover transition group-hover:scale-105 ${
                      index === 0 ? "aspect-video" : "aspect-[4/3]"
                    }`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#46629E] px-2.5 py-1 text-[11px] font-bold text-white">
                    {photo.badge}
                  </span>
                  <span className="absolute bottom-4 left-4 right-4 text-sm font-bold text-white">
                    {photo.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. CORE 4 PILLARS
            ==================================================================== */}
        <section className="border-y border-slate-200 bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-xs font-bold text-[#C92A2A]">
                <Award className="mr-1 inline h-4 w-4" /> សកម្មភាពចម្បង
              </span>
              <h2 className="font-khmer-title mt-3 text-3xl text-slate-900 sm:text-4xl">
                រួមគ្នាដើម្បីសហគមន៍រឹងមាំ
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {corePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.key}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FCFBF9]"
                  >
                    <div className="relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={pillar.photoObj.image}
                        alt={pillar.titleKh}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">
                        {pillar.badge}
                      </span>
                    </div>
                    <div className="flex gap-4 p-5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accentColor} text-white`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="font-bold">{pillar.titleKh}</span>
                        <span className="mt-2 block text-sm leading-relaxed text-slate-600">
                          {pillar.descriptionKh}
                        </span>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            8. INTERACTIVE MISSION PHOTO GALLERY
            ==================================================================== */}
        <section id="missions" className="scroll-mt-32 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#C92A2A]">
                  <Film className="h-4 w-4" /> កម្រងរូបភាពបេសកកម្ម
                </span>
                <h2 className="font-khmer-title mt-2 text-3xl text-slate-900 sm:text-4xl">
                  សកម្មភាព និងអនុស្សាវរីយ៍
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowCodeVariablesOnCards((show) => !show)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold ${
                    showCodeVariablesOnCards
                      ? "bg-emerald-700 text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  <Code2 className="mr-1 inline h-4 w-4" />
                  {showCodeVariablesOnCards
                    ? "លាក់ទីតាំងកូដ"
                    : "បង្ហាញទីតាំងកូដ"}
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryViewMode("bento")}
                  className={`rounded-lg px-3 py-2 text-xs font-bold ${
                    galleryViewMode === "bento"
                      ? "bg-[#46629E] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  <LayoutGrid className="mr-1 inline h-4 w-4" /> ក្រឡាចត្រង្គ
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryViewMode("spotlight")}
                  className={`rounded-lg px-3 py-2 text-xs font-bold ${
                    galleryViewMode === "spotlight"
                      ? "bg-[#46629E] text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  <Layers className="mr-1 inline h-4 w-4" /> រូបធំ
                </button>
              </div>
            </div>

            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {[
                ["all", "ទាំងអស់"],
                ...Array.from(
                  new Map(
                    galleryPhotos.map((photo) => [
                      photo.category,
                      photo.missionTag,
                    ]),
                  ).entries(),
                ),
              ].map(([category, label]) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSpotlightIndex(0);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold ${
                    activeCategory === category
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {galleryViewMode === "bento" ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGallery.map((photo) => (
                  <article
                    key={photo.id}
                    className={`group relative overflow-hidden rounded-2xl bg-slate-900 ${
                      photo.featuredSize === "large" && activeCategory === "all"
                        ? "sm:col-span-2 aspect-video"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/10" />
                    <span className="absolute left-4 right-4 top-4 flex justify-between gap-2">
                      <span className="truncate rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
                        {photo.missionTag}
                      </span>
                      <button
                        type="button"
                        aria-label="មើលរូបភាពធំ"
                        onClick={() => setLightboxPhoto(photo)}
                        className="rounded-full bg-black/50 p-2 text-white"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="flex items-center gap-1 text-xs text-amber-300">
                        <MapPin className="h-3.5 w-3.5" />
                        {photo.location}
                      </span>
                      <span className="mt-1 block font-bold">
                        {photo.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs text-slate-200">
                        {photo.description}
                      </span>
                      {showCodeVariablesOnCards && (
                        <span className="mt-2 block truncate font-mono text-[10px] text-emerald-200">
                          {photo.codeVariable}
                        </span>
                      )}
                    </span>
                  </article>
                ))}
              </div>
            ) : (
              filteredGallery.length > 0 && (
                <article className="relative overflow-hidden rounded-3xl bg-slate-950">
                  <img
                    src={
                      filteredGallery[spotlightIndex % filteredGallery.length]
                        .image
                    }
                    alt={
                      filteredGallery[spotlightIndex % filteredGallery.length]
                        .title
                    }
                    className="aspect-video max-h-[600px] w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-white">
                      {(spotlightIndex % filteredGallery.length) + 1} /{" "}
                      {filteredGallery.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto(
                          filteredGallery[
                            spotlightIndex % filteredGallery.length
                          ],
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Maximize2 className="h-4 w-4" /> មើលរូបធំ
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label="មុន"
                    onClick={() =>
                      setSpotlightIndex(
                        (index) =>
                          (index - 1 + filteredGallery.length) %
                          filteredGallery.length,
                      )
                    }
                    className="absolute left-4 top-1/2 rounded-full bg-black/50 p-3 text-white"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="បន្ទាប់"
                    onClick={() =>
                      setSpotlightIndex(
                        (index) => (index + 1) % filteredGallery.length,
                      )
                    }
                    className="absolute right-4 top-1/2 rounded-full bg-black/50 p-3 text-white"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
                    <span className="text-xs font-bold text-amber-300">
                      {
                        filteredGallery[spotlightIndex % filteredGallery.length]
                          .missionTag
                      }
                    </span>
                    <h3 className="mt-2 text-xl font-extrabold sm:text-3xl">
                      {
                        filteredGallery[spotlightIndex % filteredGallery.length]
                          .title
                      }
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm text-slate-200">
                      {
                        filteredGallery[spotlightIndex % filteredGallery.length]
                          .description
                      }
                    </p>
                    {showCodeVariablesOnCards && (
                      <p className="mt-2 font-mono text-xs text-emerald-300">
                        {
                          filteredGallery[
                            spotlightIndex % filteredGallery.length
                          ].codeVariable
                        }
                      </p>
                    )}
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        {/* ====================================================================
            9. INTEGRATED BLOGSPOT UI ARCHIVE (youthheartteam.blogspot.com)
            ==================================================================== */}
        <section
          id="stories"
          className="scroll-mt-32 border-y border-slate-200 bg-[#F3F5F9] py-16 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Blogspot Banner Header */}
            <div className="mb-8 flex flex-col justify-between gap-5 rounded-3xl bg-[#4c66a4] p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-center gap-4">
                <img
                  src={BLOGSPOT_SITE_INFO.logoUrl}
                  alt={BLOGSPOT_SITE_INFO.title}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-xl bg-white/10 p-1 object-contain ring-2 ring-white/40"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold">
                    <Globe className="h-3.5 w-3.5" /> Official Blogspot Archive
                    (2011–2015)
                  </span>
                  <h2 className="font-khmer-title mt-1.5 text-2xl sm:text-3xl">
                    {BLOGSPOT_SITE_INFO.title} • កំណត់ហេតុបេសកកម្មទី ១–១១
                  </h2>
                  <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                    {BLOGSPOT_SITE_INFO.taglineKh} (
                    {BLOGSPOT_SITE_INFO.taglineEn})
                  </p>
                </div>
              </div>
              <a
                href={BLOGSPOT_SITE_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#4c66a4] shadow hover:bg-blue-50 sm:text-sm"
              >
                បើកគេហទំព័រ Blogspot ដើម <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* 2-Column Blogspot Layout: Main Wrapper + Sidebar Wrapper */}
            <div className="grid items-start gap-7 lg:grid-cols-[1.65fr_1fr]">
              {/* LEFT: Main Blogspot Column (#main-wrapper) */}
              <div className="space-y-6">
                {/* Featured Blogspot Slideshow (#featpost) */}
                {activeFeaturedBlogPost && (
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                    <div className="relative aspect-[16/9] max-h-[360px] w-full overflow-hidden rounded-xl bg-slate-900">
                      <img
                        src={activeFeaturedBlogPost.coverImage}
                        alt={activeFeaturedBlogPost.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label="មុន"
                          onClick={() =>
                            setBlogspotFeaturedIndex(
                              (i) =>
                                (i - 1 + featuredBlogspotPosts.length) %
                                featuredBlogspotPosts.length,
                            )
                          }
                          className="rounded bg-[#4c66a4] p-1.5 text-white hover:bg-slate-900"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="បន្ទាប់"
                          onClick={() =>
                            setBlogspotFeaturedIndex(
                              (i) => (i + 1) % featuredBlogspotPosts.length,
                            )
                          }
                          className="rounded bg-[#4c66a4] p-1.5 text-white hover:bg-slate-900"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                        <span className="rounded bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white">
                          Featured • {activeFeaturedBlogPost.missionLabel}
                        </span>
                      </div>
                      <div className="absolute inset-x-3 bottom-3 rounded-lg border-l-4 border-r-4 border-[#4c66a4] bg-black/80 p-3.5 text-white sm:p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-blue-300">
                            {activeFeaturedBlogPost.dateLabel} •{" "}
                            {activeFeaturedBlogPost.images.length} រូបភាព
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedBlogPost(activeFeaturedBlogPost)
                            }
                            className="rounded bg-[#4c66a4] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#cc181e]"
                          >
                            អានអត្ថបទពេញ »
                          </button>
                        </div>
                        <h3 className="mt-1 text-sm font-bold leading-snug sm:text-base">
                          {activeFeaturedBlogPost.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-300">
                          {activeFeaturedBlogPost.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Blogspot Posts Header + Search + List/Grid Mode (#mainwrap-post) */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-900" />
                      <h3 className="font-khmer-title text-xl uppercase text-slate-900">
                        ការផ្សាយថ្មីបំផុត
                      </h3>
                      <span className="rounded-full bg-[#4c66a4]/10 px-2.5 py-0.5 text-xs font-bold text-[#4c66a4]">
                        {filteredBlogspotPosts.length} អត្ថបទ
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="search"
                          value={blogspotSearch}
                          onChange={(e) => {
                            setBlogspotSearch(e.target.value);
                            setBlogspotPage(1);
                          }}
                          placeholder="ស្វែងរកបេសកកម្ម..."
                          aria-label="ស្វែងរកអត្ថបទ Blogspot"
                          className="w-44 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4c66a4] focus:bg-white focus:outline-none sm:w-56"
                        />
                      </div>

                      <div
                        className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5"
                        role="group"
                        aria-label="របៀបបង្ហាញ"
                      >
                        <button
                          type="button"
                          title="List mode"
                          aria-pressed={blogspotViewMode === "list"}
                          onClick={() => setBlogspotViewMode("list")}
                          className={`rounded-md p-1.5 ${
                            blogspotViewMode === "list"
                              ? "bg-[#4c66a4] text-white"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          <List className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          title="Grid mode"
                          aria-pressed={blogspotViewMode === "grid"}
                          onClick={() => setBlogspotViewMode("grid")}
                          className={`rounded-md p-1.5 ${
                            blogspotViewMode === "grid"
                              ? "bg-[#4c66a4] text-white"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          <LayoutGrid className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Archive Month Pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {BLOGSPOT_ARCHIVE_MONTHS.map((month) => (
                      <button
                        key={month.key}
                        type="button"
                        onClick={() => {
                          setBlogspotArchiveFilter(month.key);
                          setBlogspotPage(1);
                        }}
                        className={`rounded px-3 py-1 text-xs font-bold transition ${
                          blogspotArchiveFilter === month.key
                            ? "bg-[#4c66a4] text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {month.label} ({month.count})
                      </button>
                    ))}
                  </div>

                  {/* Post Feed Cards */}
                  {paginatedBlogspotPosts.length === 0 ? (
                    <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                      រកមិនឃើញអត្ថបទដែលត្រូវនឹងការស្វែងរករបស់អ្នកទេ។
                    </div>
                  ) : (
                    <div
                      className={`mt-6 ${
                        blogspotViewMode === "grid"
                          ? "grid gap-5 sm:grid-cols-2"
                          : "space-y-4"
                      }`}
                    >
                      {paginatedBlogspotPosts.map((post) => (
                        <article
                          key={post.id}
                          className={`group overflow-hidden rounded-xl border border-slate-200 bg-[#FCFBF9] transition hover:border-[#4c66a4] ${
                            blogspotViewMode === "list"
                              ? "flex flex-col sm:flex-row"
                              : "flex flex-col"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedBlogPost(post)}
                            className={`relative shrink-0 overflow-hidden bg-slate-900 text-left ${
                              blogspotViewMode === "list"
                                ? "aspect-video sm:w-52 sm:aspect-auto"
                                : "aspect-[16/10] w-full"
                            }`}
                          >
                            <img
                              src={post.coverImage}
                              alt={post.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <span className="absolute bottom-2 left-2 rounded bg-black/80 px-2 py-0.5 text-[10px] font-bold text-white">
                              {post.dateLabel}
                            </span>
                            {post.images.length > 1 && (
                              <span className="absolute right-2 top-2 rounded bg-[#cc181e] px-2 py-0.5 text-[10px] font-bold text-white">
                                {post.images.length} រូបភាព
                              </span>
                            )}
                          </button>

                          <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                                <span className="inline-flex items-center gap-1 rounded bg-[#4c66a4] px-2 py-0.5 text-white">
                                  <Tag className="h-3 w-3" /> {post.category}
                                </span>
                                <span className="text-[#cc181e]">
                                  {post.missionLabel}
                                </span>
                              </div>
                              <h4 className="mt-2 text-sm font-bold leading-snug text-slate-900 sm:text-base">
                                <button
                                  type="button"
                                  onClick={() => setSelectedBlogPost(post)}
                                  className="text-left hover:text-[#4c66a4]"
                                >
                                  {post.title}
                                </button>
                              </h4>
                              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                                {post.summary}
                              </p>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                              <button
                                type="button"
                                onClick={() => setSelectedBlogPost(post)}
                                className="inline-flex items-center gap-1 text-xs font-bold text-[#4c66a4] hover:text-[#cc181e]"
                              >
                                អានបន្ថែម / Read more »
                              </button>
                              <a
                                href={post.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900"
                              >
                                Blogspot <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {/* Blogspot Pagination (#pageNavi) */}
                  {totalBlogspotPages > 1 && (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                      <span className="text-xs text-slate-500">
                        ទំព័រ {safeBlogspotPage} / {totalBlogspotPages}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={safeBlogspotPage <= 1}
                          onClick={() =>
                            setBlogspotPage((p) => Math.max(1, p - 1))
                          }
                          className="rounded bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                        >
                          « មុន
                        </button>
                        {Array.from(
                          { length: totalBlogspotPages },
                          (_, i) => i + 1,
                        ).map((pageNum) => (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => setBlogspotPage(pageNum)}
                            className={`rounded px-3 py-1.5 text-xs font-bold ${
                              safeBlogspotPage === pageNum
                                ? "bg-[#4c66a4] text-white"
                                : "bg-slate-900 text-white hover:bg-[#4c66a4]"
                            }`}
                          >
                            {pageNum}
                          </button>
                        ))}
                        <button
                          type="button"
                          disabled={safeBlogspotPage >= totalBlogspotPages}
                          onClick={() =>
                            setBlogspotPage((p) =>
                              Math.min(totalBlogspotPages, p + 1),
                            )
                          }
                          className="rounded bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                        >
                          បន្ទាប់ »
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT: Blogspot Sidebar Column (#sidebar-wrapper) */}
              <aside className="space-y-6">
                {/* Tabbed Sidebar Widget (#sidebar-tengah / organicTabs) */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="grid grid-cols-3 border-b border-[#4c66a4] text-center text-xs font-bold uppercase">
                    {(
                      [
                        ["popular", "Populars"],
                        ["archive", "Archive"],
                        ["about", "About"],
                      ] as const
                    ).map(([tabKey, tabLabel]) => (
                      <button
                        key={tabKey}
                        type="button"
                        onClick={() => setSidebarTab(tabKey)}
                        className={`py-3 transition ${
                          sidebarTab === tabKey
                            ? "bg-[#4c66a4] text-white"
                            : "bg-white text-[#4c66a4] hover:bg-blue-50"
                        }`}
                      >
                        {tabLabel}
                      </button>
                    ))}
                  </div>

                  <div className="p-5">
                    {sidebarTab === "popular" && (
                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-slate-900">
                          <span className="h-2 w-2 rounded-full bg-slate-900" />
                          អត្ថបទពេញនិយម (Popular Posts)
                        </h4>
                        <ul className="space-y-3">
                          {featuredBlogspotPosts.map((post) => (
                            <li key={post.id}>
                              <button
                                type="button"
                                onClick={() => setSelectedBlogPost(post)}
                                className="flex w-full items-start gap-3 rounded-lg p-1.5 text-left transition hover:bg-slate-50"
                              >
                                <img
                                  src={post.coverImage}
                                  alt={post.title}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="h-14 w-14 shrink-0 rounded border border-slate-200 object-cover"
                                />
                                <span className="min-w-0">
                                  <span className="line-clamp-2 block text-xs font-bold text-slate-900 hover:text-[#4c66a4]">
                                    {post.title}
                                  </span>
                                  <span className="mt-1 block text-[11px] text-slate-500">
                                    {post.dateLabel} • {post.images.length}{" "}
                                    រូបភាព
                                  </span>
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sidebarTab === "archive" && (
                      <div>
                        <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-slate-900">
                          <Calendar className="h-4 w-4 text-[#4c66a4]" />
                          ការផ្សាយព័ត៌មាន (Archive)
                        </h4>
                        <ul className="space-y-2">
                          {BLOGSPOT_ARCHIVE_MONTHS.map((month) => (
                            <li key={month.key}>
                              <button
                                type="button"
                                onClick={() => {
                                  setBlogspotArchiveFilter(month.key);
                                  setBlogspotPage(1);
                                }}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                                  blogspotArchiveFilter === month.key
                                    ? "bg-[#4c66a4] text-white"
                                    : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                                }`}
                              >
                                <span>{month.label}</span>
                                <span className="rounded-full bg-black/10 px-2 py-0.5 text-[11px]">
                                  {month.count}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sidebarTab === "about" && (
                      <div className="space-y-3 text-xs leading-relaxed text-slate-600">
                        <p className="font-bold text-[#4c66a4]">
                          {BLOGSPOT_SITE_INFO.taglineKh}
                        </p>
                        <p>{BLOGSPOT_SITE_INFO.description}</p>
                        <a
                          href={BLOGSPOT_SITE_INFO.aboutUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#cc181e] hover:underline"
                        >
                          មើលទំព័រ About Us លើ Blogspot{" "}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Labels & Social Channels (#Label1 & #HTML3) */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Tag className="h-4 w-4 text-[#4c66a4]" /> អត្ថបទជាក្រុម &
                    តាមយើង
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setBlogspotArchiveFilter("all");
                        setBlogspotSearch("");
                        setBlogspotPage(1);
                      }}
                      className="inline-flex items-center gap-1.5 rounded bg-[#4c66a4] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      បេសកកម្ម ({BLOGSPOT_POSTS.length})
                    </button>
                    <a
                      href={BLOGSPOT_SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded bg-[#3C5B9B] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      Facebook Page <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={BLOGSPOT_SITE_INFO.rssUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded bg-amber-600 px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <Rss className="h-3 w-3" /> RSS Feed
                    </a>
                  </div>
                </div>

                {/* Blogspot Contact Us Widget (#ContactForm1) */}
                <div
                  id="contact-widget"
                  className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Mail className="h-4 w-4 text-[#cc181e]" /> ទំនាក់ទំនងមកយើង
                    (Contact Us)
                  </h4>
                  <div className="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="flex flex-wrap items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#4c66a4]" />
                      {contactPhones.map((phone, idx) => (
                        <React.Fragment key={phone}>
                          {idx > 0 && <span>/</span>}
                          <a
                            href={toTelHref(phone)}
                            className="font-bold hover:text-[#4c66a4]"
                          >
                            {phone}
                          </a>
                        </React.Fragment>
                      ))}
                    </p>
                    <p className="flex flex-wrap items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#4c66a4]" />
                      <a
                        href={`mailto:${BLOGSPOT_SITE_INFO.emails[0]}`}
                        className="hover:underline"
                      >
                        {BLOGSPOT_SITE_INFO.emails[0]}
                      </a>
                      <span>|</span>
                      <a
                        href={`mailto:${BLOGSPOT_SITE_INFO.emails[1]}`}
                        className="hover:underline"
                      >
                        {BLOGSPOT_SITE_INFO.emails[1]}
                      </a>
                    </p>
                  </div>

                  <form
                    onSubmit={handleContactSubmit}
                    className="mt-4 space-y-3"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        ឈ្មោះ (Name)
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#4c66a4] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        អ៊ីមែល (Email) <span className="text-[#cc181e]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#4c66a4] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        សារ (Message) <span className="text-[#cc181e]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#4c66a4] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4c66a4] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#3b538c]"
                    >
                      <Send className="h-3.5 w-3.5" /> ផ្ញើសារ (Send)
                    </button>
                    {contactStatus && (
                      <p className="rounded-lg bg-emerald-50 p-2.5 text-[11px] leading-relaxed text-emerald-800">
                        {contactStatus}
                      </p>
                    )}
                  </form>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ====================================================================
            10. FREQUENTLY ASKED QUESTIONS
            ==================================================================== */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#46629E]">
                <HelpCircle className="h-4 w-4" /> សំណួរដែលសួរញឹកញាប់
              </span>
              <h2 className="font-khmer-title mt-3 text-3xl text-slate-900">
                ចង់ដឹងបន្ថែម?
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <article
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={openFaqIndex === index}
                    onClick={() =>
                      setOpenFaqIndex((current) =>
                        current === index ? null : index,
                      )
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-800"
                  >
                    {faq.q}
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition ${
                        openFaqIndex === index
                          ? "rotate-180 text-[#46629E]"
                          : "text-slate-400"
                      }`}
                    />
                  </button>
                  {openFaqIndex === index && (
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          11. MULTI-COLUMN FOOTER (INTEGRATED BLOGSPOT WIDGETS)
          ==================================================================== */}
      <footer className="bg-slate-950 py-12 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <YouthHeartLogo
                className="h-12 w-12"
                customUrl={USER_PHOTOS_CONFIG.customLogoUrl}
              />
              <span>
                <span className="font-khmer-title block text-lg text-white">
                  ក្រុមការងារ បេះដូងយុវជន
                </span>
                <span className="text-xs text-slate-400">
                  Youth Heart Team • ITC
                </span>
              </span>
            </a>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {BLOGSPOT_SITE_INFO.description}
            </p>
            <p className="mt-2 text-xs font-semibold text-blue-300">
              {BLOGSPOT_SITE_INFO.taglineKh} ({BLOGSPOT_SITE_INFO.taglineEn})
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase text-blue-300">
              <Video className="h-4 w-4" /> វីដេអូ និងសកម្មភាព
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {BLOGSPOT_SITE_INFO.teamVideos.map((video) => (
                <li key={video.url}>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-slate-300 hover:text-white"
                  >
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#cc181e]" />
                    <span>
                      <span className="block font-semibold">{video.title}</span>
                      <span className="text-[11px] text-slate-500">
                        {video.date}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase text-blue-300">
              <Phone className="h-4 w-4" /> ព័ត៌មានទំនាក់ទំនង
            </h3>
            <div className="mt-4 space-y-2 text-xs text-slate-300">
              <p>Tel: {BLOGSPOT_SITE_INFO.phone}</p>
              <p>{BLOGSPOT_SITE_INFO.emails[0]}</p>
              <p>{BLOGSPOT_SITE_INFO.emails[1]}</p>
              <p className="text-slate-400">
                Institute of Technology of Cambodia (ITC)
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase text-blue-300">
              តំណភ្ជាប់ផ្លូវការ
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={USER_PHOTOS_CONFIG.officialFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#46629E] px-4 py-2 text-xs font-bold text-white"
              >
                Facebook <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={BLOGSPOT_SITE_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#cc181e] px-4 py-2 text-xs font-bold text-white"
              >
                Blogspot <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setShowCodeModal(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-bold"
              >
                <Code2 className="h-4 w-4" /> របៀបកែរូបភាព
              </button>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-7xl border-t border-slate-800 px-4 pt-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          © 2011–2026 Youth Heart Team (ក្រុមបេះដូងយុវជន) • Institute of
          Technology of Cambodia
        </p>
      </footer>

      {/* ====================================================================
          BLOGSPOT POST READER & PHOTO ALBUM MODAL
          ==================================================================== */}
      {selectedBlogPost && (
        <div
          role="presentation"
          onClick={() => setSelectedBlogPost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blogspot-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="បិទ"
              onClick={() => setSelectedBlogPost(null)}
              className="sticky float-right top-0 z-10 rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded bg-[#4c66a4] px-2.5 py-1 text-white">
                {selectedBlogPost.missionLabel}
              </span>
              <span className="rounded bg-slate-100 px-2.5 py-1 text-slate-700">
                {selectedBlogPost.dateLabel}
              </span>
              <span className="rounded bg-rose-50 px-2.5 py-1 text-[#cc181e]">
                {selectedBlogPost.images.length} រូបភាព
              </span>
            </div>

            <h2
              id="blogspot-modal-title"
              className="mt-3 text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl"
            >
              {selectedBlogPost.title}
            </h2>

            <div className="mt-4 space-y-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {selectedBlogPost.fullText}
            </div>

            <div className="mt-6">
              <h3 className="mb-3 text-sm font-bold text-slate-900">
                កម្រងរូបភាពពីបេសកកម្ម ({selectedBlogPost.images.length}) —
                ចុចលើរូបដើម្បីពង្រីក
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {selectedBlogPost.images.map((imgUrl, idx) => (
                  <button
                    key={`${selectedBlogPost.id}-img-${idx}`}
                    type="button"
                    onClick={() =>
                      setLightboxPhoto({
                        image: imgUrl,
                        title: `${selectedBlogPost.title} (${idx + 1}/${selectedBlogPost.images.length})`,
                        missionTag: selectedBlogPost.missionLabel,
                        location: selectedBlogPost.dateLabel,
                      })
                    }
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"
                  >
                    <img
                      src={imgUrl}
                      alt={`${selectedBlogPost.title} #${idx + 1}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-4">
              <a
                href={selectedBlogPost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#4c66a4] px-4 py-2.5 text-xs font-bold text-white"
              >
                បើកអត្ថបទដើមលើ Blogspot <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedBlogPost(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700"
              >
                បិទ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          LIGHTBOX MODAL
          ==================================================================== */}
      {lightboxPhoto && (
        <div
          role="presentation"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-slate-900 text-white"
          >
            <button
              type="button"
              aria-label="បិទ"
              onClick={() => setLightboxPhoto(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full bg-black object-contain"
            />
            <div className="p-5">
              <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                {(lightboxPhoto.missionTag || lightboxPhoto.badge) && (
                  <span className="rounded-full bg-[#46629E] px-2.5 py-0.5 font-bold text-white">
                    {lightboxPhoto.missionTag ?? lightboxPhoto.badge}
                  </span>
                )}
                {lightboxPhoto.location && (
                  <span className="text-amber-300">
                    {lightboxPhoto.location}
                  </span>
                )}
              </div>
              <h2 className="font-bold">{lightboxPhoto.title}</h2>
              {(lightboxPhoto.description || lightboxPhoto.subtitle) && (
                <p className="mt-2 text-sm text-slate-300">
                  {lightboxPhoto.description ?? lightboxPhoto.subtitle}
                </p>
              )}
              {lightboxPhoto.codeVariable && (
                <p className="mt-2 font-mono text-xs text-emerald-300">
                  {lightboxPhoto.codeVariable}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          PHOTO GUIDE MODAL
          ==================================================================== */}
      {showCodeModal && (
        <div
          role="presentation"
          onClick={() => setShowCodeModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="photo-guide-title"
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="បិទ"
              onClick={() => setShowCodeModal(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-500"
            >
              <X className="h-5 w-5" />
            </button>
            <FolderOpen className="h-8 w-8 text-amber-600" />
            <h2
              id="photo-guide-title"
              className="font-khmer-title mt-4 text-2xl text-slate-900"
            >
              របៀបដាក់រូបភាពក្នុងគេហទំព័រ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              ដាក់រូបភាពថ្មីក្នុងថត <code>app/photo</code> បន្ទាប់មកកែ import
              និងជ្រើសរូបភាពនៅផ្នែក <code>USER_PHOTOS_CONFIG</code> ក្នុង{" "}
              <code>app/page.tsx</code> ឬកែអត្ថបទ Blogspot ក្នុង{" "}
              <code>app/blogspot-data.ts</code>។
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
