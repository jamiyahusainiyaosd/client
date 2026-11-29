import React from "react";
import { useContactSettings } from "../hooks/useContactSettings";
import { useTranslation } from "../../../locales/i18n";

const ContactHero = () => {
  const { contact } = useContactSettings();
  const { t, language } = useTranslation("contact");
  const isNonBn = language !== "bn";
  return (
    <section
      className="w-full bg-[#f1f3ff] pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-12 border-b border-slate-200/70"
      data-purpose="contact-hero-intro"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-4">
          {/* Badge Indicator */}
          <div className="flex flex-wrap items-center gap-2 mb-3.5 sm:mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span>{t("badge", "আমাদের সাথে যোগাযোগ")}</span>
            </span>
            <span className="text-secondary text-xs">•</span>
            <span className="text-secondary text-xs font-medium">
              {t("subBadge", "সরাসরি সহায়তা ডেস্ক")}
            </span>
          </div>

          {/* Section Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[1.3] font-bold text-slate-900 tracking-tight leading-snug">
            {t("titlePrefix", "আপনার জিজ্ঞাসা ও মতামত ")}{" "}
            <span className="text-primary">
              {t("titleHighlight", "আমাদের কাছে অত্যন্ত মূল্যবান")}
            </span>
          </h1>

          {/* Subheading Description */}
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            {t(
              "description",
              "দ্বীনি শিক্ষা, ভর্তি কার্যক্রম, দান-সাদাকাহ বা জামিয়া হুসাইনিয়া মাদ্রাসার যেকোনো বিষয়ে জানতে সরাসরি আমাদের ক্যাম্পাসে আসুন, ফোন করুন অথবা নিচের ফরমের মাধ্যমে বার্তা পাঠান।"
            )}
          </p>

          {/* 3 Quick Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full mt-2">
            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#f1f3ff] text-emerald-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  location_on
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 font-medium">
                  {t("campusLocation", "ক্যাম্পাস অবস্থান")}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {t("campusAddress", "শায়েস্তাগঞ্জ, হবিগঞ্জ")}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#f1f3ff] text-emerald-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  call
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 font-medium">
                  {isNonBn ? t("helpline", "জরুরি হেল্পলাইন") : (contact.primary_phone_label || "জরুরি হেল্পলাইন")}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 truncate font-mono">
                  {contact.primary_phone}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#f1f3ff] text-emerald-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  mail
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 font-medium">
                  {isNonBn ? t("officialEmail", "অফিসিয়াল ই-মেইল") : (contact.primary_email_label || "অফিসিয়াল ই-মেইল")}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {contact.primary_email}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
