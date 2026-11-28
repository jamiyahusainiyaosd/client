import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  BookOpen,
  GraduationCap,
  Home,
  LayoutGrid,
  X,
} from "lucide-react";

const MORE_MENU_ITEMS = [
  { to: "/results", label: "পরীক্ষার ফলাফল", icon: "fact_check" },
  { to: "/teachers", label: "শিক্ষকমণ্ডলী", icon: "groups" },
  { to: "/class-routine", label: "ক্লাস রুটিন", icon: "schedule" },
  { to: "/exam-routine", label: "পরীক্ষার রুটিন", icon: "event_note" },
  { to: "/top-achievers", label: "সেরা শিক্ষার্থী", icon: "emoji_events" },
  { to: "/boarding-rules", label: "আবাসিক নীতিমালা", icon: "gavel" },
  { to: "/meal-menu", label: "খাবার তালিকা", icon: "restaurant_menu" },
  { to: "/co-curricular", label: "সহ-পাঠ্যক্রম", icon: "diversity_3" },
  { to: "/holiday-calendar", label: "ছুটির তালিকা", icon: "calendar_month" },
  { to: "/photo-gallery", label: "ফটো গ্যালারি", icon: "photo_library" },
  { to: "/video-gallery", label: "ভিডিও গ্যালারি", icon: "video_library" },
  { to: "/expatriate-grants", label: "প্রবাসী অনুদান", icon: "volunteer_activism" },
  { to: "/financial-report", label: "আর্থিক প্রতিবেদন", icon: "account_balance" },
  { to: "/former-students", label: "সাবেক ছাত্র", icon: "school" },
  { to: "/about", label: "মাদ্রাসা সম্পর্কে", icon: "info" },
  { to: "/contact", label: "যোগাযোগ", icon: "call" },
];

const MobileBottomNav = () => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Close bottom sheet on route change
  useEffect(() => {
    setIsMoreOpen(false);
  }, [pathname]);

  // Prevent body scroll when bottom sheet is open
  useEffect(() => {
    if (isMoreOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMoreOpen]);

  const isHomeActive = pathname === "/";
  const isAcademicActive =
    pathname.startsWith("/academic") ||
    pathname === "/class-routine" ||
    pathname === "/exam-routine";
  const isAdmissionActive = pathname.startsWith("/admission");
  const isNoticeActive = pathname.startsWith("/notice");
  const isMoreActive =
    isMoreOpen ||
    MORE_MENU_ITEMS.some(
      (item) =>
        item.to !== "/class-routine" &&
        item.to !== "/exam-routine" &&
        (pathname === item.to || pathname.startsWith(`${item.to}/`))
    );

  const navItems = [
    {
      to: "/",
      label: "হোম",
      icon: Home,
      active: isHomeActive && !isMoreOpen,
    },
    {
      to: "/academic",
      label: "একাডেমিক",
      icon: BookOpen,
      active: isAcademicActive && !isMoreOpen,
    },
    {
      to: "/admission",
      label: "ভর্তি",
      icon: GraduationCap,
      active: isAdmissionActive && !isMoreOpen,
    },
    {
      to: "/notice",
      label: "নোটিশ",
      icon: Bell,
      active: isNoticeActive && !isMoreOpen,
    },
  ];

  const handleMoreNavigate = (to) => {
    setIsMoreOpen(false);
    navigate(to);
  };

  return (
    <>
      {/* Android-style Bottom Sheet for "More" menu */}
      {isMoreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex items-end bg-slate-900/50 backdrop-blur-[2px] print:hidden"
          onClick={() => setIsMoreOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="সকল সেকশন ও সেবা"
        >
          <div
            className="w-full bg-white rounded-t-3xl shadow-2xl border-t border-slate-200/80 max-h-[80vh] flex flex-col pb-[calc(1rem+env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <span className="w-10 h-1 rounded-full bg-slate-300" />
            </div>

            {/* Sheet Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  সকল সেকশন ও সেবা
                </h3>
                <p className="text-[11px] text-slate-500">
                  প্রয়োজনীয় পেজ দ্রুত ভিজিট করুন
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMoreOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="বন্ধ করুন"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3-Column App Drawer Grid */}
            <div className="overflow-y-auto p-3.5 grid grid-cols-3 gap-2">
              {MORE_MENU_ITEMS.map((item) => {
                const isItemActive =
                  pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleMoreNavigate(item.to)}
                    className={`flex flex-col items-center justify-center gap-1 p-2.5 rounded-xl border text-center transition-all active:scale-95 cursor-pointer ${
                      isItemActive
                        ? "bg-emerald-50 border-emerald-200 text-primary"
                        : "bg-[#f8f9ff] border-slate-200/70 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isItemActive
                          ? "bg-primary text-white shadow-xs"
                          : "bg-white text-primary border border-slate-200/70 shadow-2xs"
                      }`}
                    >
                      <span className="material-symbols-outlined !text-[16px]">
                        {item.icon}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold leading-tight line-clamp-2">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom Navigation Bar (Mobile Only) */}
      <nav
        aria-label="মোবাইল বটম নেভিগেশন"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.07)] pb-[env(safe-area-inset-bottom)] print:hidden"
      >
        <div className="grid grid-cols-5 h-14 max-w-lg mx-auto px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className="flex flex-col items-center justify-center gap-0.5 select-none group active:scale-95 transition-transform"
              >
                <div
                  className={`flex items-center justify-center w-11 h-6 rounded-full transition-colors duration-200 ${
                    item.active
                      ? "bg-emerald-100/90 text-primary"
                      : "text-slate-500 group-hover:text-slate-800"
                  }`}
                >
                  <Icon
                    className={`w-[17px] h-[17px] transition-transform duration-200 ${
                      item.active ? "stroke-[2.2]" : "stroke-[1.85]"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] leading-none transition-colors duration-200 ${
                    item.active
                      ? "font-bold text-primary"
                      : "font-medium text-slate-600"
                  }`}
                >
                  {item.label}
                </span>
              </NavLink>
            );
          })}

          {/* More / All Menu Tab */}
          <button
            type="button"
            onClick={() => setIsMoreOpen((prev) => !prev)}
            className="flex flex-col items-center justify-center gap-0.5 select-none group active:scale-95 transition-transform cursor-pointer"
            aria-expanded={isMoreOpen}
          >
            <div
              className={`flex items-center justify-center w-11 h-6 rounded-full transition-colors duration-200 ${
                isMoreActive
                  ? "bg-emerald-100/90 text-primary"
                  : "text-slate-500 group-hover:text-slate-800"
              }`}
            >
              <LayoutGrid
                className={`w-[17px] h-[17px] transition-transform duration-200 ${
                  isMoreActive ? "stroke-[2.2]" : "stroke-[1.85]"
                }`}
              />
            </div>
            <span
              className={`text-[10px] leading-none transition-colors duration-200 ${
                isMoreActive
                  ? "font-bold text-primary"
                  : "font-medium text-slate-600"
              }`}
            >
              আরও
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default MobileBottomNav;
