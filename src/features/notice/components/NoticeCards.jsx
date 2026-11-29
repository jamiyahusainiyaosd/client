import PropTypes from "prop-types";
import NoticeCard from "./NoticeCard";
import { Skeleton } from "../../../components/Skeleton";
import { useTranslation } from "../../../locales/i18n";

const NoticeCards = ({ notices = [], isLoading = false }) => {
  const { t } = useTranslation("notice");
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 my-6"
        role="status"
        aria-label="নোটিশ লোড হচ্ছে"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="site-card-alt flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3.5">
                <Skeleton className="w-11 h-11 sm:w-12 sm:h-12" rounded="rounded-xl" />
                <Skeleton className="h-6 w-20" rounded="rounded-lg" />
              </div>
              <Skeleton className="h-5 w-5/6 mb-2" rounded="rounded-md" />
              <Skeleton className="h-5 w-2/3 mb-3" rounded="rounded-md" />
              <Skeleton className="h-3.5 w-full mb-1.5" rounded="rounded-md" />
              <Skeleton className="h-3.5 w-4/5" rounded="rounded-md" />
            </div>
            <div className="mt-4 pt-3.5 border-t border-slate-200/70 flex items-center justify-between gap-2">
              <Skeleton className="h-4 w-24" rounded="rounded-md" />
              <Skeleton className="h-8 w-28" rounded="rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!notices || notices.length === 0) {
    return (
      <div
        className="text-center py-16 bg-[#f1f3ff] rounded-2xl border border-slate-200/80 p-6 my-6 shadow-xs"
        id="no-notices-msg"
      >
        <span className="material-symbols-outlined text-slate-400 text-[48px] mb-2">
          search_off
        </span>
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          {t("emptyTitle", "কোনো নোটিশ পাওয়া যায়নি")}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600">
          {t("emptyDesc", "ভিন্ন শব্দ লিখে পুনরায় অনুসন্ধান করুন অথবা ফিল্টার পরিবর্তন করুন।")}
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 my-6"
      id="notices-grid"
    >
      {notices.map((item) => (
        <NoticeCard key={item.id} notice={item} />
      ))}
    </div>
  );
};

NoticeCards.propTypes = {
  notices: PropTypes.arrayOf(PropTypes.object),
  isLoading: PropTypes.bool,
};

export default NoticeCards;
