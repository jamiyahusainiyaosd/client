import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../locales/i18n";

const BangladeshFlag = ({ className = "w-4 h-3 rounded-[2px] shrink-0" }) => (
  <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
    <rect width="24" height="16" fill="#006A4E" />
    <circle cx="10.5" cy="8" r="4.5" fill="#F42A41" />
  </svg>
);

const SaudiArabiaFlag = ({ className = "w-4 h-3 rounded-[2px] shrink-0" }) => (
  <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
    <rect width="24" height="16" fill="#006C35" />
    <path
      d="M6.5 5.8h11M7.5 8h9M6 10.5h12"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const USUKFlag = ({ className = "w-4 h-3 rounded-[2px] shrink-0" }) => (
  <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
    <rect width="24" height="16" fill="#012169" />
    <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="2.4" />
    <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.2" />
    <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4" />
    <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.2" />
  </svg>
);

const LANGUAGE_OPTIONS = [
  {
    code: "bn",
    shortLabel: "BAN",
    fullLabel: "BAN",
    Flag: BangladeshFlag,
  },
  {
    code: "ar",
    shortLabel: "AR",
    fullLabel: "AR",
    Flag: SaudiArabiaFlag,
  },
  {
    code: "en",
    shortLabel: "ENG",
    fullLabel: "ENG",
    Flag: USUKFlag,
  },
];

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ||
    LANGUAGE_OPTIONS[0];
  const CurrentFlag = currentOption.Flag;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="ভাষা পরিবর্তন করুন"
        className="h-8 px-1.5 inline-flex items-center gap-1.5 rounded-md bg-transparent border-0 text-slate-700 hover:text-slate-900 text-xs font-medium transition-colors duration-150 cursor-pointer active:scale-95"
      >
        <CurrentFlag className="w-4 h-3 rounded-[2px] shrink-0" />
        <span className="leading-none">{currentOption.shortLabel}</span>
        <ChevronDown
          className={`w-3 h-3 text-slate-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="ভাষা নির্বাচন করুন"
          className="absolute right-0 rtl:right-auto rtl:left-0 mt-1.5 w-32 rounded-lg border border-slate-200/80 bg-white shadow-md py-1 z-50"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const Flag = opt.Flag;
            const isSelected = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  changeLanguage(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-emerald-50 text-emerald-800 font-semibold"
                    : "text-slate-700 hover:bg-slate-50 font-medium"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Flag className="w-4 h-3 rounded-[2px] shadow-2xs shrink-0" />
                  <span>{opt.fullLabel}</span>
                </span>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
