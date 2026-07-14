import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./views/Index";
import NotFound from "./views/NotFound";

const Intern = lazy(() => import("./views/Intern"));
const Team = lazy(() => import("./views/Team"));
const About = lazy(() => import("./views/About"));
const Research = lazy(() => import("./views/Research"));
const Blueprints = lazy(() => import("./views/Blueprints"));
const Ventures = lazy(() => import("./views/Ventures"));
const Experiments = lazy(() => import("./views/Experiments"));
const DesignSystem = lazy(() => import("./views/DesignSystem"));
const Engineering = lazy(() => import("./views/Engineering"));
const Media = lazy(() => import("./views/Media"));
const Journal = lazy(() => import("./views/Journal"));
const Careers = lazy(() => import("./views/Careers"));
const Contact = lazy(() => import("./views/Contact"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<Suspense fallback={null}><About /></Suspense>} />
          <Route path="/team" element={<Suspense fallback={null}><Team /></Suspense>} />
          <Route path="/intern" element={<Suspense fallback={null}><Intern /></Suspense>} />
          <Route path="/research" element={<Suspense fallback={null}><Research /></Suspense>} />
          <Route path="/blueprints" element={<Suspense fallback={null}><Blueprints /></Suspense>} />
          <Route path="/ventures" element={<Suspense fallback={null}><Ventures /></Suspense>} />
          <Route path="/projects" element={<Navigate to="/ventures" replace />} />
          <Route path="/experiments" element={<Suspense fallback={null}><Experiments /></Suspense>} />
          <Route path="/design-system" element={<Suspense fallback={null}><DesignSystem /></Suspense>} />
          <Route path="/engineering" element={<Suspense fallback={null}><Engineering /></Suspense>} />
          <Route path="/media" element={<Suspense fallback={null}><Media /></Suspense>} />
          <Route path="/journal" element={<Suspense fallback={null}><Journal /></Suspense>} />
          <Route path="/careers" element={<Suspense fallback={null}><Careers /></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={null}><Contact /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
