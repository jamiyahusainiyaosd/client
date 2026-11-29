import { useEffect } from "react";
import { useLanguage } from "../locales/i18n";

const AR_TITLE_PREFIXES = {
  "মাদ্রাসা সম্পর্কে": "عن المدرسة",
  "একাডেমিক তথ্য ও পাঠ্যক্রম": "المعلومات الأكاديمية والمناهج",
  "ভর্তি আবেদন ও নির্দেশনা": "طلب القبول وإرشادات التقديم",
  "আবাসিক নীতিমালা ও আচরণবিধি": "نظام السكن الداخلي وقواعد السلوك",
  "দৈনিক ক্লাস রুটিন ও সময়সারণী": "جدول الحصص اليومي والمواعيد",
  "সহ-পাঠ্যক্রমিক কার্যক্রম": "الأنشطة اللاصفية",
  "যোগাযোগ": "اتصل بنا",
  "পরীক্ষার রুটিন ও সময়সূচি": "جدول الامتحانات والمواعيد",
  "আমাদের সম্মানিত প্রবাসী অনুদান দাতাগণ": "متبرعونا الكرام في المهجر",
  "স্বচ্ছ আর্থিক ব্যবস্থাপনা ও অডিট রিপোর্ট": "الإدارة المالية الشفافة وتقارير التدقيق",
  "সাবেক ছাত্রগণ": "الطلاب الخريجون",
  "বার্ষিক ছুটির তালিকা ও শিক্ষাপঞ্জিকা": "قائمة العطلات السنوية والتقويم الدراسي",
  "আবাসিক শিক্ষার্থীদের দৈনিক খাবার তালিকা": "قائمة الطعام اليومية لطلاب السكن",
  "নোটিশ বিস্তারিত": "تفاصيل الإعلان",
  "জামিয়ার নোটিশ সমূহ": "إعلانات الجامعة",
  "ফটো গ্যালারি": "معرض الصور",
  "জামাতের প্রকাশিত ফলাফল": "النتيجة المنشورة للفصل",
  "মাদ্রাসার প্রকাশিত ফলাফল": "النتائج المنشورة للمدرسة",
  "আমাদের সম্মানিত শিক্ষকবৃন্দ": "هيئة التدريس الكرام",
  "এ বছরের সেরা কৃতি শিক্ষার্থী": "أوائل الطلاب المتفوقين لهذا العام",
  "ভিডিও গ্যালারি": "معرض الفيديو",
};

const MADRASA_AR = "الجامعة الحسينية مدرسة";

const localizeTitleToArabic = (rawTitle = "") => {
  if (!rawTitle) return MADRASA_AR;
  if (rawTitle === "জামিয়া হুসাইনিয়া" || rawTitle === "জামিয়া হুসাইনিয়া") {
    return MADRASA_AR;
  }

  const parts = rawTitle.split("|").map((p) => p.trim());
  if (parts.length === 2) {
    const prefix = AR_TITLE_PREFIXES[parts[0]] || parts[0];
    return `${prefix} | ${MADRASA_AR}`;
  }

  return rawTitle.replace(
    /(?:জামিয়া|জামিয়া) (?:হুসাইনিয়া|হুসাইনিয়া) মাদ্রাসা(?:,\s*(?:শায়েস্তাগঞ্জ|শায়েস্তাগঞ্জ))?/g,
    MADRASA_AR
  );
};

const PageTitle = ({ title, description }) => {
  const { language } = useLanguage();

  useEffect(() => {
    document.title = language === "ar" ? localizeTitleToArabic(title) : title;

    if (description) {
      let metaDescription = document.querySelector("meta[name='description']");

      if (!metaDescription) {
        metaDescription = document.createElement("meta");
        metaDescription.name = "description";
        document.head.appendChild(metaDescription);
      }

      metaDescription.content = description;
    }
  }, [title, description, language]);

  return null;
};

export default PageTitle;
