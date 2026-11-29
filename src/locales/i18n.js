import { createContext, createElement, useCallback, useContext, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import arCommon from "./ar/common.json";
import arNavbar from "./ar/navbar.json";
import arFooter from "./ar/footer.json";
import arHome from "./ar/home.json";
import arAbout from "./ar/about.json";
import arContact from "./ar/contact.json";
import arNotice from "./ar/notice.json";
import arAdmission from "./ar/admission.json";
import arAcademic from "./ar/academic.json";
import arResults from "./ar/results.json";
import arTeachers from "./ar/teachers.json";
import arRoutine from "./ar/routine.json";
import arBoarding from "./ar/boarding.json";
import arMeal from "./ar/meal.json";
import arCocurricular from "./ar/cocurricular.json";
import arGallery from "./ar/gallery.json";
import arGrants from "./ar/grants.json";
import arFinancial from "./ar/financial.json";
import arFormer from "./ar/former.json";
import arAchievers from "./ar/achievers.json";
import enCommon from "./en/common.json";
import enNavbar from "./en/navbar.json";
import enFooter from "./en/footer.json";
import enHome from "./en/home.json";
import enAbout from "./en/about.json";
import enContact from "./en/contact.json";
import enTeachers from "./en/teachers.json";
import enRoutine from "./en/routine.json";
import enNotice from "./en/notice.json";
import enAdmission from "./en/admission.json";
import enAcademic from "./en/academic.json";
import enResults from "./en/results.json";
import enBoarding from "./en/boarding.json";
import enMeal from "./en/meal.json";
import enCocurricular from "./en/cocurricular.json";
import enGallery from "./en/gallery.json";
import enGrants from "./en/grants.json";
import enFinancial from "./en/financial.json";
import enFormer from "./en/former.json";
import enAchievers from "./en/achievers.json";

export const DEFAULT_LANGUAGE = "bn";
export const PREFIXED_LANGUAGES = ["ar", "en"];
export const SUPPORTED_LANGUAGES = ["bn", "ar", "en"];

const RESOURCES = {
  ar: {
    common: arCommon,
    navbar: arNavbar,
    footer: arFooter,
    home: arHome,
    about: arAbout,
    contact: arContact,
    notice: arNotice,
    admission: arAdmission,
    academic: arAcademic,
    results: arResults,
    teachers: arTeachers,
    routine: arRoutine,
    boarding: arBoarding,
    meal: arMeal,
    cocurricular: arCocurricular,
    gallery: arGallery,
    grants: arGrants,
    financial: arFinancial,
    former: arFormer,
    achievers: arAchievers,
  },
  en: {
    common: enCommon,
    navbar: enNavbar,
    footer: enFooter,
    home: enHome,
    about: enAbout,
    contact: enContact,
    teachers: enTeachers,
    routine: enRoutine,
    notice: enNotice,
    admission: enAdmission,
    academic: enAcademic,
    results: enResults,
    boarding: enBoarding,
    meal: enMeal,
    cocurricular: enCocurricular,
    gallery: enGallery,
    grants: enGrants,
    financial: enFinancial,
    former: enFormer,
    achievers: enAchievers,
  },
};

/**
 * Extracts active language code from a URL pathname.
 * - `/ar` or `/ar/...` -> `"ar"`
 * - anything else -> `"bn"` (default)
 */
export const getLanguageFromPath = (pathname = "/") => {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  if (firstSegment && PREFIXED_LANGUAGES.includes(firstSegment)) {
    return firstSegment;
  }
  return DEFAULT_LANGUAGE;
};

/**
 * Strips any language prefix (`/ar`, `/en`) from a pathname, returning the base route.
 */
export const stripLanguagePrefix = (pathname = "/") => {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && PREFIXED_LANGUAGES.includes(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
};

/**
 * Builds a localized path for the given target language.
 * - For default `"bn"`: `/about`, `/`
 * - For `"ar"`: `/ar/about`, `/ar`
 */
export const buildLocalizedPath = (path = "/", lang = DEFAULT_LANGUAGE) => {
  const cleanBase = stripLanguagePrefix(path);
  if (!lang || lang === DEFAULT_LANGUAGE) {
    return cleanBase;
  }
  return cleanBase === "/" ? `/${lang}` : `/${lang}${cleanBase}`;
};

const LanguageContext = createContext({
  language: DEFAULT_LANGUAGE,
  dir: "ltr",
  isRTL: false,
  changeLanguage: () => {},
  localizedPath: (p) => p,
  t: (_key, fallback) => fallback ?? "",
});

export const LanguageProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const language = useMemo(
    () => getLanguageFromPath(location.pathname),
    [location.pathname]
  );

  const isRTL = language === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  // Sync <html lang="..." dir="ltr"> — keep layout/UX in place, apply RTL to Arabic text via CSS
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
  }, [language]);

  const changeLanguage = useCallback(
    (nextLang) => {
      if (!SUPPORTED_LANGUAGES.includes(nextLang) || nextLang === language) {
        return;
      }
      const targetPath = buildLocalizedPath(location.pathname, nextLang);
      navigate(`${targetPath}${location.search}${location.hash}`);
    },
    [language, location.pathname, location.search, location.hash, navigate]
  );

  const localizedPath = useCallback(
    (path) => buildLocalizedPath(path, language),
    [language]
  );

  const t = useCallback(
    (key, fallback = "") => {
      if (language === DEFAULT_LANGUAGE) {
        return fallback || key;
      }

      const [nsOrKey, maybeKey] = key.includes(":")
        ? key.split(":", 2)
        : ["common", key];

      const dict = RESOURCES[language]?.[nsOrKey];
      if (dict) {
        if (Object.prototype.hasOwnProperty.call(dict, maybeKey)) {
          return dict[maybeKey];
        }
        const nestedValue = maybeKey
          .split(".")
          .reduce(
            (acc, part) =>
              acc && typeof acc === "object" && Object.prototype.hasOwnProperty.call(acc, part)
                ? acc[part]
                : undefined,
            dict
          );
        if (nestedValue !== undefined) {
          return nestedValue;
        }
      }
      return fallback || key;
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      dir,
      isRTL,
      changeLanguage,
      localizedPath,
      t,
    }),
    [language, dir, isRTL, changeLanguage, localizedPath, t]
  );

  return createElement(LanguageContext.Provider, { value }, children);
};

export const useLanguage = () => useContext(LanguageContext);

export const useTranslation = (namespace = "common") => {
  const { language, dir, isRTL, changeLanguage, localizedPath, t } =
    useLanguage();

  const scopedT = useCallback(
    (key, fallback = "") => {
      const fullKey = key.includes(":") ? key : `${namespace}:${key}`;
      return t(fullKey, fallback);
    },
    [namespace, t]
  );

  return {
    t: scopedT,
    language,
    dir,
    isRTL,
    changeLanguage,
    localizedPath,
  };
};
