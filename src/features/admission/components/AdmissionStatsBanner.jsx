import React from "react";
import { useContactSettings } from "../../contactus/hooks/useContactSettings";
import { useTranslation } from "../../../locales/i18n";

const AdmissionStatsBanner = () => {
  const { t } = useTranslation("admission");
  const { contact } = useContactSettings();
  return (
    <section className="max-w-7xl mx-auto px-margin py-space-sm w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-space-md">
        {/* Stat 1 */}
        <div className="p-space-md rounded-2xl bg-surface-container-low flex items-center gap-space-sm">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[28px]">
              account_tree
            </span>
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm text-on-surface block font-mono">
              {t("stat1Title", "৯+ বিভাগ")}
            </span>
            <span className="font-body-sm text-body-sm text-secondary">
              {t("stat1Desc", "নূরানী থেকে কিতাব বিভাগ")}
            </span>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="p-space-md rounded-2xl bg-surface-container-low flex items-center gap-space-sm">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[28px]">bed</span>
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm text-on-surface block font-mono">
              {t("stat2Title", "সুশৃঙ্খল আবাসন")}
            </span>
            <span className="font-body-sm text-body-sm text-secondary">
              {t("stat2Desc", "নিরাপদ ও স্বাস্থ্যসম্মত পরিবেশ")}
            </span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="p-space-md rounded-2xl bg-surface-container-low flex items-center gap-space-sm">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[28px]">
              restaurant
            </span>
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm text-on-surface block font-mono">
              {t("stat3Title", "২০০০ ৳ খোরাকি")}
            </span>
            <span className="font-body-sm text-body-sm text-secondary">
              {t("stat3Desc", "পুষ্টিকর ৩ বেলার আহার")}
            </span>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="p-space-md rounded-2xl bg-surface-container-low flex items-center gap-space-sm">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[28px]">
              support_agent
            </span>
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm text-on-surface block font-mono">
              {t("stat4Title", "সহায়তা কেন্দ্র")}
            </span>
            <span className="font-body-sm text-body-sm text-secondary font-mono">
              {contact.primary_phone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionStatsBanner;
