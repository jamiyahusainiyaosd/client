import { createContext, createElement, useCallback, useContext, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import arCommon from "./ar/common.json";
import arNavbar from "./ar/navbar.json";
import arFooter from "./ar/footer.json";
import arHome from "./ar/home.json";

export const DEFAULT_LANGUAGE = "bn";
export const PREFIXED_LANGUAGES = ["ar"]; // Future: ["ar", "en"]
export const SUPPORTED_LANGUAGES = ["bn", "ar"];

const RESOURCES = {
  ar: {
    common: arCommon,
    navbar: arNavbar,
    footer: arFooter,
    home: arHome,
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

  // Sync <html lang="..." dir="..."> with active URL language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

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
      if (dict && Object.prototype.hasOwnProperty.call(dict, maybeKey)) {
        return dict[maybeKey];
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
