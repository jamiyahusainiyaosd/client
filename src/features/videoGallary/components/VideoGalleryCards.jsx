import VideoThumbnail from "./VideoThumbnail";
import { Skeleton } from "../../../components/Skeleton";
import { useTranslation } from "../../../locales/i18n";

const VideoGalleryCards = ({
  videos = [],
  viewMode = "grid",
  onOpenVideoModal,
  onShare,
  isLoading = false
}) => {
  const { t, isRTL } = useTranslation("gallery");
  if (isLoading) {
    return (
      <div
        className={`grid gap-6 ${
          viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
        role="status"
        aria-label="ভিডিও লোড হচ্ছে"
      >
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs"
          >
            <Skeleton className="w-full aspect-video" rounded="rounded-none" />
            <div className="p-4 sm:p-5 space-y-2.5">
              <Skeleton className="h-5 w-4/5" rounded="rounded-md" />
              <Skeleton className="h-3.5 w-full" rounded="rounded-md" />
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <Skeleton className="h-4 w-28" rounded="rounded-md" />
                <Skeleton className="h-8 w-24" rounded="rounded-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-[#f1f3ff] text-primary flex items-center justify-center mx-auto mb-3 shadow-xs">
          <span className="material-symbols-outlined text-[30px]">videocam_off</span>
        </div>
        <h3 className="font-headline-sm text-lg font-bold text-slate-900">{t("noVideosFound", "কোনো ভিডিও পাওয়া যায়নি")}</h3>
        <p className="text-secondary text-sm mt-1">{t("selectOtherCategory", "অনুগ্রহ করে অন্য কোনো বিভাগ নির্বাচন করুন।")}</p>
      </div>
    );
  }

  return (
    <div
      className={`grid gap-6 ${
        viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
      }`}
      id="video-grid-container"
    >
      {videos.map((video) => {

        return (
          <div
            key={video.id}
            className="video-card group bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            data-cat={video.category}
          >
            {/* Video Preview Frame */}
            <div>
              <div 
                className="relative w-full aspect-video bg-slate-900 overflow-hidden flex items-center justify-center cursor-pointer"
                onClick={() => onOpenVideoModal(video)}
              >
                <VideoThumbnail
                  videoUrl={video.videoUrl}
                  poster={video.poster}
                  alt={video.alt || video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20 pointer-events-none"></div>

                {/* Top Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-primary font-label-sm text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-xs">
                  <span className="material-symbols-outlined text-[15px]">
                    {video.badgeIcon || "videocam"}
                  </span>
                  <span>{video.badgeText || t("videoBadge", "ভিডিও")}</span>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white font-label-sm text-xs px-2.5 py-1 rounded-md flex items-center gap-1 font-mono">
                  <span className="material-symbols-outlined text-[13px]">timer</span>
                  <span>{video.duration || t("videoBadge", "ভিডিও")}</span>
                </div>

                {/* Central Play Action Button */}
                <button
                  aria-label={t("playBtn", "প্লে করুন")}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-primary/95 transition-all cursor-pointer"
                  onClick={() => onOpenVideoModal(video)}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[30px] ml-0.5">play_arrow</span>
                </button>
              </div>

              {/* Card Body */}
              <div
                className="p-4 sm:p-5 cursor-pointer"
                onClick={() => onOpenVideoModal(video)}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-primary font-label-sm text-xs font-semibold">
                    {video.subBadge || t("archiveDefault", "জামিয়া হুসাইনিয়া আর্কাইভ")}
                  </span>
                </div>
                <h3 className="font-headline-sm text-base sm:text-lg font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2">
                  {video.title}
                </h3>
                {video.desc && (
                  <p className="font-body-sm text-xs sm:text-sm text-secondary mt-1.5 leading-relaxed line-clamp-2">
                    {video.desc}
                  </p>
                )}
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-secondary font-label-sm text-xs">
              <span className="flex items-center gap-1 text-slate-500 font-medium">
                <span className="material-symbols-outlined text-[15px] text-primary">location_on</span>
                {video.location || t("shaistaganj", "শায়েস্তাগঞ্জ")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  className="text-primary hover:underline flex items-center gap-1 cursor-pointer font-bold"
                  onClick={() => onOpenVideoModal(video)}
                  type="button"
                >
                  {t("watchVideo", "ভিডিও দেখুন")} <span className={`material-symbols-outlined text-[15px] ${isRTL ? "rotate-180" : ""}`}>arrow_forward</span>
                </button>
                <button
                  className="p-1 rounded text-slate-400 hover:text-primary transition-colors cursor-pointer"
                  onClick={() => onShare && onShare(video.title)}
                  title={t("shareBtn", "শেয়ার করুন")}
                  type="button"
                  aria-label={t("shareBtn", "শেয়ার করুন")}
                >
                  <span className="material-symbols-outlined text-[16px]">share</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VideoGalleryCards;
