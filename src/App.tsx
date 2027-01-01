import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./views/Index";
import NotFound from "./views/NotFound";
import Placeholder from "./views/Placeholder";
import { SCAFFOLD_ROUTES } from "./content/routes";
import { FloatingContact } from "@/components/FloatingContact";
import { ScrollToTop } from "@/components/ScrollToTop";
import { AuthProvider } from "@/auth/AuthContext";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { AdminAuthProvider } from "@/auth/AdminAuthContext";
import { RequireAdmin } from "@/components/admin/RequireAdmin";

const Intern = lazy(() => import("./views/Intern"));
const InternApply = lazy(() => import("./views/InternApply"));
const InternRoleDetail = lazy(() => import("./views/InternRoleDetail"));
const Team = lazy(() => import("./views/Team"));
const Ventures = lazy(() => import("./views/Ventures"));
const VentureDetail = lazy(() => import("./views/VentureDetail"));
const Privacy = lazy(() => import("./views/Privacy"));
const Contact = lazy(() => import("./views/Contact"));
const Plotter = lazy(() => import("./views/Plotter"));
const Store = lazy(() => import("./views/Store"));
const LaunchAStore = lazy(() => import("./views/LaunchAStore"));
const Capabilities = lazy(() => import("./views/Capabilities"));
const About = lazy(() => import("./views/About"));
const VentureBuilding = lazy(() => import("./views/VentureBuilding"));
const Engineering = lazy(() => import("./views/Engineering"));
const DesignSystem = lazy(() => import("./views/DesignSystem"));
const Solutions = lazy(() => import("./views/Solutions"));
const Services = lazy(() => import("./views/Services"));
const ServiceDepartment = lazy(() => import("./views/ServiceDepartment"));
const Industries = lazy(() => import("./views/Industries"));
const Partnerships = lazy(() => import("./views/Partnerships"));
const PartnerIndustry = lazy(() => import("./views/PartnerIndustry"));
const Fellowship = lazy(() => import("./views/Fellowship"));
const FellowshipTracks = lazy(() => import("./views/FellowshipTracks"));
const Journal = lazy(() => import("./views/Journal"));
const JournalPost = lazy(() => import("./views/JournalPost"));
const Experiments = lazy(() => import("./views/Experiments"));
const InternshipAgreement = lazy(() => import("./views/InternshipAgreement"));
const Work = lazy(() => import("./views/Work"));
const WorkPro1st = lazy(() => import("./views/WorkPro1st"));
const WorkVeda = lazy(() => import("./views/WorkVeda"));
const HandbookPm = lazy(() => import("./views/HandbookPm"));
const HandbookOutreach = lazy(() => import("./views/HandbookOutreach"));

// Authenticated (demo) surfaces
const Auth = lazy(() => import("./views/Auth"));
const DashboardHome = lazy(() => import("./views/dashboard/DashboardHome"));
const DashboardProjects = lazy(() => import("./views/dashboard/DashboardProjects"));
const DashboardTasks = lazy(() => import("./views/dashboard/DashboardTasks"));
const DashboardLearning = lazy(() => import("./views/dashboard/DashboardLearning"));
const DashboardCertificates = lazy(() => import("./views/dashboard/DashboardCertificates"));
const DashboardSettings = lazy(() => import("./views/dashboard/DashboardSettings"));
// Real admin console — live Supabase data behind real auth.
const AdminLogin = lazy(() => import("./views/admin/AdminLogin"));
const AdminHome = lazy(() => import("./views/admin/AdminHome"));
const AdminApplications = lazy(() => import("./views/admin/AdminApplications"));
const AdminAgreements = lazy(() => import("./views/admin/AdminAgreements"));
const AdminCompletions = lazy(() => import("./views/admin/AdminCompletions"));
const AdminWaitlist = lazy(() => import("./views/admin/AdminWaitlist"));
const AdminContact = lazy(() => import("./views/admin/AdminContact"));
const AdminSubscribers = lazy(() => import("./views/admin/AdminSubscribers"));

// Routes built for real are served explicitly; the rest fall back to scaffolds.
// Detail (:slug) routes stay scaffolded until their content type publishes.
const REAL_PATHS = new Set([
  "/ventures",
  "/ventures/:slug",
  "/capabilities",
  "/about",
  "/venture-building",
  "/engineering",
  "/design-system",
  "/solutions",
  "/services",
  "/fellowship",
  "/fellowship/tracks",
  "/journal",
  "/journal/:slug",
  "/experiments",
  "/intern/agreement",
  "/intern/apply",
  "/intern/:role",
  "/work",
  "/work/:slug",
]);

const queryClient = new QueryClient();

const routeFallback = <div className="min-h-screen bg-surface-0" />;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />

          {/* Real routes */}
          <Route
            path="/intern"
            element={
              <Suspense fallback={routeFallback}>
                <Intern />
              </Suspense>
            }
          />
          <Route path="/internship" element={<Navigate to="/intern" replace />} />
          <Route
            path="/team"
            element={
              <Suspense fallback={routeFallback}>
                <Team />
              </Suspense>
            }
          />

          {/* Ventures — built for real from the content model */}
          <Route
            path="/ventures"
            element={
              <Suspense fallback={routeFallback}>
                <Ventures />
              </Suspense>
            }
          />
          <Route
            path="/ventures/:slug"
            element={
              <Suspense fallback={routeFallback}>
                <VentureDetail />
              </Suspense>
            }
          />
          <Route path="/ventures/candor" element={<NotFound />} />
          <Route path="/ventures/neki" element={<NotFound />} />
          <Route path="/privacy" element={<Suspense fallback={routeFallback}><Privacy /></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={routeFallback}><Contact /></Suspense>} />
          <Route path="/plotter" element={<Suspense fallback={routeFallback}><Plotter /></Suspense>} />
          <Route path="/plotter/support" element={<Suspense fallback={routeFallback}><Plotter /></Suspense>} />
          <Route path="/plotter/privacy" element={<Suspense fallback={routeFallback}><Plotter /></Suspense>} />
          <Route path="/plotter/terms" element={<Suspense fallback={routeFallback}><Plotter /></Suspense>} />
          <Route path="/store" element={<Suspense fallback={routeFallback}><Store /></Suspense>} />
          <Route path="/launch-a-store" element={<Suspense fallback={routeFallback}><LaunchAStore /></Suspense>} />
          <Route path="/capabilities" element={<Suspense fallback={routeFallback}><Capabilities /></Suspense>} />
          <Route path="/about" element={<Suspense fallback={routeFallback}><About /></Suspense>} />
          <Route path="/venture-building" element={<Suspense fallback={routeFallback}><VentureBuilding /></Suspense>} />
          <Route path="/engineering" element={<Suspense fallback={routeFallback}><Engineering /></Suspense>} />
          <Route path="/design-system" element={<Suspense fallback={routeFallback}><DesignSystem /></Suspense>} />
          <Route path="/solutions" element={<Suspense fallback={routeFallback}><Solutions /></Suspense>} />
          <Route path="/services" element={<Suspense fallback={routeFallback}><Services /></Suspense>} />
          <Route path="/services/:slug" element={<Suspense fallback={routeFallback}><ServiceDepartment /></Suspense>} />
          <Route path="/industries" element={<Suspense fallback={routeFallback}><Industries /></Suspense>} />
          <Route path="/partnerships" element={<Suspense fallback={routeFallback}><Partnerships /></Suspense>} />
          <Route path="/partnerships/:slug" element={<Suspense fallback={routeFallback}><PartnerIndustry /></Suspense>} />
          <Route path="/fellowship" element={<Suspense fallback={routeFallback}><Fellowship /></Suspense>} />
          <Route path="/fellowship/tracks" element={<Suspense fallback={routeFallback}><FellowshipTracks /></Suspense>} />
          <Route path="/journal" element={<Suspense fallback={routeFallback}><Journal /></Suspense>} />
          <Route path="/journal/:slug" element={<Suspense fallback={routeFallback}><JournalPost /></Suspense>} />
          <Route path="/experiments" element={<Suspense fallback={routeFallback}><Experiments /></Suspense>} />
          <Route path="/intern/agreement" element={<Suspense fallback={routeFallback}><InternshipAgreement /></Suspense>} />
          <Route path="/intern/apply" element={<Suspense fallback={routeFallback}><InternApply /></Suspense>} />
          <Route path="/intern/:role" element={<Suspense fallback={routeFallback}><InternRoleDetail /></Suspense>} />
          <Route path="/work" element={<Suspense fallback={routeFallback}><Work /></Suspense>} />
          <Route path="/work/pro1st" element={<Suspense fallback={routeFallback}><WorkPro1st /></Suspense>} />
          <Route path="/work/veda" element={<Suspense fallback={routeFallback}><WorkVeda /></Suspense>} />
          <Route path="/work/:slug" element={<Placeholder route={{ path: "/work/:slug", title: "Project · PlotArmour Studio", purpose: "Case study placeholder.", description: "Case study." }} />} />
          <Route path="/handbook-outreach" element={<Suspense fallback={routeFallback}><HandbookOutreach /></Suspense>} />
          <Route path="/handbook-pm" element={<Suspense fallback={routeFallback}><HandbookPm /></Suspense>} />

          {/* Authenticated (demo) surfaces */}
          <Route path="/auth" element={<Suspense fallback={routeFallback}><Auth /></Suspense>} />
          <Route path="/dashboard" element={<Suspense fallback={routeFallback}><RequireAuth><DashboardHome /></RequireAuth></Suspense>} />
          <Route path="/dashboard/projects" element={<Suspense fallback={routeFallback}><RequireAuth><DashboardProjects /></RequireAuth></Suspense>} />
          <Route path="/dashboard/tasks" element={<Suspense fallback={routeFallback}><RequireAuth><DashboardTasks /></RequireAuth></Suspense>} />
          <Route path="/dashboard/learning" element={<Suspense fallback={routeFallback}><RequireAuth><DashboardLearning /></RequireAuth></Suspense>} />
          <Route path="/dashboard/certificates" element={<Suspense fallback={routeFallback}><RequireAuth><DashboardCertificates /></RequireAuth></Suspense>} />
          <Route path="/dashboard/settings" element={<Suspense fallback={routeFallback}><RequireAuth><DashboardSettings /></RequireAuth></Suspense>} />
          {/* Admin console — real Supabase auth (AdminAuthProvider) + RequireAdmin guard */}
          <Route path="/admin/login" element={<Suspense fallback={routeFallback}><AdminAuthProvider><AdminLogin /></AdminAuthProvider></Suspense>} />
          <Route path="/admin" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminHome /></RequireAdmin></AdminAuthProvider></Suspense>} />
          <Route path="/admin/applications" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminApplications /></RequireAdmin></AdminAuthProvider></Suspense>} />
          <Route path="/admin/agreements" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminAgreements /></RequireAdmin></AdminAuthProvider></Suspense>} />
          <Route path="/admin/completions" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminCompletions /></RequireAdmin></AdminAuthProvider></Suspense>} />
          <Route path="/admin/waitlist" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminWaitlist /></RequireAdmin></AdminAuthProvider></Suspense>} />
          <Route path="/admin/contact" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminContact /></RequireAdmin></AdminAuthProvider></Suspense>} />
          <Route path="/admin/subscribers" element={<Suspense fallback={routeFallback}><AdminAuthProvider><RequireAdmin><AdminSubscribers /></RequireAdmin></AdminAuthProvider></Suspense>} />

          {/* Scaffolded IA — owned placeholders, never blank/404 */}
          {SCAFFOLD_ROUTES.filter((route) => !REAL_PATHS.has(route.path)).map((route) => (
            <Route key={route.path} path={route.path} element={<Placeholder route={route} />} />
          ))}

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <FloatingContact />
      </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
