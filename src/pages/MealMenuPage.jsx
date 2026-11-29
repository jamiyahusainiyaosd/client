import React from "react";
import { useQuery } from "@tanstack/react-query";
import PageTitle from "../utils/PageTitle";
import MealMenuHero from "../features/meal-menu/components/MealMenuHero";
import TodayMealHighlight from "../features/meal-menu/components/TodayMealHighlight";
import MealTimingCards from "../features/meal-menu/components/MealTimingCards";
import MealMenuTable from "../features/meal-menu/components/MealMenuTable";
import MealRulesList from "../features/meal-menu/components/MealRulesList";
import mealMenuService from "../features/meal-menu/services/mealMenu.services";
import { Skeleton } from "../components/Skeleton";
import { useTranslation } from "../locales/i18n";

const MealMenuPage = () => {
  const { t } = useTranslation("meal");
  const { data: mealMenus = [], isLoading: isMenusLoading } = useQuery({
    queryKey: ["mealMenus"],
    queryFn: mealMenuService.getMealMenus,
    staleTime: 1000 * 60 * 5,
  });

  const { data: mealTimings = [], isLoading: isTimingsLoading } = useQuery({
    queryKey: ["mealTimings"],
    queryFn: mealMenuService.getMealTimings,
    staleTime: 1000 * 60 * 5,
  });

  const { data: mealRules = [], isLoading: isRulesLoading } = useQuery({
    queryKey: ["mealRules"],
    queryFn: mealMenuService.getMealRules,
    staleTime: 1000 * 60 * 5,
  });

  const handlePrint = () => {
    window.print();
  };

  const isLoading = isMenusLoading || isTimingsLoading || isRulesLoading;

  return (
    <>
      <PageTitle title="আবাসিক শিক্ষার্থীদের দৈনিক খাবার তালিকা | জামিয়া হুসাইনিয়া মাদ্রাসা" />
      <main className="w-full pt-[132px] sm:pt-[100px] lg:pt-[106px] bg-[#f1f3ff] min-h-screen flex flex-col print:p-0 print:m-0 print:min-h-0 print:h-auto print:block print:bg-white">
        {/* Top Hero */}
        <div className="screen-only">
          <MealMenuHero onPrint={handlePrint} />
        </div>

        {/* Main Body */}
        <section className="w-full bg-white py-8 sm:py-12 flex-1 print:p-0 print:m-0 print:min-h-0 print:h-auto print:block print:bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 print:space-y-0 print:max-w-full print:p-0 print:m-0">
            {isLoading ? (
              <div className="space-y-8" role="status" aria-label="খাদ্য তালিকা লোড হচ্ছে">
                {/* Weekly Meal Cards Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="bg-[#f1f3ff] rounded-2xl border border-slate-200/80 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <Skeleton className="h-6 w-24" rounded="rounded-full" />
                        <Skeleton className="h-5 w-16" rounded="rounded-md" />
                      </div>
                      <div className="space-y-2 pt-2">
                        <Skeleton className="h-10 w-full" rounded="rounded-xl" />
                        <Skeleton className="h-10 w-full" rounded="rounded-xl" />
                        <Skeleton className="h-10 w-full" rounded="rounded-xl" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Timings & Rules Skeleton */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-[#f1f3ff] rounded-2xl border border-slate-200/80 p-5 space-y-3">
                    <Skeleton className="h-6 w-48" rounded="rounded-md" />
                    <Skeleton className="h-12 w-full" rounded="rounded-xl" />
                    <Skeleton className="h-12 w-full" rounded="rounded-xl" />
                    <Skeleton className="h-12 w-full" rounded="rounded-xl" />
                  </div>
                  <div className="bg-[#f1f3ff] rounded-2xl border border-slate-200/80 p-5 space-y-3">
                    <Skeleton className="h-6 w-48" rounded="rounded-md" />
                    <Skeleton className="h-10 w-full" rounded="rounded-xl" />
                    <Skeleton className="h-10 w-full" rounded="rounded-xl" />
                    <Skeleton className="h-10 w-full" rounded="rounded-xl" />
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* ========================================================================= */}
                {/* PRINT-ONLY OFFICIAL 1-PAGE MEAL MENU DOCUMENT                             */}
                {/* ========================================================================= */}
                <div className="print-only">
                  <div className="border-b-2 border-emerald-900 pb-2 mb-3 flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-black text-emerald-950">{t("printMadrasaName", "জামিয়া হুসাইনিয়া মাদরাসা")}</h1>
                      <p className="text-[11px] text-slate-600">{t("printMadrasaSub", "শায়েস্তাগঞ্জ, হবিগঞ্জ • দারুল ইতআম (লিল্লাহ বোর্ডিং ও পাকশালা)")}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-800 text-emerald-900 bg-emerald-50">
                        {t("printWeeklyMenu", "সাপ্তাহিক অনুমোদিত খাদ্য তালিকা")}
                      </span>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        {t("printSession", "শিক্ষাবর্ষ: ২০২৫ — ২০২৬ • ৭ দিনের আহার সূচি")}
                      </p>
                    </div>
                  </div>

                  <table className="w-full print-table text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-[8.5pt]">
                        <th className="py-1.5 px-3 w-28">{t("printDayCol", "বার / দিন")}</th>
                        <th className="py-1.5 px-3">{t("breakfast", "সকালের নাস্তা")}</th>
                        <th className="py-1.5 px-3">{t("lunch", "দুপুরের খাবার")}</th>
                        <th className="py-1.5 px-3">{t("dinner", "রাতের খাবার")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-300 text-[8pt]">
                      {mealMenus.map((day, idx) => (
                        <tr key={day.id || idx} className="print-avoid-break">
                          <td className="py-1.5 px-3 font-bold text-emerald-950 whitespace-nowrap">
                            {day.day_name || day.day}
                          </td>
                          <td className="py-1.5 px-3 text-slate-800">
                            {day.breakfast_menu || day.breakfast || "—"}
                          </td>
                          <td className="py-1.5 px-3 text-slate-800">
                            {day.lunch_menu || day.lunch || "—"}
                          </td>
                          <td className="py-1.5 px-3 text-slate-800">
                            {day.dinner_menu || day.dinner || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Official Signatures */}
                  <div className="mt-4 pt-3 border-t border-slate-300 flex justify-between items-end text-[8.5pt] text-slate-700 print-avoid-break">
                    <div className="text-center flex flex-col items-center">
                      <div className="h-10"></div>
                      <div className="w-32 border-t border-slate-500 mb-1"></div>
                      <p className="font-semibold text-slate-800">{t("printKitchenSup", "পাকশালা তত্ত্বাবধায়ক")}</p>
                      <p className="text-[7.5pt] text-slate-500">{t("printMessDir", "মেস পরিচালক")}</p>
                    </div>
                    <div className="text-center flex flex-col items-center">
                      <div className="h-10 flex items-end justify-center mb-0.5">
                        <img
                          src="/signature_transparent.webp"
                          alt={t("printMuhtamimSig", "মুহতামিমের স্বাক্ষর")}
                          className="h-9 w-auto object-contain"
                        />
                      </div>
                      <div className="w-32 border-t border-slate-500 mb-1"></div>
                      <p className="font-bold text-slate-900">{t("printMuhtamim", "মুহতামিম")}</p>
                      <p className="text-[7.5pt] text-slate-500">{t("printMadrasaName", "জামিয়া হুসাইনিয়া মাদরাসা")}</p>
                    </div>
                  </div>
                </div>

                {/* ========================================================================= */}
                {/* SCREEN-ONLY INTERACTIVE UI                                                */}
                {/* ========================================================================= */}
                <div className="screen-only space-y-10">
                  {/* 1. Today's Live Highlight Card */}
                  <TodayMealHighlight mealMenus={mealMenus} />

                  {/* 2. Serving Timing Cards */}
                  <MealTimingCards timings={mealTimings} />

                  {/* 3. 7 Days Authentic Meal Table */}
                  <MealMenuTable mealMenus={mealMenus} />

                  {/* 4. Dining Guidelines & Rules */}
                  <MealRulesList rules={mealRules} />
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default MealMenuPage;
