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

// Routes built for real are served explicitly; the rest fall back to scaffolds.
// Detail (:slug) routes stay scaffolded until their content type publishes.
const REAL_PATHS = new Set([
  "/ventures",
  "/ventures/:slug",
  "/research",
  "/blueprints",
  "/knowledge",
  "/capabilities",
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
