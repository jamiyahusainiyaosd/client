import { ChevronDown, HandHeart, Menu, Share2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import NavLogo from "/nav_logo.png";
import admissionService from "../features/admission/services/admission.services";
import { useContactSettings } from "../features/contactus/hooks/useContactSettings";
import LanguageSwitcher from "./LanguageSwitcher";
import { stripLanguagePrefix, useTranslation } from "../locales/i18n";

const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [academicOpen, setAcademicOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileAcademicOpen, setMobileAcademicOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const { data: admissionStatus } = useQuery({
    queryKey: ["admissionStatus"],
    queryFn: admissionService.getStatus,
    staleTime: 1000 * 60 * 5,
  });

  const { contact } = useContactSettings();
  const { t, localizedPath, language } = useTranslation("navbar");
  const isNonBn = language !== "bn";

  const location = useLocation();
  const currentPath = stripLanguagePrefix(location.pathname);

  const aboutTimeoutRef = useRef(null);
  const academicTimeoutRef = useRef(null);

  // মেনু ডাটা লিস্ট
  const aboutLinks = [
    { to: "/about", label: t("aboutMadrasa", "মাদ্রাসা সম্পর্কে") },
    { to: "/photo-gallery", label: t("photoGallery", "ফটো গ্যালারি") },
    { to: "/video-gallery", label: t("videoGallery", "ভিডিও গ্যালারি") },
    { to: "/financial-report", label: t("financialReport", "আর্থিক প্রতিবেদন") },
    { to: "/former-students", label: t("formerStudents", "সাবেক ছাত্র") },
  ];

  const academicLinks = [
    { to: "/academic", label: t("academicClasses", "একাডেমিক জামাত") },
    { to: "/class-routine", label: t("classRoutine", "ক্লাস রুটিন") },
    { to: "/exam-routine", label: t("examRoutine", "পরীক্ষার রুটিন") },
    { to: "/holiday-calendar", label: t("holidayCalendar", "ছুটির তালিকা") },
    { to: "/boarding-rules", label: t("boardingRules", "আবাসিক নীতিমালা") },
    { to: "/meal-menu", label: t("mealMenu", "দৈনিক খাবার তালিকা") },
    { to: "/co-curricular", label: t("coCurricular", "সহ-পাঠ্যক্রম") },
    { to: "/results", label: t("results", "ফলাফল") },
    { to: "/top-achievers", label: t("topAchievers", "এ বছরের সেরা") },
  ];

  // চেক করা ইউজার ড্রপডাউনের কোনো পেজে আছেন কি না
  const isAboutActive = aboutLinks.some((link) => currentPath === link.to);
  const isAcademicActive = academicLinks.some((link) => currentPath === link.to);

  const handleShare = async () => {
    const shareData = {
      title: "জামিয়া হুসাইনিয়া মাদ্রাসা",
      text: "জামিয়া হুসাইনিয়া মাদ্রাসা শায়েস্তাগঞ্জ, হবিগঞ্জ - অফিসিয়াল ওয়েবসাইট",
      url: "https://jamiyahusainiya.vercel.app",
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err?.name !== "AbortError") {
          console.error("Error sharing:", err);
        }
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText("https://jamiyahusainiya.vercel.app");
        setCopiedToast(true);
        setTimeout(() => setCopiedToast(false), 2500);
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    closeDrawer();
  }, [location.pathname]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
      if (academicTimeoutRef.current) clearTimeout(academicTimeoutRef.current);
    };
  }, []);

  const handleAboutEnter = () => {
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
    setAboutOpen(true);
  };

  const handleAboutLeave = () => {
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current);
    aboutTimeoutRef.current = setTimeout(() => {
      setAboutOpen(false);
    }, 160);
  };

  const handleAcademicEnter = () => {
    if (academicTimeoutRef.current) clearTimeout(academicTimeoutRef.current);
    setAcademicOpen(true);
  };

  const handleAcademicLeave = () => {
    if (academicTimeoutRef.current) clearTimeout(academicTimeoutRef.current);
    academicTimeoutRef.current = setTimeout(() => {
      setAcademicOpen(false);
    }, 160);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setAboutOpen(false);
    setAcademicOpen(false);
    setMobileAboutOpen(false);
    setMobileAcademicOpen(false);
  };

  const DropdownChevron = ({ open, active }) => (
    <ChevronDown
      className={`ml-1.5 h-3.5 w-3.5 transition-transform duration-300 ease-out ${
        open ? "rotate-180" : ""
      } ${active || open ? "text-emerald-600" : "text-slate-400"}`}
    />
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      {/* Top announcement bar */}
      <div className="bg-white text-slate-600 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs">
            <span className="text-emerald-600">🕌</span>
            <span className="font-semibold tracking-wide text-slate-800">
              {t("institutionName", "জামিয়া হুসাইনিয়া মাদ্রাসা, শায়েস্তাগঞ্জ, হবিগঞ্জ")}
            </span>
            <span className="hidden sm:inline text-slate-300">—</span>
            <span className="hidden sm:inline text-slate-500 text-[11px]">
              {t("institutionTagline", "সুন্নতি ইলম, আমল ও আখলাকের সমন্বয়ে দ্বীনী শিক্ষা")}
            </span>
          </p>
          <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-slate-600 font-medium whitespace-nowrap">
            <a
              href={`mailto:${contact?.primary_email || ""}`}
              className="hover:text-emerald-700 transition-colors"
            >
              {contact?.primary_email}
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={`tel:${contact?.primary_phone || ""}`}
              className="hover:text-emerald-700 transition-colors font-mono"
            >
              {contact?.primary_phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`bg-white transition-all duration-300 ${
          scrolled
            ? "shadow-[0_12px_36px_rgba(0,0,0,0.12)] border-b border-slate-200/80"
            : "shadow-[0_4px_24px_rgba(0,0,0,0.08)] border-b border-slate-200/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-[68px] items-center gap-4">
            {/* Logo */}
            <NavLink
              to={localizedPath("/")}
              className="flex items-center gap-3 shrink-0 group"
              onClick={closeDrawer}
            >
              <div className="relative">
                <div className="absolute -inset-1.5 rounded-xl bg-emerald-500/15 blur-md group-hover:bg-emerald-500/25 transition-all duration-300" />
                <img
                  src={NavLogo}
                  alt="Jamia Husainiya Logo"
                  className="relative h-14 w-auto object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-[15px] font-bold text-slate-900 leading-tight">
                  {t("institutionTitle", "জামিয়া হুসাইনিয়া মাদ্রাসা")}
                </h1>
                <p className="text-[10px] text-slate-400 leading-tight">
                  {t("madrasaShortLocation", "শায়েস্তাগঞ্জ, হবিগঞ্জ")}
                </p>
              </div>
            </NavLink>

            {/* Desktop nav */}
            <div className="hidden lg:flex flex-1 justify-center">
              <ul className="flex items-center gap-1">
                <li>
                  <NavLink
                    to={localizedPath("/")}
                    end
                    className={({ isActive }) =>
                      `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                        isActive
                          ? "text-emerald-600 bg-emerald-50 font-semibold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`
                    }
                  >
                    {t("home", "হোম")}
                  </NavLink>
                </li>

                {/* About dropdown */}
                <li
                  className="relative group py-2"
                  onMouseEnter={handleAboutEnter}
                  onMouseLeave={handleAboutLeave}
                >
                  <button
                    aria-expanded={aboutOpen}
                    aria-haspopup="true"
                    onClick={() => setAboutOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setAboutOpen((p) => !p);
                      }
                      if (e.key === "Escape") setAboutOpen(false);
                    }}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center cursor-pointer ${
                      isAboutActive || aboutOpen
                        ? "text-emerald-700 bg-emerald-50 font-semibold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    {t("about", "মাদ্রাসা সম্পর্কে")}
                    <DropdownChevron open={aboutOpen} active={isAboutActive} />
                  </button>

                  <div
                    className={`absolute left-0 rtl:left-auto rtl:right-0 top-full pt-1.5 z-50 origin-top-left rtl:origin-top-right transition-all duration-300 ease-out ${
                      aboutOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible"
                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none invisible"
                    }`}
                  >
                    <div className="w-56 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] p-1.5 transition-all duration-300">
                      {aboutLinks.map(({ to, label }) => (
                        <NavLink
                          key={to}
                          to={localizedPath(to)}
                          end
                          onClick={() => setAboutOpen(false)}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-xl mx-1 ${
                              isActive
                                ? "text-emerald-700 bg-emerald-50 font-semibold"
                                : "text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/90"
                            }`
                          }
                        >
                          {label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </li>

                {/* Academic dropdown */}
                <li
                  className="relative group py-2"
                  onMouseEnter={handleAcademicEnter}
                  onMouseLeave={handleAcademicLeave}
                >
                  <button
                    aria-expanded={academicOpen}
                    aria-haspopup="true"
                    onClick={() => setAcademicOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setAcademicOpen((p) => !p);
                      }
                      if (e.key === "Escape") setAcademicOpen(false);
                    }}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center cursor-pointer ${
                      isAcademicActive || academicOpen
                        ? "text-emerald-700 bg-emerald-50 font-semibold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    {t("academic", "একাডেমিক")}
                    <DropdownChevron open={academicOpen} active={isAcademicActive} />
                  </button>

                  <div
                    className={`absolute left-0 rtl:left-auto rtl:right-0 top-full pt-1.5 z-50 origin-top-left rtl:origin-top-right transition-all duration-300 ease-out ${
                      academicOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible"
                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none invisible"
                    }`}
                  >
                    <div className="w-52 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] p-1.5 transition-all duration-300">
                      {academicLinks.map(({ to, label }) => (
                        <NavLink
                          key={to}
                          to={localizedPath(to)}
                          end
                          onClick={() => setAcademicOpen(false)}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-xl mx-1 ${
                              isActive
                                ? "text-emerald-700 bg-emerald-50 font-semibold"
                                : "text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/90"
                            }`
                          }
                        >
                          {label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </li>

                {/* Other Static Nav Links */}
                {[
                  { to: "/notice", label: t("notice", "নোটিশ") },
                  { to: "/teachers", label: t("teachers", "শিক্ষকবৃন্দ") },
                  { to: "/contact", label: t("contact", "যোগাযোগ") },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <NavLink
                      to={localizedPath(to)}
                      className={({ isActive }) =>
                        `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                          isActive
                            ? "text-emerald-600 bg-emerald-50 font-semibold"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <LanguageSwitcher />
              <NavLink
                to={localizedPath("/admission")}
                className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 whitespace-nowrap shadow-xs"
              >
                <span>{t("admission", "ভর্তি আবেদন")}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-bold leading-none ${
                    admissionStatus?.is_open === false
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  }`}
                >
                  {admissionStatus?.is_open === false
                    ? (isNonBn ? t("admissionClosed", "ভর্তি সমাপ্ত") : (admissionStatus?.badge_text_closed || "ভর্তি সমাপ্ত"))
                    : (isNonBn ? t("admissionOpen", "চলমান") : (admissionStatus?.badge_text_open || "চলমান"))}
                </span>
              </NavLink>

              <NavLink
                to={localizedPath("/expatriateGrant")}
                className={({ isActive }) =>
                  `hidden lg:inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : "border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
                  }`
                }
              >
                <HandHeart size={13} className="text-emerald-600 shrink-0" />
                {t("expatriateGrant", "প্রবাসী অনুদান")}
              </NavLink>

              {/* Mobile Install Button */}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-pwa-install"))}
                className="h-9 w-9 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-all lg:hidden active:scale-95"
                title="মোবাইল অ্যাপ ইনস্টল"
                aria-label="মোবাইল অ্যাপ ইনস্টল"
              >
                <span className="material-symbols-outlined text-[20px] text-emerald-600">
                  install_mobile
                </span>
              </button>

              {/* Mobile Share Button */}
              <button
                type="button"
                onClick={handleShare}
                className="h-9 w-9 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-all lg:hidden active:scale-95"
                title="ওয়েবসাইট শেয়ার করুন"
                aria-label="ওয়েবসাইট শেয়ার করুন"
              >
                <Share2 size={17} />
              </button>

              <button
                onClick={() => setIsDrawerOpen(true)}
                className="h-9 w-9 hidden md:flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer backdrop */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Mobile drawer (opens from left) */}
      <div
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transition-transform duration-300 ease-out flex flex-col ${
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-5 py-3.5 border-b border-slate-100 flex justify-between items-center">
          <NavLink to={localizedPath("/")} onClick={closeDrawer} className="flex items-center">
            <img
              src={NavLogo}
              alt="জামিয়া হুসাইনিয়া মাদ্রাসা"
              className="h-10 w-auto object-contain"
            />
          </NavLink>
          <button
            onClick={closeDrawer}
            className="h-8 w-8 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            <li>
              <NavLink
                to={localizedPath("/")}
                end
                onClick={closeDrawer}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "text-emerald-700 bg-emerald-50 font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {t("home", "হোম")}
              </NavLink>
            </li>

            {/* Mobile About */}
            <li>
              <button
                type="button"
                onClick={() => setMobileAboutOpen((prev) => !prev)}
                className={`w-full flex justify-between items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isAboutActive
                    ? "text-emerald-700 bg-emerald-50/70 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{t("about", "মাদ্রাসা সম্পর্কে")}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ease-out ${
                    mobileAboutOpen ? "rotate-180 text-emerald-600" : "text-slate-400"
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  mobileAboutOpen
                    ? "grid-rows-[1fr] opacity-100 mt-1"
                    : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-3 pl-3 border-l-2 border-emerald-200 space-y-0.5 py-1">
                    {aboutLinks.map(({ to, label }) => (
                      <NavLink
                        key={to}
                        to={localizedPath(to)}
                        end
                        onClick={closeDrawer}
                        className={({ isActive }) =>
                          `block px-3 py-2 rounded-lg text-sm transition-all ${
                            isActive
                              ? "text-emerald-700 bg-emerald-50 font-semibold"
                              : "text-slate-600 hover:text-emerald-600 hover:bg-emerald-50"
                          }`
                        }
                      >
                        {label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {/* Mobile Academic */}
            <li>
              <button
                type="button"
                onClick={() => setMobileAcademicOpen((prev) => !prev)}
                className={`w-full flex justify-between items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isAcademicActive
                    ? "text-emerald-700 bg-emerald-50/70 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{t("academic", "একাডেমিক")}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ease-out ${
                    mobileAcademicOpen ? "rotate-180 text-emerald-600" : "text-slate-400"
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  mobileAcademicOpen
                    ? "grid-rows-[1fr] opacity-100 mt-1"
                    : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-3 pl-3 border-l-2 border-emerald-200 space-y-0.5 py-1">
                    {academicLinks.map(({ to, label }) => (
                      <NavLink
                        key={to}
                        to={localizedPath(to)}
                        end
                        onClick={closeDrawer}
                        className={({ isActive }) =>
                          `block px-3 py-2 rounded-lg text-sm transition-all ${
                            isActive
                              ? "text-emerald-700 bg-emerald-50 font-semibold"
                              : "text-slate-600 hover:text-emerald-600 hover:bg-emerald-50"
                          }`
                        }
                      >
                        {label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {[
              { to: "/notice", label: t("notice", "নোটিশ") },
              { to: "/teachers", label: t("teachers", "শিক্ষকবৃন্দ") },
              { to: "/contact", label: t("contact", "যোগাযোগ") },
            ].map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={localizedPath(to)}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "text-emerald-700 bg-emerald-50 font-semibold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <button
            type="button"
            onClick={() => {
              closeDrawer();
              window.dispatchEvent(new CustomEvent("open-pwa-install"));
            }}
            className="flex items-center justify-center gap-2 w-full rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[19px] text-emerald-600">
              install_mobile
            </span>
            <span>{t("installMobileApp", "মোবাইল অ্যাপ ইনস্টল")}</span>
          </button>
          <NavLink
            to={localizedPath("/expatriateGrant")}
            onClick={closeDrawer}
            className="flex items-center justify-center gap-2 w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-all"
          >
            <HandHeart size={15} />
            {t("expatriateGrant", "প্রবাসী অনুদান")}
          </NavLink>
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center justify-center gap-2 w-full rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all active:scale-[0.98]"
          >
            <Share2 size={16} className="text-emerald-600" />
            <span>{t("shareWebsite", "ওয়েবসাইট শেয়ার করুন")}</span>
          </button>
          <NavLink
            to={localizedPath("/admission")}
            onClick={closeDrawer}
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-all shadow-xs"
          >
            <span>{t("admission", "ভর্তি আবেদন")}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                admissionStatus?.is_open === false
                  ? "bg-amber-100 text-amber-900"
                  : "bg-white text-emerald-800"
              }`}
            >
              {admissionStatus?.is_open === false
                ? (isNonBn ? t("admissionClosed", "ভর্তি সমাপ্ত") : (admissionStatus?.badge_text_closed || "ভর্তি সমাপ্ত"))
                : (isNonBn ? t("admissionOpen", "চলমান") : (admissionStatus?.badge_text_open || "চলমান"))}
            </span>
          </NavLink>
        </div>
      </div>

      {/* Toast Notification if link copied */}
      {copiedToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-xl border border-slate-700 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{t("linkCopied", "ওয়েবসাইট লিংক কপি করা হয়েছে!")}</span>
        </div>
      )}
    </header>
  );
};

export default Navbar;