import SmoothImage from "../../../components/SmoothImage";
import { useTranslation } from "../../../locales/i18n";

const FIRST_SLIDE_IMAGE = "/hero-banner-premium.svg";

const ImageSlider = () => {
  const { t, isRTL } = useTranslation("home");

  return (
    <section className="relative w-full pt-[106px] sm:pt-[98px] overflow-hidden bg-gradient-to-br from-[#021A14] via-[#06382C] to-[#0B5A45]">
      <div className="relative w-full h-[250px] sm:h-[310px] md:h-auto md:aspect-[3/1]">
        <SmoothImage
          src={FIRST_SLIDE_IMAGE}
          alt="জামিয়া হুসাইনিয়া মাদ্রাসা — মূল ক্যাম্পাস"
          loading="eager"
          containerClassName="h-full w-full"
          className="h-full w-full object-contain object-right-bottom md:object-cover md:object-center"
        />

        {/* Hero Content aligned inside max-w-7xl */}
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xs sm:max-w-xl md:max-w-2xl">
              {/* Ayah label */}
              <span className="inline-flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-amber-200 mb-2 sm:mb-4 drop-shadow-xs">
                <span className="h-px w-4 sm:w-6 bg-amber-300 flex-shrink-0" />
                {t("hero.quranLabel", "কুরআনুল কারীম")}
              </span>

              {/* Main Quote */}
              {isRTL ? (
                <h2 className="text-white font-bold text-xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug sm:leading-tight font-display drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                  ﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾
                </h2>
              ) : (
                <h2 className="text-white font-bold text-xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug sm:leading-tight font-display drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                  "হে আমার প্রতিপালক! <br className="hidden sm:inline" />
                  জ্ঞানে আমাকে <br className="hidden sm:inline" />
                  বৃদ্ধি দান করুন।"
                </h2>
              )}

              {/* Source */}
              <p className="mt-2 sm:mt-4 text-emerald-100/95 text-xs sm:text-sm font-semibold font-sans drop-shadow-xs">
                {t("hero.surahSource", "সূরা ত্বা-হা (سورة طه) · আয়াত ১১৪")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageSlider;