import PropTypes from "prop-types";

/**
 * Base Skeleton block with smooth shimmer effect.
 * Uses the `@keyframes shimmer` animation defined in `src/index.css`.
 */
export const Skeleton = ({ className = "", rounded = "rounded-lg" }) => {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-slate-200/75 ${rounded} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
};

Skeleton.propTypes = {
  className: PropTypes.string,
  rounded: PropTypes.string,
};

/**
 * Multi-line text skeleton with realistic trailing line width.
 */
export const SkeletonText = ({
  lines = 3,
  className = "",
  lineClassName = "h-3.5",
}) => {
  return (
    <div className={`space-y-2.5 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, idx) => {
        const isLast = idx === lines - 1 && lines > 1;
        return (
          <Skeleton
            key={idx}
            className={`${lineClassName} ${isLast ? "w-3/4" : "w-full"}`}
            rounded="rounded-md"
          />
        );
      })}
    </div>
  );
};

SkeletonText.propTypes = {
  lines: PropTypes.number,
  className: PropTypes.string,
  lineClassName: PropTypes.string,
};

/**
 * Detail page skeleton (breadcrumb + main article card + sidebar).
 */
export const SkeletonDetailPage = () => {
  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      role="status"
      aria-label="লোড হচ্ছে..."
    >
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2 mb-6">
        <Skeleton className="h-4 w-16" rounded="rounded-md" />
        <Skeleton className="h-3 w-3" rounded="rounded-full" />
        <Skeleton className="h-4 w-24" rounded="rounded-md" />
        <Skeleton className="h-3 w-3" rounded="rounded-full" />
        <Skeleton className="h-4 w-40" rounded="rounded-md" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-6 w-24" rounded="rounded-full" />
              <Skeleton className="h-6 w-32" rounded="rounded-full" />
            </div>
            <Skeleton className="h-8 w-4/5" rounded="rounded-lg" />
            <div className="flex flex-wrap gap-4 pt-2 pb-4 border-b border-slate-100">
              <Skeleton className="h-4 w-28" rounded="rounded-md" />
              <Skeleton className="h-4 w-32" rounded="rounded-md" />
              <Skeleton className="h-4 w-24" rounded="rounded-md" />
            </div>
            <SkeletonText lines={5} />
            <Skeleton className="h-64 w-full" rounded="rounded-xl" />
            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              <Skeleton className="h-10 w-36" rounded="rounded-xl" />
              <Skeleton className="h-10 w-32" rounded="rounded-xl" />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
            <Skeleton className="h-5 w-40" rounded="rounded-md" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2"
                >
                  <Skeleton className="h-4 w-full" rounded="rounded-md" />
                  <Skeleton className="h-3 w-24" rounded="rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
