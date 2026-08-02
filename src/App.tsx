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

// Routes built for real are served explicitly; the rest fall back to scaffolds.
const REAL_PREFIXES = ["/ventures"];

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

          {/* Scaffolded IA — owned placeholders, never blank/404 */}
          {SCAFFOLD_ROUTES.filter(
            (route) => !REAL_PREFIXES.some((p) => route.path.startsWith(p))
          ).map((route) => (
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
