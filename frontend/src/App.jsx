import { Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AnalyticsProvider } from "./context/AnalyticsContext";
import Start from "./pages/marketing/Start";
import Home from "./pages/user/Home";
import UserLogin from "./pages/auth/UserLogin";
import UserSignUp from "./pages/auth/UserSignUp";
import UserLogout from "./pages/auth/UserLogout";
import UserProtectorWrapper from "./routes/UserProtectWrapper";
import Riding from "./pages/user/Riding";

import RidePage from "./pages/marketing/RidePage";
import CategoriesPage from "./pages/marketing/CategoriesPage";
import DrivePage from "./pages/marketing/DrivePage";
import SafetyPage from "./pages/marketing/SafetyPage";
import ArchitecturePage from "./pages/marketing/ArchitecturePage";
import PrivacyPage from "./pages/legal/PrivacyPage";
import AccessibilityPage from "./pages/legal/AccessibilityPage";
import TermsPage from "./pages/legal/TermsPage";

import ScrollToTop from "./components/layout/ScrollToTop";
import CaptainLogin from "./pages/auth/CaptainLogin";
import CaptainSignUp from "./pages/auth/CaptainSignUp";
import CaptainProtectWrapper from "./routes/CaptainProtectWrapper";
import CaptainHome from "./pages/captain/CaptainHome";
import CaptainRiding from "./pages/captain/CaptainRiding";
import CaptainLogout from "./pages/auth/CaptainLogout";
import { Toaster } from "react-hot-toast";
import UserProfile from "./pages/user/UserProfile";
import CaptainProfile from "./pages/captain/CaptainProfile";
import NotFound from "./pages/NotFound";
import AnalyticsDashboard from "./pages/admin/AnalyticsDashboard";

import ErrorBoundary from "./components/common/ErrorBoundary";

import RememberedRoutes from "./components/common/RememberedRoutes";

function App() {
  return (
    <ThemeProvider>
      <AnalyticsProvider>
        <ScrollToTop />
        <ErrorBoundary>
          <RememberedRoutes>
          <Route path="/" element={<Start />} />
          <Route path="/ride" element={<RidePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/drive" element={<DrivePage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/admin/dashboard" element={<AnalyticsDashboard />} />
          <Route path="/admin" element={<AnalyticsDashboard />} />
          <Route path="/analytics" element={<AnalyticsDashboard />} />

          <Route path="/login" element={<UserLogin />} />
          <Route path="/signup" element={<UserSignUp />} />
          <Route path="/register" element={<UserSignUp />} />
          <Route path="/users/register" element={<UserSignUp />} />
          <Route path="/users/signup" element={<UserSignUp />} />
          <Route path="/users/login" element={<UserLogin />} />
          
          <Route
            path="/home"
            element={
              <UserProtectorWrapper>
                <Home />
              </UserProtectorWrapper>
            }
          />
          <Route
            path="/users/profile"
            element={
              <UserProtectorWrapper>
                <UserProfile />
              </UserProtectorWrapper>
            }
          />
          <Route
            path="/users/riding"
            element={
              <UserProtectorWrapper>
                <Riding />
              </UserProtectorWrapper>
            }
          />
          <Route
            path="/users/logout"
            element={
              <UserProtectorWrapper>
                <UserLogout />
              </UserProtectorWrapper>
            }
          />

          <Route path="/captains/login" element={<CaptainLogin />} />
          <Route path="/captain/login" element={<CaptainLogin />} />
          <Route path="/captains/register" element={<CaptainSignUp />} />
          <Route path="/captains/signup" element={<CaptainSignUp />} />
          <Route path="/captain/signup" element={<CaptainSignUp />} />
          
          <Route
            path="/captains/home"
            element={
              <CaptainProtectWrapper>
                <CaptainHome />
              </CaptainProtectWrapper>
            }
          />
          <Route
            path="/captains/profile"
            element={
              <CaptainProtectWrapper>
                <CaptainProfile />
              </CaptainProtectWrapper>
            }
          />
          <Route
            path="/captains/riding"
            element={
              <CaptainProtectWrapper>
                <CaptainRiding />
              </CaptainProtectWrapper>
            }
          />
          <Route
            path="/captains/logout"
            element={
              <CaptainProtectWrapper>
                <CaptainLogout />
              </CaptainProtectWrapper>
            }
          />

          <Route path="/captain-home" element={<Navigate to="/captains/home" replace />} />
          <Route path="*" element={<NotFound />} />
        </RememberedRoutes>
        </ErrorBoundary>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000, // Reduced duration for better UX
            style: {
              background: "#333",
              color: "#fff",
            },
            success: {
              theme: {
                primary: "#4aed88",
              },
            },
            error: {
              theme: {
                primary: "#ff4b4b",
              },
            },
          }}
        />
      </AnalyticsProvider>
    </ThemeProvider>
  );
}

export default App;