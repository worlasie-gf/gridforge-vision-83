import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import HowItWorksPage from "./pages/HowItWorksPage";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import DemandFlexibility from "./pages/DemandFlexibility";
import Login from "./pages/Login";
import ConnectPge from "./pages/ConnectPge";
import PgeCallback from "./pages/PgeCallback";
import AdminDataConnections from "./pages/AdminDataConnections";
import { AuthProvider } from "./lib/auth-context";
import { RequireAuth, RequireAdmin } from "./components/RouteGuards";
import PgeSampleConnect from "./pages/PgeSampleConnect";
import PgeSampleScope from "./pages/PgeSampleScope";
import PgeSampleCallback from "./pages/PgeSampleCallback";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";
import { ConsentShell } from "./components/CookieBanner";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <ConsentShell>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/demo" element={<HowItWorksPage />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/demand-flexibility" element={<DemandFlexibility />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/security" element={<Security />} />

              {/* Private operational routes — not linked from public navigation */}
              <Route path="/login" element={<Login />} />
              {/* Isolated sample registration pages; no live PG&E API calls. */}
              <Route path="/pge/connect" element={<PgeSampleConnect />} />
              <Route path="/pge/scope" element={<PgeSampleScope />} />
              <Route path="/pge/oauth/callback" element={<PgeSampleCallback />} />
              {/* Publicly reachable so PG&E-initiated authorization can land here.
                  The page shows no customer data before authentication. */}
              <Route path="/connect/pge" element={<ConnectPge />} />

              <Route
                path="/oauth/pge/callback"
                element={
                  <RequireAuth>
                    <PgeCallback />
                  </RequireAuth>
                }
              />
              <Route
                path="/admin/data-connections"
                element={
                  <RequireAdmin>
                    <AdminDataConnections />
                  </RequireAdmin>
                }
              />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ConsentShell>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
