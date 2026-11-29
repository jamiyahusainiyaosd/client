import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Main from "../layouts/Main";
import RouteErrorBoundary from "../components/RouteErrorBoundary";

const AboutPage = lazy(() => import("../pages/AboutPage"));
const AcademicDetailPage = lazy(() => import("../pages/AcademicDetailsPage"));
const AcademicsPage = lazy(() => import("../pages/AcademicsPage"));
const AdmissionPage = lazy(() => import("../pages/AdmissionPage"));
const ContactUs = lazy(() => import("../pages/ContactUs"));
const FinancialReportPage = lazy(() => import("../pages/FinancialReportPage"));
const Home = lazy(() => import("../pages/Home"));
const NoticeDetailsPage = lazy(() => import("../pages/NoticeDetailsPage"));
const NoticePage = lazy(() => import("../pages/NoticePage"));
const PhotoGalleryPage = lazy(() => import("../pages/photoGalleryPage"));
const ResultsDetailsPage = lazy(() => import("../pages/ResultsDetailsPage"));
const ResultsPage = lazy(() => import("../pages/ResultsPage"));
const TeachersPage = lazy(() => import("../pages/TeachersPage"));
const VideoGalleryPage = lazy(() => import("../pages/VideoGalleryPage"));
const FormerStudentsPage = lazy(() => import("../pages/FormerStudentsPage"));
const ExpatriateGrantsPage = lazy(() => import("../pages/ExpatriateGrantsPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));
const TopAchieversPage = lazy(() => import("../pages/TopAchieversPage"));
const BoardingPolicyPage = lazy(() => import("../pages/BoardingPolicyPage"));
const HolidayCalendarPage = lazy(() => import("../pages/HolidayCalendarPage"));
const ExamRoutinePage = lazy(() => import("../pages/ExamRoutinePage"));
const ClassRoutinePage = lazy(() => import("../pages/ClassRoutinePage"));
const CoCurricularPage = lazy(() => import("../pages/CoCurricularPage"));
const MealMenuPage = lazy(() => import("../pages/MealMenuPage"));

const PageFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

const withSuspense = (Component) => (
  <Suspense fallback={<PageFallback />}>
    <Component />
  </Suspense>
);

const appChildRoutes = [
  { index: true, element: withSuspense(Home) },
  { path: "about", element: withSuspense(AboutPage) },
  { path: "contact", element: withSuspense(ContactUs) },
  { path: "contact-us", element: withSuspense(ContactUs) },
  { path: "academic", element: withSuspense(AcademicsPage) },
  { path: "academics", element: withSuspense(AcademicsPage) },
  { path: "academic/:id", element: withSuspense(AcademicDetailPage) },
  { path: "teachers", element: withSuspense(TeachersPage) },
  { path: "admission", element: withSuspense(AdmissionPage) },
  { path: "admissions", element: withSuspense(AdmissionPage) },
  { path: "notice", element: withSuspense(NoticePage) },
  { path: "notices", element: withSuspense(NoticePage) },
  { path: "notice/:id", element: withSuspense(NoticeDetailsPage) },
  { path: "photo-gallery", element: withSuspense(PhotoGalleryPage) },
  { path: "video-gallery", element: withSuspense(VideoGalleryPage) },
  { path: "results", element: withSuspense(ResultsPage) },
  { path: "results/:id", element: withSuspense(ResultsDetailsPage) },
  { path: "top-achievers", element: withSuspense(TopAchieversPage) },
  { path: "best-students", element: withSuspense(TopAchieversPage) },
  { path: "financial-report", element: withSuspense(FinancialReportPage) },
  { path: "financial-reports", element: withSuspense(FinancialReportPage) },
  { path: "former-students", element: withSuspense(FormerStudentsPage) },
  { path: "expatriateGrant", element: withSuspense(ExpatriateGrantsPage) },
  { path: "expatriate-grants", element: withSuspense(ExpatriateGrantsPage) },
  { path: "donations", element: withSuspense(ExpatriateGrantsPage) },
  { path: "donors", element: withSuspense(ExpatriateGrantsPage) },
  { path: "boarding-rules", element: withSuspense(BoardingPolicyPage) },
  { path: "hostel-policy", element: withSuspense(BoardingPolicyPage) },
  { path: "holiday-calendar", element: withSuspense(HolidayCalendarPage) },
  { path: "holiday calendar", element: withSuspense(HolidayCalendarPage) },
  { path: "holidays", element: withSuspense(HolidayCalendarPage) },
  { path: "exam-routine", element: withSuspense(ExamRoutinePage) },
  { path: "exam routine", element: withSuspense(ExamRoutinePage) },
  { path: "exam-schedule", element: withSuspense(ExamRoutinePage) },
  { path: "class-routine", element: withSuspense(ClassRoutinePage) },
  { path: "class routine", element: withSuspense(ClassRoutinePage) },
  { path: "class-schedule", element: withSuspense(ClassRoutinePage) },
  { path: "co-curricular", element: withSuspense(CoCurricularPage) },
  { path: "co-curricular-activities", element: withSuspense(CoCurricularPage) },
  { path: "meal-menu", element: withSuspense(MealMenuPage) },
  { path: "residential-food-menu", element: withSuspense(MealMenuPage) },
  { path: "boarding-meal-routine", element: withSuspense(MealMenuPage) },
  { path: "*", element: withSuspense(NotFoundPage) },
];

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <RouteErrorBoundary />,
    children: appChildRoutes,
  },
  {
    path: "/ar",
    element: <Main />,
    errorElement: <RouteErrorBoundary />,
    children: appChildRoutes,
  },
  {
    path: "/en",
    element: <Main />,
    errorElement: <RouteErrorBoundary />,
    children: appChildRoutes,
  },
]);

export default Routes;
