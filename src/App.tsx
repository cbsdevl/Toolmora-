import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wrench,
  Search,
  Star,
  History,
  Sparkles,
  FileText,
  Image,
  Type,
  Code,
  GraduationCap,
  Coins,
  RefreshCw,
  Clock,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Settings,
  Mail,
  Shield,
  FileSpreadsheet,
  AlertCircle,
  Share2,
  Check,
  ChevronDown,
  ChevronUp,
  X,
  Menu,
  Sun,
  Moon,
  Youtube,
  Scissors,
  FileImage,
  LayoutGrid,
  Edit3,
  Cpu,
  Lock,
  Zap,
  CheckCircle2,
  Info,
  AlertTriangle,
  Layers,
  Award,
  Users,
  FileCheck
} from "lucide-react";

import { CategoryItem, ToolItem, BlogPost, SEOSettings } from "./types";
import { CATEGORIES, INITIAL_TOOLS, DEFAULT_BLOGS, DEFAULT_SEO_SETTINGS } from "./data";
import { getToolGuide } from "./toolsContentData";
import { AdUnit, SmartLinkAd } from "./components/AdUnit";

// Admin Dashboard import
import AdminDashboard from "./components/AdminDashboard";

// Tools imports
import QRCodeGenerator from "./components/tools/QRCodeGenerator";
import PasswordGenerator from "./components/tools/PasswordGenerator";
import WordCounter from "./components/tools/WordCounter";
import CharacterCounter from "./components/tools/CharacterCounter";
import TextCaseConverter from "./components/tools/TextCaseConverter";
import RemoveDuplicateLines from "./components/tools/RemoveDuplicateLines";
import JSONFormatter from "./components/tools/JSONFormatter";
import Base64Encoder from "./components/tools/Base64Encoder";
import Base64Decoder from "./components/tools/Base64Decoder";
import URLEncoder from "./components/tools/URLEncoder";
import URLDecoder from "./components/tools/URLDecoder";
import UUIDGenerator from "./components/tools/UUIDGenerator";
import ColorPickerTool from "./components/tools/ColorPickerTool";
import BMICalculator from "./components/tools/BMICalculator";
import AgeCalculator from "./components/tools/AgeCalculator";
import PercentageCalculator from "./components/tools/PercentageCalculator";
import BinaryConverter from "./components/tools/BinaryConverter";
import CurrencyConverter from "./components/tools/CurrencyConverter";
import ImageCompressorTool from "./components/tools/ImageCompressorTool";
import ImageResizerTool from "./components/tools/ImageResizerTool";

// PDF tools imports
import PdfMerger from "./components/tools/PdfMerger";
import PdfSplitter from "./components/tools/PdfSplitter";
import ImageToPdf from "./components/tools/ImageToPdf";
import TextToPdf from "./components/tools/TextToPdf";
import PdfPageOrganizer from "./components/tools/PdfPageOrganizer";
import PdfMetadataEditor from "./components/tools/PdfMetadataEditor";

// YouTube tools imports
import YoutubeSeo from "./components/tools/youtube/YoutubeSeo";
import YoutubeThumbnail from "./components/tools/youtube/YoutubeThumbnail";
import YoutubeAnalytics from "./components/tools/youtube/YoutubeAnalytics";

const SideAdRails: React.FC = () => {
  const [isWideScreen, setIsWideScreen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1668px)");
    const updateVisibility = () => setIsWideScreen(mediaQuery.matches);

    updateVisibility();
    mediaQuery.addEventListener("change", updateVisibility);
    return () => mediaQuery.removeEventListener("change", updateVisibility);
  }, []);

  if (!isWideScreen) return null;

  return (
    <>
      <aside className="desktop-ad-rail desktop-ad-rail-left" aria-label="Left side advertisement">
        <AdUnit format="160x600" className="!my-0" />
      </aside>
      <aside className="desktop-ad-rail desktop-ad-rail-right" aria-label="Right side advertisement">
        <AdUnit format="160x600" className="!my-0" />
      </aside>
    </>
  );
};

export default function App() {
  // Global States (with localStorage persistence)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("toolmora_theme");
    if (saved === "light" || saved === "dark") return saved;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  });

  const [tools, setTools] = useState<ToolItem[]>(() => {
    const saved = localStorage.getItem("toolmora_tools");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ToolItem[];
        // Merge missing default tools from INITIAL_TOOLS into the user's saved list
        const existingIds = new Set(parsed.map((t) => t.id));
        const missingDefaultTools = INITIAL_TOOLS.filter((t) => !existingIds.has(t.id));
        if (missingDefaultTools.length > 0) {
          const merged = [...parsed, ...missingDefaultTools];
          localStorage.setItem("toolmora_tools", JSON.stringify(merged));
          return merged;
        }
        return parsed;
      } catch (e) {
        console.error("Error parsing saved tools", e);
        return INITIAL_TOOLS;
      }
    }
    return INITIAL_TOOLS;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem("toolmora_blogs_v3");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= DEFAULT_BLOGS.length && parsed[0]?.coverImage) {
          return parsed;
        }
      } catch (e) {
        console.error("Error parsing saved blogs", e);
      }
    }
    return DEFAULT_BLOGS;
  });

  const [selectedBlogCategory, setSelectedBlogCategory] = useState<string>("All");

  const [seo, setSeo] = useState<SEOSettings>(() => {
    const saved = localStorage.getItem("toolmora_seo");
    return saved ? JSON.parse(saved) : DEFAULT_SEO_SETTINGS;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("toolmora_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyUsed, setRecentlyUsed] = useState<string[]>(() => {
    const saved = localStorage.getItem("toolmora_recently");
    return saved ? JSON.parse(saved) : [];
  });

  // Navigation states
  const [currentView, setCurrentView] = useState<string>("home");
  const [activeToolId, setActiveToolId] = useState<string>("");
  const [activeBlogSlug, setActiveBlogSlug] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");

  // Search & Accordion UI states
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Admin view access control: hide from public view unless ?admin=true or previously set
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("toolmora_admin") === "true" || new URLSearchParams(window.location.search).has("admin");
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has("admin")) {
        const val = urlParams.get("admin");
        if (val === "false") {
          localStorage.removeItem("toolmora_admin");
          setIsAdminMode(false);
        } else {
          localStorage.setItem("toolmora_admin", "true");
          setIsAdminMode(true);
        }
      }
    }
  }, []);

  // Hash-based client router for SEO routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      
      if (!hash || hash === "#" || hash === "#/") {
        setCurrentView("home");
        setActiveToolId("");
        setActiveBlogSlug("");
        setCategoryFilter("");
      } else if (hash.startsWith("#/tool/")) {
        const toolId = hash.replace("#/tool/", "");
        setCurrentView("tool");
        setActiveToolId(toolId);
        setActiveBlogSlug("");
        setCategoryFilter("");
        
        setRecentlyUsed((prev) => {
          const filtered = prev.filter((id) => id !== toolId);
          return [toolId, ...filtered].slice(0, 4);
        });
        setSearchQuery("");
        setOpenFaqIndex(null);
      } else if (hash.startsWith("#/blog/")) {
        const slug = hash.replace("#/blog/", "");
        setCurrentView("blog-post");
        setActiveBlogSlug(slug);
        setActiveToolId("");
        setCategoryFilter("");
      } else if (hash.startsWith("#/category/")) {
        const catId = hash.replace("#/category/", "");
        setCurrentView("all-tools");
        setCategoryFilter(catId);
        setActiveToolId("");
        setActiveBlogSlug("");
      } else {
        const route = hash.replace("#/", "");
        const validRoutes = [
          "all-tools",
          "categories",
          "blog",
          "about",
          "contact",
          "admin",
          "privacy-policy",
          "terms-of-service",
          "disclaimer"
        ];
        if (validRoutes.includes(route)) {
          setCurrentView(route);
          setActiveToolId("");
          setActiveBlogSlug("");
          if (route !== "all-tools") {
            setCategoryFilter("");
          }
        } else {
          setCurrentView("home");
          setActiveToolId("");
          setActiveBlogSlug("");
          setCategoryFilter("");
        }
      }
    };

    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Sync state to localStorage on modification
  useEffect(() => {
    localStorage.setItem("toolmora_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("toolmora_tools", JSON.stringify(tools));
  }, [tools]);

  useEffect(() => {
    localStorage.setItem("toolmora_blogs", JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem("toolmora_seo", JSON.stringify(seo));
  }, [seo]);

  useEffect(() => {
    localStorage.setItem("toolmora_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("toolmora_recently", JSON.stringify(recentlyUsed));
  }, [recentlyUsed]);

  // Dynamic document header title and meta tags modifier for SEO indexability
  useEffect(() => {
    let title = "ToolMora";
    let description = seo.metaDescription || "Free, secure, offline-first client-side web tools. No tracking, no latency.";

    if (currentView === "home") {
      title = seo.metaTitle;
      description = seo.metaDescription;
    } else if (currentView === "tool" && activeToolId) {
      const tool = tools.find((t) => t.id === activeToolId);
      title = tool ? `${tool.name} – Free Online Tool` : "ToolMora";
      description = tool ? `${tool.description} ${tool.detailedDescription.slice(0, 150)}` : description;
    } else if (currentView === "blog") {
      title = "Blog & Security Updates – ToolMora";
      description = "Stay up to date with the latest privacy guides, utility software engineering articles, and search engine optimization guideposts.";
    } else if (currentView === "blog-post" && activeBlogSlug) {
      const post = blogs.find((b) => b.slug === activeBlogSlug);
      title = post ? `${post.title} – ToolMora Blog` : "Blog – ToolMora";
      description = post ? `${post.excerpt}` : description;
    } else {
      const uppercaseName = currentView.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
      title = `${uppercaseName} – ToolMora`;
    }

    document.title = title;

    // Dynamically update/create SEO meta tags
    let metaDescriptionEl = document.querySelector('meta[name="description"]');
    if (!metaDescriptionEl) {
      metaDescriptionEl = document.createElement("meta");
      metaDescriptionEl.setAttribute("name", "description");
      document.head.appendChild(metaDescriptionEl);
    }
    metaDescriptionEl.setAttribute("content", description);

    // Update Open Graph tags for rich social sharing
    const ogTags = {
      "og:title": title,
      "og:description": description,
      "og:type": currentView === "blog-post" ? "article" : "website",
      "og:url": window.location.href,
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    });
  }, [currentView, activeToolId, activeBlogSlug, seo, tools, blogs]);

  // Utility actions
  const toggleFavorite = (toolId: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setFavorites((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  };

  const registerRecentUse = (toolId: string) => {
    setRecentlyUsed((prev) => {
      const filtered = prev.filter((id) => id !== toolId);
      return [toolId, ...filtered].slice(0, 4); // Keep top 4 recent
    });
  };

  const navigateToTool = (toolId: string) => {
    window.location.hash = `#/tool/${toolId}`;
  };

  const navigateToBlog = (slug: string) => {
    window.location.hash = `#/blog/${slug}`;
  };

  const handleShare = (toolName: string) => {
    const shareUrl = `${window.location.origin}/#/tool/${activeToolId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    });
  };

  // Icon mapping helper
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Sparkles": return <Sparkles className="w-5 h-5 text-blue-500" />;
      case "FileText": return <FileText className="w-5 h-5 text-amber-500" />;
      case "Image": return <Image className="w-5 h-5 text-emerald-500" />;
      case "Type": return <Type className="w-5 h-5 text-blue-500" />;
      case "Search": return <Search className="w-5 h-5 text-emerald-500" />;
      case "Code": return <Code className="w-5 h-5 text-amber-500" />;
      case "GraduationCap": return <GraduationCap className="w-5 h-5 text-blue-500" />;
      case "Coins": return <Coins className="w-5 h-5 text-emerald-500" />;
      case "RefreshCw": return <RefreshCw className="w-5 h-5 text-amber-500" />;
      default: return <Wrench className="w-5 h-5 text-gray-500" />;
    }
  };

  const getToolIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case "Youtube": return <Youtube className={`${className} text-red-500`} />;
      case "Search": return <Search className={`${className} text-emerald-500`} />;
      case "Image": return <Image className={`${className} text-blue-500`} />;
      case "QrCode": return <Code className={`${className} text-blue-500`} />;
      case "Key": return <Code className={`${className} text-indigo-500`} />;
      case "FileText": return <FileText className={`${className} text-amber-500`} />;
      case "Scissors": return <Scissors className={`${className} text-rose-500`} />;
      case "FileImage": return <FileImage className={`${className} text-blue-500`} />;
      case "LayoutGrid": return <LayoutGrid className={`${className} text-purple-500`} />;
      case "Edit3": return <Edit3 className={`${className} text-amber-500`} />;
      case "AlignLeft": return <Type className={`${className} text-orange-500`} />;
      case "ALargeSmall": return <Type className={`${className} text-indigo-500`} />;
      case "Filter": return <Type className={`${className} text-purple-500`} />;
      case "Braces": return <Code className={`${className} text-emerald-500`} />;
      case "Lock": return <Code className={`${className} text-amber-500`} />;
      case "Unlock": return <Code className={`${className} text-emerald-500`} />;
      case "CornerDownRight": return <Code className={`${className} text-indigo-500`} />;
      case "CornerDownLeft": return <Code className={`${className} text-purple-500`} />;
      case "Binary": return <Code className={`${className} text-blue-500`} />;
      case "Palette": return <Image className={`${className} text-pink-500`} />;
      case "Activity": return <GraduationCap className={`${className} text-emerald-500`} />;
      case "Calendar": return <GraduationCap className={`${className} text-orange-500`} />;
      case "Percent": return <Coins className={`${className} text-amber-500`} />;
      case "Cpu": return <Code className={`${className} text-indigo-500`} />;
      case "DollarSign": return <Coins className={`${className} text-emerald-500`} />;
      case "ChevronsDown": return <Image className={`${className} text-blue-500`} />;
      case "Maximize": return <Image className={`${className} text-purple-500`} />;
      default: return <Wrench className={`${className} text-gray-500`} />;
    }
  };

  // Search filtering logic
  const filteredTools = tools.filter((t) => {
    const matchesQuery = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter ? t.category === categoryFilter : true;
    return matchesQuery && matchesCategory;
  });

  // Render Tool Router
  const renderSelectedTool = (id: string) => {
    switch (id) {
      case "qr-code-generator": return <QRCodeGenerator />;
      case "password-generator": return <PasswordGenerator />;
      case "word-counter": return <WordCounter />;
      case "character-counter": return <CharacterCounter />;
      case "text-case-converter": return <TextCaseConverter />;
      case "remove-duplicate-lines": return <RemoveDuplicateLines />;
      case "json-formatter": return <JSONFormatter />;
      case "base64-encoder": return <Base64Encoder />;
      case "base64-decoder": return <Base64Decoder />;
      case "url-encoder": return <URLEncoder />;
      case "url-decoder": return <URLDecoder />;
      case "uuid-generator": return <UUIDGenerator />;
      case "color-picker": return <ColorPickerTool />;
      case "bmi-calculator": return <BMICalculator />;
      case "age-calculator": return <AgeCalculator />;
      case "percentage-calculator": return <PercentageCalculator />;
      case "binary-converter": return <BinaryConverter />;
      case "currency-converter": return <CurrencyConverter />;
      case "image-compressor": return <ImageCompressorTool />;
      case "image-resizer": return <ImageResizerTool />;
      case "pdf-merger": return <PdfMerger />;
      case "pdf-splitter": return <PdfSplitter />;
      case "image-to-pdf": return <ImageToPdf />;
      case "text-to-pdf": return <TextToPdf />;
      case "pdf-page-organizer": return <PdfPageOrganizer />;
      case "pdf-metadata-editor": return <PdfMetadataEditor />;
      case "youtube-seo": return <YoutubeSeo />;
      case "youtube-thumbnail": return <YoutubeThumbnail />;
      case "youtube-analytics": return <YoutubeAnalytics />;
      default: return <div className="text-gray-600 dark:text-gray-400 text-center py-8">Component coming soon!</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-gray-950 flex flex-col font-sans antialiased text-gray-800 dark:text-gray-100 transition-colors duration-150">
      
      {/* 1. GOOGLE ADSENSE PLACEHOLDER (HEADER BANNER) */}
      <div className="w-full bg-gray-100 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800 text-center py-2.5 px-4 text-[10px] text-gray-600 dark:text-gray-400 font-semibold tracking-wider flex flex-col sm:flex-row justify-center items-center gap-1">
       
      </div>

      {/* 2. MAIN HEADER NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm" id="toolmora-nav-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          
          {/* Logo Brand */}
          <a
            href="#/"
            className="flex items-center gap-2.5 group cursor-pointer text-current decoration-none"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white transition duration-150 group-hover:scale-105 shadow-sm shadow-blue-500/20">
              <Wrench className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-extrabold text-lg text-gray-900 dark:text-white tracking-tight block">ToolMora</span>
              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase -mt-1 block">One Place. Every Tool.</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600 dark:text-gray-300">
            <a
              href="#/"
              className={`hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer py-1.5 ${currentView === "home" ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400" : ""}`}
            >
              Home
            </a>
            <a
              href="#/all-tools"
              className={`hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer py-1.5 ${currentView === "all-tools" ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400" : ""}`}
            >
              All Tools
            </a>
            <a
              href="#/categories"
              className={`hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer py-1.5 ${currentView === "categories" ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400" : ""}`}
            >
              Categories
            </a>
            <a
              href="#/blog"
              className={`hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer py-1.5 ${currentView === "blog" ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400" : ""}`}
            >
              Blog
            </a>
            {isAdminMode && (
              <a
                href="#/admin"
                className={`flex items-center gap-1.5 px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition text-xs font-bold cursor-pointer ${currentView === "admin" ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800" : ""}`}
              >
                <Settings className="w-3.5 h-3.5" />
                Admin
              </a>
            )}
            
            {/* Desktop Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition cursor-pointer relative overflow-hidden"
              aria-label="Toggle Theme"
              id="theme-toggle-desktop"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  {theme === "light" ? <Moon className="w-4 h-4 text-gray-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </nav>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-3">
            {/* Mobile Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition cursor-pointer relative overflow-hidden"
              aria-label="Toggle Theme"
              id="theme-toggle-mobile"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  {theme === "light" ? <Moon className="w-4 h-4 text-gray-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile dropdown panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 py-3 px-4 space-y-2.5 text-sm font-bold shadow-inner">
            <a
              href="#/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block w-full text-left py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg ${currentView === "home" ? "text-blue-600 dark:text-blue-400" : "text-gray-700 dark:text-gray-200"}`}
            >
              Home
            </a>
            <a
              href="#/all-tools"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-200"
            >
              All Tools
            </a>
            <a
              href="#/categories"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-200"
            >
              Categories
            </a>
            <a
              href="#/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-200"
            >
              Blog
            </a>
            {isAdminMode && (
              <a
                href="#/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                Admin Dashboard
              </a>
            )}
          </div>
        )}
      </header>

      <SideAdRails />

      {/* 3. MAIN CONTAINER BODY */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8" id="toolmora-main-content">
        
        {/* VIEW A: HOME VIEW */}
        {currentView === "home" && (
          <div className="space-y-12">
            
            {/* HERO SECTION */}
            <section className="text-center py-10 space-y-6" id="home-hero">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-full text-blue-700 dark:text-blue-400 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-bounce" />
                <span>20 Free, Secure Offline Utilities</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-none max-w-3xl mx-auto">
                One Place. <span className="text-blue-600 dark:text-blue-400 bg-clip-text">Every Tool.</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                ToolMora provides high-speed, client-side online tools for students, creators, and developers. No file limits, 100% private.
              </p>

              {/* SEARCH BOX WITH AUTOCOMPLETE */}
              <div className="max-w-xl mx-auto relative group">
                <div className="relative">
                  <input
                    type="text"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 shadow-sm transition group-hover:border-gray-300 dark:group-hover:border-gray-700 text-sm font-sans text-gray-900 dark:text-white"
                    placeholder="Search over 20+ free utility calculators, formatted tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Search className="w-5.5 h-5.5 text-gray-600 dark:text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Autocomplete suggestions dropdown */}
                {searchQuery && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden z-40 max-h-72 overflow-y-auto text-left py-2">
                    {filteredTools.length > 0 ? (
                      filteredTools.map((tool) => (
                        <button
                          key={tool.id}
                          onClick={() => navigateToTool(tool.id)}
                          className="w-full px-4 py-2.5 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 flex items-center gap-3 transition text-sm cursor-pointer"
                        >
                          {getToolIcon(tool.icon, "w-4 h-4 flex-shrink-0")}
                          <div className="truncate">
                            <span className="font-bold text-gray-800 dark:text-gray-100 block">{tool.name}</span>
                            <span className="text-xs text-gray-600 dark:text-gray-400 truncate block">{tool.description}</span>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-center text-xs text-gray-600 dark:text-gray-400 font-medium">
                        No matches found. Try "QR", "Image" or "JSON".
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Popular quick-jump chips */}
              <div className="flex flex-wrap gap-2 justify-center text-xs font-semibold text-gray-600 dark:text-gray-400">
                <span>Popular jump:</span>
                {tools.slice(0, 4).map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => navigateToTool(tool.id)}
                    className="hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 border border-gray-200 dark:border-gray-800 rounded-full px-2.5 py-0.5 cursor-pointer bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 transition"
                  >
                    {tool.name}
                  </button>
                ))}
              </div>
            </section>

            {/* AD BANNER: HEADER RECTANGLE */}
            <AdUnit format="320x50" className="max-w-4xl mx-auto" />

            {/* SECTION: FAVORITES (ONLY SHOWN IF ADDED) */}
            {favorites.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white tracking-tight">Your Starred Favorites</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {tools
                    .filter((t) => favorites.includes(t.id))
                    .map((tool) => (
                      <a
                        key={tool.id}
                        href={`#/tool/${tool.id}`}
                        className="p-4 bg-white dark:bg-gray-900 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm text-left relative group transition duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 block text-current no-underline"
                      >
                        <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-3">
                          {getToolIcon(tool.icon)}
                        </div>
                        <h4 className="font-bold text-sm text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate pr-6">{tool.name}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1 leading-relaxed">{tool.description}</p>
                        <button
                          onClick={(e) => toggleFavorite(tool.id, e)}
                          className="absolute top-4 right-4 p-1 rounded-full text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        >
                          <Star className="w-4 h-4 fill-amber-500" />
                        </button>
                      </a>
                    ))}
                </div>
              </section>
            )}

            {/* SECTION: RECENTLY USED */}
            {recentlyUsed.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-blue-500" />
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white tracking-tight">Recently Visited Tools</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {tools
                    .filter((t) => recentlyUsed.includes(t.id))
                    .slice(0, 4)
                    .map((tool) => (
                      <a
                        key={tool.id}
                        href={`#/tool/${tool.id}`}
                        className="p-4 bg-white dark:bg-gray-900 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm text-left group transition duration-150 cursor-pointer block text-current no-underline"
                      >
                        <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-3">
                          {getToolIcon(tool.icon)}
                        </div>
                        <h4 className="font-bold text-sm text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate">{tool.name}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1 leading-relaxed">{tool.description}</p>
                      </a>
                    ))}
                </div>
              </section>
            )}

            {/* CATEGORIES GRID */}
            <section className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">Explore Categories</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Sift through our tailored compartments to find target utilities instantly.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CATEGORIES.map((cat) => {
                  const count = tools.filter((t) => t.category === cat.id).length;
                  return (
                    <a
                      key={cat.id}
                      href={`#/category/${cat.id}`}
                      className="p-5 bg-white dark:bg-gray-900 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 rounded-2xl shadow-sm text-left flex items-start gap-4 transition duration-150 group cursor-pointer block text-current no-underline"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition">
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-sm text-gray-900 dark:text-white block group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{cat.name}</span>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">{cat.description}</p>
                        <span className="inline-block mt-2 px-2 py-0.5 bg-blue-50/50 dark:bg-blue-950/40 text-[10px] font-bold text-blue-700 dark:text-blue-300 rounded-full">
                          {count} fully active tools
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>

            {/* POPULAR TOOLS */}
            <section className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">Featured Popular Utilities</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">High-end developer formatting, image compressors, and password vaults.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
                {tools
                  .filter((t) => t.isPopular)
                  .map((tool) => (
                    <a
                      key={tool.id}
                      href={`#/tool/${tool.id}`}
                      className="p-5 bg-white dark:bg-gray-900 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 rounded-2xl shadow-sm text-left relative group transition duration-150 flex flex-col justify-between h-48 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 block text-current no-underline"
                    >
                      <div>
                        <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition">
                          {getToolIcon(tool.icon)}
                        </div>
                        <h4 className="font-extrabold text-sm text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate pr-6">
                          {tool.name}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-gray-50 dark:border-gray-800 mt-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition duration-150">
                        <span>Launch Tool</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>

                      <button
                        onClick={(e) => toggleFavorite(tool.id, e)}
                        className="absolute top-4 right-4 p-1.5 rounded-full text-gray-300 dark:text-gray-600 hover:text-amber-500 dark:hover:text-amber-400 transition focus:outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        <Star className={`w-4 h-4 ${favorites.includes(tool.id) ? "text-amber-500 fill-amber-500" : ""}`} />
                      </button>
                    </a>
                  ))}
              </div>
            </section>

            {/* AD BANNER: BETWEEN CONTENT MIDDLE */}
            <AdUnit format="native" className="max-w-4xl mx-auto" />

            {/* SECTION: VISUAL MEDIA & PRIVACY ARCHITECTURE INFOGRAPHIC */}
            <section className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="px-3 py-1 bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-green-500" />
                  100% Client-Side Privacy Guarantee
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                  How ToolMora Protects Your Files & Sensitive Data
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Unlike traditional cloud converters that upload your PDFs, images, and credentials to remote servers, ToolMora executes 100% in your device's memory.
                </p>
              </div>

              {/* COMPARISON INFOGRAPHIC CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {/* ToolMora Architecture */}
                <div className="p-5 rounded-2xl bg-gradient-to-b from-blue-50/60 to-white dark:from-blue-950/20 dark:to-gray-900 border border-blue-100 dark:border-blue-900/60 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-blue-900 dark:text-blue-200">ToolMora Local Sandbox</h4>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">Zero-Network Transfer Architecture</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Zero Data Uploads:</strong> Files remain in local RAM; zero bytes sent over the internet.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Instant Execution:</strong> Operates at native CPU/GPU clock speed with zero network lag.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Ephemeral In-Memory:</strong> Data is automatically destroyed when the browser tab closes.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span><strong>Works 100% Offline:</strong> Disconnect your internet connection and tools keep working.</span>
                    </li>
                  </ul>
                </div>

                {/* Legacy Cloud Converters */}
                <div className="p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-850/40 border border-gray-200 dark:border-gray-800 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gray-400 dark:bg-gray-700 text-white flex items-center justify-center font-bold text-sm">
                      <AlertTriangle className="w-4 h-4 text-amber-300" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-800 dark:text-gray-200">Traditional Cloud Converters</h4>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold">Remote Server Processing</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                      <span>Requires uploading private documents, images, or tax forms across the internet.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                      <span>Server disk caches may retain files for days or weeks in temporary folders.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                      <span>Queue delays during peak hours slow down multi-megabyte conversions.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                      <span>Exposes confidential corporate contracts and scans to cloud data leaks.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 3-STEP VISUAL WORKFLOW INFOGRAPHIC */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50/60 dark:bg-gray-850/60 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-black text-sm flex items-center justify-center">1</div>
                    <div>
                      <span className="text-xs font-bold text-gray-900 dark:text-white block">Drop File or Input Data</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">Loaded directly into browser memory</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50/60 dark:bg-gray-850/60 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 font-black text-sm flex items-center justify-center">2</div>
                    <div>
                      <span className="text-xs font-bold text-gray-900 dark:text-white block">Local Hardware Processing</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">HTML5 Canvas, CSPRNG, WebAssembly</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50/60 dark:bg-gray-850/60 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-300 font-black text-sm flex items-center justify-center">3</div>
                    <div>
                      <span className="text-xs font-bold text-gray-900 dark:text-white block">Instant Output Stream</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">Exported locally to your device</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION: FEATURED MEDIA KNOWLEDGE GUIDES */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" />
                    <h3 className="text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">
                      Featured Guides & Tech Resources
                    </h3>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                    Authoritative publications on data security, image compression, document integrity, and web performance.
                  </p>
                </div>
                <a
                  href="#/blog"
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 self-start sm:self-auto no-underline"
                >
                  View All Guides
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {blogs.slice(0, 3).map((post) => (
                  <a
                    key={post.id}
                    href={`#/blog/${post.slug}`}
                    className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between block no-underline text-current"
                  >
                    <div>
                      {/* Featured Media Cover */}
                      <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          loading="lazy"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-gray-900/80 backdrop-blur-sm text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                          {post.category}
                        </span>
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/70 backdrop-blur-sm text-white text-[10px] font-medium rounded">
                          {post.readTime}
                        </span>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <h4 className="font-extrabold text-sm text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-2 leading-snug">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 border-t border-gray-50 dark:border-gray-800/80 bg-gray-50/30 dark:bg-gray-900/40 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        {post.authorAvatar && (
                          <img
                            src={post.authorAvatar}
                            alt={post.author}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                        )}
                        <span className="font-semibold text-gray-700 dark:text-gray-300 text-[11px] truncate max-w-[130px]">
                          {post.author}
                        </span>
                      </div>
                      <span className="font-bold text-blue-600 dark:text-blue-400 text-xs flex items-center gap-1 group-hover:translate-x-0.5 transition">
                        Read Guide
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* SECTION: WHY PROFESSIONALS CHOOSE TOOLMORA */}
            <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="max-w-2xl">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 block mb-1">High-Performance Web Utilities</span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">Built for Developers, Creators & Businesses</h3>
                <p className="text-xs sm:text-sm text-blue-100 mt-1 leading-relaxed">
                  ToolMora delivers high-utility, browser-native digital tools designed for speed, precision, and privacy.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-1">
                  <div className="text-2xl font-black text-blue-300">20+</div>
                  <div className="text-xs font-bold">Active Utilities</div>
                  <div className="text-[10px] text-blue-200">PDF, Dev, Media & Math</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-1">
                  <div className="text-2xl font-black text-green-300">0 ms</div>
                  <div className="text-xs font-bold">Data Retention</div>
                  <div className="text-[10px] text-blue-200">100% In-Memory RAM</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-1">
                  <div className="text-2xl font-black text-amber-300">100%</div>
                  <div className="text-xs font-bold">Free Access</div>
                  <div className="text-[10px] text-blue-200">Zero Paywalls or Limits</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-1">
                  <div className="text-2xl font-black text-purple-300">ISO</div>
                  <div className="text-xs font-bold">Standard Spec</div>
                  <div className="text-[10px] text-blue-200">PDF & Web Compliant</div>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW B: ALL TOOLS VIEW */}
        {currentView === "all-tools" && (
          <div className="space-y-6">
            
            {/* Header filters */}
            <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">All Online Tools ({filteredTools.length})</h2>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Search, filter, star and launch any of our 20+ active utility services.</p>
                </div>

                <div className="relative max-w-xs w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-850 outline-none focus:ring-1 focus:ring-blue-500 text-gray-900 dark:text-white"
                    placeholder="Search tools list..."
                  />
                  <Search className="w-4 h-4 text-gray-600 dark:text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Category pills */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-50 dark:border-gray-800">
                <a
                  href="#/all-tools"
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                    categoryFilter === ""
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  All Categories
                </a>
                {CATEGORIES.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#/category/${cat.id}`}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      categoryFilter === cat.id
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    {cat.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Grid display */}
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredTools.map((tool) => (
                  <a
                    key={tool.id}
                    href={`#/tool/${tool.id}`}
                    className="p-5 bg-white dark:bg-gray-900 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 rounded-2xl shadow-sm text-left relative group transition duration-150 flex flex-col justify-between h-48 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 block text-current no-underline"
                  >
                    <div>
                      <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-3">
                        {getToolIcon(tool.icon)}
                      </div>
                      <h4 className="font-extrabold text-sm text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate pr-6">
                        {tool.name}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                        {tool.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-gray-50 dark:border-gray-800 mt-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition duration-150">
                      <span>Launch Tool</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>

                    <button
                      onClick={(e) => toggleFavorite(tool.id, e)}
                      className="absolute top-4 right-4 p-1.5 rounded-full text-gray-300 dark:text-gray-600 hover:text-amber-500 dark:hover:text-amber-400 transition focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <Star className={`w-4 h-4 ${favorites.includes(tool.id) ? "text-amber-500 fill-amber-500" : ""}`} />
                    </button>
                  </a>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl py-12 text-center text-gray-600 dark:text-gray-400 text-sm">
                No tools match your query criteria.
              </div>
            )}
          </div>
        )}

        {/* VIEW C: CATEGORIES VIEW */}
        {currentView === "categories" && (
          <div className="space-y-8">
            <div className="text-center max-w-lg mx-auto space-y-2">
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Browse Utility Compartments</h2>
              <p className="text-xs text-gray-600 dark:text-gray-400">Discover tools categorized by professional application and student study requirements.</p>
            </div>

            <div className="space-y-10">
              {CATEGORIES.map((cat) => {
                const list = tools.filter((t) => t.category === cat.id);
                if (list.length === 0) return null;

                return (
                  <div key={cat.id} className="space-y-3.5">
                    <div className="flex items-center gap-2.5 border-b border-gray-100 dark:border-gray-800 pb-2">
                      <div className="p-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg">{getCategoryIcon(cat.icon)}</div>
                      <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-sm">{cat.name}</h3>
                      <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400">({list.length} tools)</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {list.map((tool) => (
                        <a
                          key={tool.id}
                          href={`#/tool/${tool.id}`}
                          className="p-4 bg-white dark:bg-gray-900 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm text-left group transition cursor-pointer block text-current no-underline"
                        >
                          <span className="font-bold text-xs text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 block transition truncate">{tool.name}</span>
                          <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">{tool.description}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW D: INDIVIDUAL TOOL LAYOUT (SEO & FAQ ENHANCED) */}
        {currentView === "tool" && activeToolId && (
          (() => {
            const tool = tools.find((t) => t.id === activeToolId);
            if (!tool) return <div className="text-center py-12 text-gray-600 dark:text-gray-400">Tool not found.</div>;

            // Related tools logic (same category excluding self)
            const related = tools.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, 3);

            const guide = getToolGuide(tool.id, tool.name, tool.category);

            return (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* Center / Left Panel: Tool & SEO Details */}
                <div className="lg:col-span-3 space-y-8">
                  
                  {/* BREADCRUMBS */}
                  <nav className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 font-semibold mb-2">
                    <a href="#/" className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Home</a>
                    <ChevronRight className="w-3 h-3" />
                    <a
                      href={`#/category/${tool.category}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer truncate max-w-[120px] sm:max-w-none"
                    >
                      {CATEGORIES.find((c) => c.id === tool.category)?.name || "Tools"}
                    </a>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-gray-600 dark:text-gray-300 truncate max-w-[150px] sm:max-w-none">{tool.name}</span>
                  </nav>

                  {/* HEADER SUMMARY PANEL */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0">
                        {getToolIcon(tool.icon, "w-6 h-6")}
                      </div>
                      <div>
                        <h2 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">{tool.name}</h2>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{tool.description}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleFavorite(tool.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-xl text-xs font-bold transition cursor-pointer ${
                          favorites.includes(tool.id)
                            ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-400"
                            : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        <Star className={`w-4 h-4 ${favorites.includes(tool.id) ? "fill-amber-500 text-amber-500" : ""}`} />
                        <span>{favorites.includes(tool.id) ? "Favorite" : "Star"}</span>
                      </button>

                      <button
                        onClick={() => handleShare(tool.name)}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850 text-gray-600 dark:text-gray-300 rounded-xl text-xs font-bold transition cursor-pointer relative"
                      >
                        {shareCopied ? (
                          <>
                            <Check className="w-4 h-4 text-green-500" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-4 h-4" />
                            <span>Share</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* ACTIVE COMPONENT STAGE */}
                  <div className="animate-fade-in" id="active-tool-workspace">
                    {renderSelectedTool(tool.id)}
                  </div>

                  {/* 3-STEP VISUAL WORKFLOW INFOGRAPHIC */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                        How {tool.name} Works (3 Step Guide)
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {guide.steps.map((step, sIdx) => (
                        <div key={sIdx} className="p-4 rounded-xl bg-gray-50/70 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800 space-y-1.5">
                          <span className="text-xs font-black text-blue-600 dark:text-blue-400 block">{step.title}</span>
                          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* VISUAL MEDIA ILLUSTRATION & TECHNICAL SPECIFICATIONS */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-blue-500" />
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                        Technical Architecture & Media Overview
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                      {/* Media Illustration Card */}
                      <div className="relative rounded-xl overflow-hidden aspect-video w-full bg-gray-100 dark:bg-gray-800 shadow-inner">
                        <img
                          src={guide.illustration}
                          alt={`${tool.name} Architecture`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 bg-green-500 text-white font-bold text-[10px] rounded-full uppercase tracking-wider flex items-center gap-1">
                              <Shield className="w-3 h-3" />
                              Client Sandbox
                            </span>
                            <span className="text-white text-xs font-semibold drop-shadow">
                              100% In-Browser RAM
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Technical Specs Table */}
                      <div className="space-y-2.5">
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300 block">Performance Parameters</span>
                        <div className="space-y-2">
                          {guide.specs.map((spec, spIdx) => (
                            <div key={spIdx} className="flex justify-between items-center text-xs p-2.5 rounded-lg bg-gray-50/60 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800">
                              <span className="font-semibold text-gray-500 dark:text-gray-400">{spec.label}</span>
                              <span className="font-bold text-gray-800 dark:text-gray-200">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KEY BENEFITS GRID */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-500" />
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                        Key Engineering Advantages
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {guide.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="p-3.5 rounded-xl bg-gray-50/50 dark:bg-gray-850/50 border border-gray-100 dark:border-gray-800 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-bold text-gray-900 dark:text-white block">{b.title}</span>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* REAL-WORLD PRACTICAL SCENARIOS */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-purple-500" />
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                        Common Use Cases & Applications
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {guide.useCases.map((uc, uIdx) => (
                        <div key={uIdx} className="p-4 rounded-xl bg-gray-50/60 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800 space-y-1.5">
                          <span className="text-xs font-bold text-gray-900 dark:text-white block">{uc.scenario}</span>
                          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{uc.benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* DEEP EDITORIAL GUIDE */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-5">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-500" />
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                        Comprehensive Guide to {tool.name}
                      </h3>
                    </div>
                    <div className="space-y-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {guide.deepGuide.map((dg, dgIdx) => (
                        <div key={dgIdx} className="space-y-2">
                          <h4 className="font-extrabold text-gray-800 dark:text-gray-200 text-sm">{dg.heading}</h4>
                          {dg.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* FAQ ACCORDION SECTION */}
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
                    <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-100 uppercase tracking-wider">Frequently Asked Questions (FAQ)</h3>
                    <div className="space-y-3">
                      {tool.faqs.map((faq, index) => (
                        <div key={index} className="border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden">
                          <button
                            onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                            className="w-full text-left p-4 bg-gray-50/50 dark:bg-gray-850/50 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition flex justify-between items-center text-xs font-bold text-gray-700 dark:text-gray-300 cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            {openFaqIndex === index ? <ChevronUp className="w-4 h-4 text-gray-600 dark:text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400" />}
                          </button>
                          {openFaqIndex === index && (
                            <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-50 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-400 leading-relaxed animate-slide-down">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Panel: AdSense & Related Tools */}
                <div className="lg:col-span-1 space-y-6">
                  
                  {/* SIDEBAR AD BLOCK */}
                  <SmartLinkAd />

                  {/* RELATED TOOLS */}
                  {related.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-4">
                      <span className="text-xs font-extrabold text-gray-800 dark:text-gray-100 uppercase tracking-wider block">Related Tools</span>
                      <div className="space-y-3">
                        {related.map((rt) => (
                          <a
                            key={rt.id}
                            href={`#/tool/${rt.id}`}
                            className="w-full text-left p-3 hover:bg-slate-50/50 dark:hover:bg-gray-800/50 rounded-xl border border-gray-50 dark:border-gray-800/50 transition flex items-center gap-3 cursor-pointer group block text-current no-underline"
                          >
                            <div className="w-8 h-8 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              {getToolIcon(rt.icon, "w-4 h-4")}
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="font-bold text-xs text-gray-800 dark:text-gray-100 block truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{rt.name}</span>
                              <span className="text-[10px] text-gray-600 dark:text-gray-400 truncate block">{rt.description}</span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>
            );
          })()
        )}

        {/* VIEW E: BLOG LIST VIEW */}
        {currentView === "blog" && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                Editorial Knowledge Base
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Engineering Guides, Tutorials & Deep Dives
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                In-depth articles covering in-browser encryption, PDF byte structures, lossy image compression, and high-performance client utilities.
              </p>
            </div>

            {/* CATEGORY FILTER PILLS */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {["All", "Developer Tools", "PDF Tools", "Image Tools", "SEO Tools", "Student Tools", "Finance Calculators"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedBlogCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    selectedBlogCategory === cat
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* BLOG POSTS LIST */}
            {(() => {
              const filteredBlogs = selectedBlogCategory === "All"
                ? blogs
                : blogs.filter((b) => b.category.toLowerCase() === selectedBlogCategory.toLowerCase());

              if (filteredBlogs.length === 0) {
                return (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400 text-sm">
                    No articles found in this category.
                  </div>
                );
              }

              const featuredPost = filteredBlogs[0];
              const regularPosts = filteredBlogs.slice(1);

              return (
                <div className="space-y-8">
                  {/* FEATURED HERO ARTICLE (IF ON ALL OR HAS POSTS) */}
                  {featuredPost && (
                    <a
                      href={`#/blog/${featuredPost.slug}`}
                      className="group bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition grid grid-cols-1 lg:grid-cols-12 block no-underline text-current"
                    >
                      <div className="lg:col-span-7 relative aspect-video lg:aspect-auto w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <img
                          src={featuredPost.coverImage}
                          alt={featuredPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <span className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                          Featured Guide
                        </span>
                      </div>
                      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                            <span className="font-bold text-blue-600 dark:text-blue-400 uppercase text-[10px] tracking-wider">
                              {featuredPost.category}
                            </span>
                            <span>•</span>
                            <span>{featuredPost.readTime}</span>
                            <span>•</span>
                            <span>{featuredPost.date}</span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition leading-tight">
                            {featuredPost.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                            {featuredPost.excerpt}
                          </p>

                          {/* Key Takeaways preview */}
                          {featuredPost.keyTakeaways && featuredPost.keyTakeaways.length > 0 && (
                            <div className="pt-2 space-y-1.5 border-t border-gray-100 dark:border-gray-800">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block">
                                Key Highlights:
                              </span>
                              {featuredPost.keyTakeaways.slice(0, 2).map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                  <span className="truncate">{item}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            {featuredPost.authorAvatar && (
                              <img
                                src={featuredPost.authorAvatar}
                                alt={featuredPost.author}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                            )}
                            <div>
                              <span className="text-xs font-bold text-gray-900 dark:text-white block">
                                {featuredPost.author}
                              </span>
                              <span className="text-[10px] text-gray-500 dark:text-gray-400">
                                {featuredPost.authorRole || "Contributing Specialist"}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 group-hover:translate-x-1 transition">
                            Read Full Article
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </a>
                  )}

                  {/* REGULAR ARTICLES GRID */}
                  {regularPosts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {regularPosts.map((post) => (
                        <a
                          key={post.id}
                          href={`#/blog/${post.slug}`}
                          className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition flex flex-col justify-between block no-underline text-current"
                        >
                          <div>
                            <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                              <img
                                src={post.coverImage}
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                loading="lazy"
                              />
                              <span className="absolute top-3 left-3 px-2.5 py-1 bg-gray-900/80 backdrop-blur-sm text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                                {post.category}
                              </span>
                              <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/70 backdrop-blur-sm text-white text-[10px] font-medium rounded">
                                {post.readTime}
                              </span>
                            </div>

                            <div className="p-5 space-y-2.5">
                              <h4 className="font-extrabold text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition leading-snug line-clamp-2">
                                {post.title}
                              </h4>
                              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                                {post.excerpt}
                              </p>
                            </div>
                          </div>

                          <div className="p-4 border-t border-gray-50 dark:border-gray-800/80 bg-gray-50/30 dark:bg-gray-900/40 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              {post.authorAvatar && (
                                <img
                                  src={post.authorAvatar}
                                  alt={post.author}
                                  className="w-6 h-6 rounded-full object-cover"
                                />
                              )}
                              <span className="font-semibold text-gray-700 dark:text-gray-300 text-xs truncate max-w-[140px]">
                                {post.author}
                              </span>
                            </div>
                            <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 group-hover:translate-x-0.5 transition">
                              Read
                              <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* VIEW F: BLOG POST DETAIL VIEW */}
        {currentView === "blog-post" && activeBlogSlug && (
          (() => {
            const post = blogs.find((b) => b.slug === activeBlogSlug);
            if (!post) {
              return (
                <div className="text-center py-16 space-y-4">
                  <h2 className="text-2xl font-black text-gray-900 dark:text-white">Article Not Found</h2>
                  <p className="text-xs text-gray-500">The requested article could not be located in our publication index.</p>
                  <a href="#/blog" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold inline-block">
                    Return to Blog
                  </a>
                </div>
              );
            }

            return (
              <article className="max-w-4xl mx-auto space-y-8">
                
                {/* BREADCRUMB NAVIGATION */}
                <nav className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-semibold">
                  <a href="#/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</a>
                  <ChevronRight className="w-3 h-3" />
                  <a href="#/blog" className="hover:text-blue-600 dark:hover:text-blue-400">Guides</a>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-gray-800 dark:text-gray-200 truncate max-w-xs">{post.title}</span>
                </nav>

                {/* ARTICLE HEADER CONTAINER */}
                <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
                  
                  {/* Category & Read Time */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      {post.readTime} Read
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      Published {post.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                    {post.title}
                  </h1>

                  {/* Author Meta Bar */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                      {post.authorAvatar && (
                        <img
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                        />
                      )}
                      <div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white block">
                          {post.author}
                        </span>
                        <span className="text-[11px] text-gray-500 dark:text-gray-400">
                          {post.authorRole || "Technical Contributor"}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleShare(post.title)}
                      className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Guide</span>
                    </button>
                  </div>

                  {/* Featured Cover Image */}
                  <div className="rounded-2xl overflow-hidden aspect-video w-full bg-gray-100 dark:bg-gray-800 shadow-sm">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Key Takeaways Box */}
                  {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                    <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/60 space-y-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        <h3 className="font-extrabold text-sm text-blue-900 dark:text-blue-200">
                          Key Takeaways & Summary
                        </h3>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                        {post.keyTakeaways.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="text-blue-500 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Introductory Body Text */}
                  <div className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-sans space-y-4">
                    <p className="font-medium text-gray-800 dark:text-gray-200">
                      {post.excerpt}
                    </p>
                    {(!post.sections || post.sections.length === 0) && (
                      <p className="whitespace-pre-wrap">{post.content}</p>
                    )}
                  </div>

                  {/* RICH SECTIONS ACCORDING TO SCHEMA */}
                  {post.sections && post.sections.length > 0 && (
                    <div className="space-y-8 pt-4 border-t border-gray-100 dark:border-gray-800">
                      {post.sections.map((section, sIdx) => (
                        <section key={sIdx} className="space-y-4">
                          <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                            {section.heading}
                          </h2>

                          <div className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line space-y-3">
                            <p>{section.content}</p>
                          </div>

                          {/* Section Media Illustration */}
                          {section.image && (
                            <div className="rounded-xl overflow-hidden my-4 border border-gray-100 dark:border-gray-800">
                              <img
                                src={section.image}
                                alt={section.heading}
                                className="w-full aspect-video object-cover"
                                loading="lazy"
                              />
                            </div>
                          )}

                          {/* Section Callout Box */}
                          {section.callout && (
                            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                              <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                              <div className="leading-relaxed">
                                <span className="font-bold block mb-0.5">Editorial Note</span>
                                {section.callout}
                              </div>
                            </div>
                          )}

                          {/* Subsections */}
                          {section.subsections && section.subsections.length > 0 && (
                            <div className="space-y-4 pl-4 border-l-2 border-blue-500/40 mt-4">
                              {section.subsections.map((sub, subIdx) => (
                                <div key={subIdx} className="space-y-1.5">
                                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                                    {sub.subheading}
                                  </h3>
                                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {sub.content}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </section>
                      ))}
                    </div>
                  )}

                  {/* TAGS LIST */}
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 self-center mr-1">Tags:</span>
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-semibold text-gray-600 dark:text-gray-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* AUTHOR SIGNATURE CARD */}
                  <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-850/70 border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {post.authorAvatar && (
                      <img
                        src={post.authorAvatar}
                        alt={post.author}
                        className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 flex-shrink-0"
                      />
                    )}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{post.author}</h4>
                        <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold rounded">
                          Verified Specialist
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                        {post.authorBio || `${post.author} is a dedicated software engineer and cybersecurity specialist contributing to ToolMora's open client-side utilities.`}
                      </p>
                    </div>
                  </div>

                  {/* RELATED TOOLS TO TRY */}
                  {post.relatedTools && post.relatedTools.length > 0 && (
                    <div className="pt-4 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Tools Discussed in this Guide
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {post.relatedTools.map((toolId) => {
                          const toolObj = tools.find((t) => t.id === toolId);
                          return (
                            <a
                              key={toolId}
                              href={`#/tool/${toolId}`}
                              className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center gap-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition no-underline"
                            >
                              <Wrench className="w-3.5 h-3.5" />
                              <span>{toolObj?.name || toolId}</span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}

                </div>

                {/* AD UNIT */}
                <AdUnit format="468x60" />

                {/* READ MORE / NEXT ARTICLES */}
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-gray-900 dark:text-white">Explore More Guides</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {blogs
                      .filter((b) => b.id !== post.id)
                      .slice(0, 2)
                      .map((other) => (
                        <a
                          key={other.id}
                          href={`#/blog/${other.slug}`}
                          className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow transition flex gap-4 items-center block no-underline text-current"
                        >
                          <img
                            src={other.coverImage}
                            alt={other.title}
                            className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                              {other.category}
                            </span>
                            <h4 className="font-extrabold text-xs text-gray-900 dark:text-white line-clamp-2">
                              {other.title}
                            </h4>
                            <span className="text-[10px] text-gray-500">{other.readTime}</span>
                          </div>
                        </a>
                      ))}
                  </div>
                </div>

              </article>
            );
          })()
        )}

        {/* VIEW G: ADMIN DASHBOARD */}
        {currentView === "admin" && (
          isAdminMode ? (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center justify-center gap-2">
                  <Settings className="w-6 h-6 text-blue-500 animate-spin-slow" />
                  ToolMora Sandbox Console
                </h2>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Simulate real-time full-stack parameters including metadata setups and live post blogs.</p>
              </div>

              <AdminDashboard
                tools={tools}
                setTools={setTools}
                blogs={blogs}
                setBlogs={setBlogs}
                seo={seo}
                setSeo={setSeo}
                categories={CATEGORIES}
              />
            </div>
          ) : (
            <div className="text-center py-20 space-y-4">
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Page Not Found</h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">The requested resource could not be found or you do not have permission to access this section.</p>
              <button
                onClick={() => setCurrentView("home")}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer transition inline-block shadow-sm"
              >
                Back to Home
              </button>
            </div>
          )
        )}

        {/* VIEW H: ABOUT PAGE */}
        {currentView === "about" && (
          <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
            <div className="space-y-3 border-b border-gray-100 dark:border-gray-800 pb-6">
              <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-500" />
                Our Mission & Engineering Standards
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                About ToolMora: One Place. Every Tool.
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Empowering developers, students, researchers, and digital creators worldwide with 100% free, fast, browser-native utility services.
              </p>
            </div>

            <div className="space-y-6 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Why We Built ToolMora</h2>
                <p>
                  For years, performing basic digital tasks—like compressing a photo, combining PDF files, formatting JSON data, or generating strong passwords—required relying on ad-cluttered websites that upload private files to unknown cloud servers. This traditional approach creates severe data leakage hazards, long upload wait times, and persistent privacy risks.
                </p>
                <p>
                  ToolMora was founded to change this paradigm completely. By leveraging modern HTML5 standards, WebAssembly, and native browser APIs (such as the Web Crypto API and HTML5 Canvas), our tools execute 100% within your local browser memory. No files are uploaded to our servers, and zero bytes of your content are ever logged.
                </p>
              </div>

              {/* CORE PILLARS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-3">
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-850/60 border border-gray-200 dark:border-gray-800 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                    <Lock className="w-4 h-4" />
                  </div>
                  <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Guaranteed Privacy</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Zero file uploads, zero telemetry on user inputs, and instant memory wipe when your browser tab closes.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-850/60 border border-gray-200 dark:border-gray-800 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-green-600 text-white flex items-center justify-center font-bold">
                    <Zap className="w-4 h-4" />
                  </div>
                  <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Native Hardware Speed</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Operates directly at your CPU/GPU hardware speed with zero server queue delays or bandwidth throttles.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-850/60 border border-gray-200 dark:border-gray-800 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Strict Standards</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Every utility strictly implements ISO standards (PDF, QR codes, JSON) and official WHO health classification benchmarks.
                  </p>
                </div>
              </div>

              {/* EDITORIAL BOARD & AUTHORS */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Editorial Board & Security Reviewers</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Our tutorials, guides, and tool specifications are authored and audited by experienced software architects and cybersecurity professionals.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
                      alt="Elena Vance"
                      className="w-12 h-12 rounded-full object-cover border border-blue-500"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Elena Vance</h4>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold block">Senior Security Architect</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">Specializes in CSPRNG, Web Crypto, and zero-leak systems.</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
                      alt="David Kross"
                      className="w-12 h-12 rounded-full object-cover border border-blue-500"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">David Kross</h4>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold block">Lead Systems Engineer</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">Focuses on ISO 32000-1 PDF architectures and byte compilers.</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                      alt="Dr. Sarah Chen"
                      className="w-12 h-12 rounded-full object-cover border border-blue-500"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Dr. Sarah Chen</h4>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold block">Imaging Science Researcher</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">Expert in perceptual quantization, YCbCr, and WebP compression.</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-gray-50/70 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
                      alt="Sophia Martinez"
                      className="w-12 h-12 rounded-full object-cover border border-blue-500"
                    />
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Sophia Martinez</h4>
                      <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold block">Staff Frontend Engineer</span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">Maintains high-performance JSON formatters and parsing engines.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW I: CONTACT PAGE */}
        {currentView === "contact" && (
          <div className="max-w-xl mx-auto bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
            <div>
              <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">Contact ToolMora Support</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Submit bug reports, request new utility calculators, or discuss monetization deals.</p>
            </div>

            {contactSuccess ? (
              <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-100 dark:border-green-900 text-green-700 dark:text-green-300 rounded-xl flex items-center gap-3 text-xs font-bold animate-fade-in">
                <Check className="w-5 h-5 text-green-500" />
                <span>Message received! Our web admins will review and get back to you shortly.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setContactSuccess(true); }}
                className="space-y-4 text-xs font-semibold text-gray-600 dark:text-gray-300"
              >
                <div>
                  <label className="block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 dark:border-gray-800 outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-850 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 dark:border-gray-800 outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-850 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 font-bold">Message Content</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-800 outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-850 text-gray-900 dark:text-white font-sans text-xs"
                    placeholder="Describe how we can assist you..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition shadow-sm cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        )}

        {/* VIEW J: PRIVACY POLICY */}
        {currentView === "privacy-policy" && (
          <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6 text-sm text-gray-600 dark:text-gray-300">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight border-b border-gray-100 dark:border-gray-800 pb-3">
              Privacy Policy & Cookie Disclosures
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold -mt-2">Last Updated: July 8, 2026</p>
            
            <div className="space-y-4 leading-relaxed">
              <p>
                At ToolMora (accessible from <a href="https://toolmora.vercel.app" className="text-blue-600 dark:text-blue-400 underline">https://toolmora.vercel.app</a>), protecting visitor privacy is our foremost priority. This Privacy Policy documents the types of information collected and recorded by ToolMora and explains our strict client-side data governance.
              </p>

              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">1. 100% Client-Side In-Memory Execution</h3>
              <p>
                We do NOT retain, inspect, or transmit files, documents, images, code snippets, or text inputs that you load or drag into our utilities. All processing, byte-level splicing, canvas manipulations, hashing, and formatting are completed entirely locally within your browser's V8 engine and volatile RAM memory context. Once your browser tab closes, all temporary variables are immediately purged by your device operating system.
              </p>

              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">2. Cookies and Web Beacons</h3>
              <p>
                Like many websites, ToolMora uses "cookies" to store basic user preferences, such as your theme mode selection (Dark / Light) and starred tools list. These preferences are stored exclusively in your browser's local storage context.
              </p>

              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">3. Google DoubleClick DART Cookie & Third-Party Advertising</h3>
              <p>
                Google is one of our third-party vendors. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to toolmora.vercel.app and other sites on the internet.
              </p>
              <p>
                Visitors may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy at the following URL: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">https://policies.google.com/technologies/ads</a>.
              </p>
              <p>
                You may also visit <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">www.aboutads.info</a> to opt out of third-party vendor cookies for personalized advertising.
              </p>

              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">4. CCPA Privacy Rights (Do Not Sell My Personal Information)</h3>
              <p>
                Under the California Consumer Privacy Act (CCPA), California consumers have the right to request disclosure of personal data categories collected, request deletion of personal data, and demand that a business that sells consumer personal data not sell that data. ToolMora does NOT sell any user personal data.
              </p>

              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">5. GDPR Data Protection Rights</h3>
              <p>
                We ensure that every user is fully aware of their data protection rights under the General Data Protection Regulation (GDPR), including the right to access, rectification, erasure, restrict processing, and data portability.
              </p>
            </div>
          </div>
        )}

        {/* VIEW K: TERMS OF SERVICE */}
        {currentView === "terms-of-service" && (
          <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6 text-sm text-gray-600 dark:text-gray-300">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight border-b border-gray-100 dark:border-gray-800 pb-3">Terms of Service</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold -mt-2">Last Updated: July 8, 2026</p>
            <div className="space-y-4 leading-relaxed">
              <p>By accessing and utilizing ToolMora services, you agree to comply with standard internet safety terms and compliance structures described below.</p>
              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">1. License of Use</h3>
              <p>Permission is granted to utilize any of our 20+ active online utility tools for personal, academic, or commercial professional objectives. You are strictly prohibited from automating requests to disrupt platform availability.</p>
              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">2. Service Modifications</h3>
              <p>We reserve the right to modify, adjust, or retire tools, calculators, or layouts at any time without issuing prior warning.</p>
            </div>
          </div>
        )}

        {/* VIEW L: DISCLAIMER */}
        {currentView === "disclaimer" && (
          <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6 text-sm text-gray-600 dark:text-gray-300">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight border-b border-gray-100 dark:border-gray-800 pb-3">Disclaimer</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-bold -mt-2">Last Updated: July 8, 2026</p>
            <div className="space-y-4 leading-relaxed">
              <p>The materials, calculations, metrics, and conversion utilities listed on ToolMora are delivered on an "as is" and "as available" basis, without expressing warranties or guarantees of any kind.</p>
              <h3 className="font-extrabold text-gray-800 dark:text-gray-100 text-base mt-4">No Medical or Financial Advice</h3>
              <p>The outputs generated by health calculators (like the BMI Calculator) or financial percentage structures are formulated for baselines and general reference purposes only. They must never be treated as direct medical diagnostics or professional financial counsel. Consult certified doctors or certified financial brokers before implementing substantial modifications to your routine.</p>
            </div>
          </div>
        )}

      </main>

      {/* 4. FOOTER AD BANNER */}
      <AdUnit format="320x50" className="max-w-4xl mx-auto my-6" />

      {/* 5. MAIN SITE FOOTER */}
      <footer className="bg-gray-950 text-gray-600 dark:text-gray-400 py-12 border-t border-gray-900" id="toolmora-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white">
              <Wrench className="w-5 h-5 text-blue-500" />
              <span className="font-extrabold text-base tracking-tight">ToolMora</span>
            </div>
            <p className="text-xs leading-relaxed">
              Free, modern, secure client-side utility tools. No file logs, no network delays. Beautiful and lightweight.
            </p>
            <span className="block text-[10px] text-gray-600">© 2026 ToolMora Inc. All Rights Reserved.</span>
          </div>

          {/* Quick jump to tools */}
          <div className="space-y-3 text-xs">
            <span className="font-bold text-white uppercase tracking-wider block">Quick Jump Tools</span>
            <div className="grid grid-cols-1 gap-2">
              <a href="#/tool/qr-code-generator" className="text-left hover:text-white transition">QR Code Generator</a>
              <a href="#/tool/password-generator" className="text-left hover:text-white transition">Secure Passwords</a>
              <a href="#/tool/image-compressor" className="text-left hover:text-white transition">Image Compressor</a>
              <a href="#/tool/color-picker" className="text-left hover:text-white transition">Designer Color Picker</a>
            </div>
          </div>

          {/* Utility routing */}
          <div className="space-y-3 text-xs">
            <span className="font-bold text-white uppercase tracking-wider block">Company Resources</span>
            <div className="grid grid-cols-1 gap-2">
              <a href="#/about" className="text-left hover:text-white transition">About ToolMora</a>
              <a href="#/blog" className="text-left hover:text-white transition">SEO & Tech Blog</a>
              <a href="#/contact" className="text-left hover:text-white transition">Support & Contact</a>
              {isAdminMode && (
                <a href="#/admin" className="text-left hover:text-white transition">AdSense Sandbox console</a>
              )}
            </div>
          </div>

          {/* Compliance policies */}
          <div className="space-y-3 text-xs">
            <span className="font-bold text-white uppercase tracking-wider block">Compliances & Terms</span>
            <div className="grid grid-cols-1 gap-2">
              <a href="#/privacy-policy" className="text-left hover:text-white transition">Privacy Policy</a>
              <a href="#/terms-of-service" className="text-left hover:text-white transition">Terms of Service</a>
              <a href="#/disclaimer" className="text-left hover:text-white transition">System Disclaimer</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
