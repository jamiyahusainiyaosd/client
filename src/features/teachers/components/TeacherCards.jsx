import PropTypes from "prop-types";
import TeacherCard from "./TeacherCard";
import { Skeleton } from "../../../components/Skeleton";
import { useTranslation } from "../../../locales/i18n";

const TeacherCards = ({ teachers = [], isLoading = false }) => {
  const { t } = useTranslation("teachers");
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 my-6"
        role="status"
        aria-label="শিক্ষকমণ্ডলীর তথ্য লোড হচ্ছে"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="site-card-alt flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center gap-4">
              <Skeleton className="w-16 h-16 shrink-0" rounded="rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-36" rounded="rounded-md" />
                <Skeleton className="h-3.5 w-24" rounded="rounded-md" />
                <Skeleton className="h-5 w-20" rounded="rounded-full" />
              </div>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200/70">
              <Skeleton className="h-3.5 w-full" rounded="rounded-md" />
              <Skeleton className="h-3.5 w-3/4" rounded="rounded-md" />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
              <Skeleton className="h-4 w-24" rounded="rounded-md" />
              <Skeleton className="h-8 w-24" rounded="rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!teachers || teachers.length === 0) {
    return (
      <div
        className="text-center py-16 bg-[#f1f3ff] rounded-2xl border border-slate-200/80 p-6 my-6 shadow-xs"
        id="no-teachers-msg"
      >
        <span className="material-symbols-outlined text-slate-400 text-[48px] mb-2">
          person_search
        </span>
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          {t("emptyTitle", "কোনো শিক্ষকের তথ্য পাওয়া যায়নি")}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600">
          {t("emptyDesc", "অনুগ্রহ করে সঠিক নাম বা পদবি দিয়ে পুনরায় অনুসন্ধান করুন।")}
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 my-6"
      id="teachers-grid"
    >
      {teachers.map((item) => (
        <TeacherCard key={item.id} teacher={item} />
      ))}
    </div>
  );
};

TeacherCards.propTypes = {
  teachers: PropTypes.arrayOf(PropTypes.object),
  isLoading: PropTypes.bool,
};

export default TeacherCards;
