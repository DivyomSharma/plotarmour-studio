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
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScroll } from "@/components/SmoothScroll";

const Intern = lazy(() => import("./views/Intern"));
const Team = lazy(() => import("./views/Team"));
const Ventures = lazy(() => import("./views/Ventures"));
const VentureDetail = lazy(() => import("./views/VentureDetail"));
const Research = lazy(() => import("./views/Research"));
const Blueprints = lazy(() => import("./views/Blueprints"));
const Knowledge = lazy(() => import("./views/Knowledge"));
const Contact = lazy(() => import("./views/Contact"));
const Capabilities = lazy(() => import("./views/Capabilities"));
const About = lazy(() => import("./views/About"));
const VentureBuilding = lazy(() => import("./views/VentureBuilding"));
const Engineering = lazy(() => import("./views/Engineering"));
const DesignSystem = lazy(() => import("./views/DesignSystem"));
const Solutions = lazy(() => import("./views/Solutions"));
const Services = lazy(() => import("./views/Services"));
const Fellowship = lazy(() => import("./views/Fellowship"));
const FellowshipTracks = lazy(() => import("./views/FellowshipTracks"));
const Academy = lazy(() => import("./views/Academy"));
const Community = lazy(() => import("./views/Community"));
const Journal = lazy(() => import("./views/Journal"));
const Experiments = lazy(() => import("./views/Experiments"));

// Routes built for real are served explicitly; the rest fall back to scaffolds.
// Detail (:slug) routes stay scaffolded until their content type publishes.
const REAL_PATHS = new Set([
  "/ventures",
  "/ventures/:slug",
  "/research",
  "/blueprints",
  "/knowledge",
  "/capabilities",
  "/about",
  "/venture-building",
  "/engineering",
  "/design-system",
  "/solutions",
  "/services",
  "/fellowship",
  "/fellowship/tracks",
  "/academy",
  "/community",
  "/journal",
  "/experiments",
]);

const queryClient = new QueryClient();

const routeFallback = <div className="min-h-screen bg-surface-0" />;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SmoothScroll />
      <BrowserRouter>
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
          <Route path="/research" element={<Suspense fallback={routeFallback}><Research /></Suspense>} />
          <Route path="/blueprints" element={<Suspense fallback={routeFallback}><Blueprints /></Suspense>} />
          <Route path="/knowledge" element={<Suspense fallback={routeFallback}><Knowledge /></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={routeFallback}><Contact /></Suspense>} />
          <Route path="/capabilities" element={<Suspense fallback={routeFallback}><Capabilities /></Suspense>} />
          <Route path="/about" element={<Suspense fallback={routeFallback}><About /></Suspense>} />
          <Route path="/venture-building" element={<Suspense fallback={routeFallback}><VentureBuilding /></Suspense>} />
          <Route path="/engineering" element={<Suspense fallback={routeFallback}><Engineering /></Suspense>} />
          <Route path="/design-system" element={<Suspense fallback={routeFallback}><DesignSystem /></Suspense>} />
          <Route path="/solutions" element={<Suspense fallback={routeFallback}><Solutions /></Suspense>} />
          <Route path="/services" element={<Suspense fallback={routeFallback}><Services /></Suspense>} />
          <Route path="/fellowship" element={<Suspense fallback={routeFallback}><Fellowship /></Suspense>} />
          <Route path="/fellowship/tracks" element={<Suspense fallback={routeFallback}><FellowshipTracks /></Suspense>} />
          <Route path="/academy" element={<Suspense fallback={routeFallback}><Academy /></Suspense>} />
          <Route path="/community" element={<Suspense fallback={routeFallback}><Community /></Suspense>} />
          <Route path="/journal" element={<Suspense fallback={routeFallback}><Journal /></Suspense>} />
          <Route path="/experiments" element={<Suspense fallback={routeFallback}><Experiments /></Suspense>} />

          {/* Scaffolded IA — owned placeholders, never blank/404 */}
          {SCAFFOLD_ROUTES.filter((route) => !REAL_PATHS.has(route.path)).map((route) => (
            <Route key={route.path} path={route.path} element={<Placeholder route={route} />} />
          ))}

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CustomCursor />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
