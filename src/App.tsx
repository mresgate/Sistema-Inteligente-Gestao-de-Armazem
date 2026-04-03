import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import AuthFlow from "./components/auth/AuthFlow";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import MasterAdminRoute from "./components/auth/MasterAdminRoute";
import SettingsPage from "./pages/Settings";
import PoliticaCookies from "./pages/PoliticaCookies";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import TermosUtilizacao from "./pages/TermosUtilizacao";
import MasterAdmin from "./pages/admin/MasterAdmin";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                {/* Landing Page como página principal "/" */}
                <Route path="/" element={<Landing />} />
                {/* Dashboard protegido movido para "/dashboard" */}
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Index />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <SettingsPage />
                    </ProtectedRoute>
                  }
                />
                <Route 
                  path="/admin"
                  element={
                    <MasterAdminRoute>
                      <MasterAdmin />
                    </MasterAdminRoute>
                  }
                />
                <Route path="/auth" element={<AuthFlow />} />
                {/* Páginas de políticas */}
                <Route path="/politica-cookies" element={<PoliticaCookies />} />
                <Route path="/privacidade" element={<PoliticaPrivacidade />} />
                <Route path="/termos-utilizacao" element={<TermosUtilizacao />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
