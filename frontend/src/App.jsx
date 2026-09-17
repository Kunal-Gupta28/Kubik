import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AnalyticsProvider } from "./context/AnalyticsContext";
import Start from "./pages/Start";
import Home from "./pages/user/Home";
import UserLogin from "./pages/user/UserLogin";
import UserSignUp from "./pages/user/UserSignUp";
import UserLogout from "./pages/user/UserLogout";
import UserProtectorWrapper from "./pages/user/UserProtectWrapper";
import Riding from "./pages/user/Riding";

import RidePage from "./pages/RidePage";
import CategoriesPage from "./pages/CategoriesPage";
import DrivePage from "./pages/DrivePage";
import SafetyPage from "./pages/SafetyPage";
import ArchitecturePage from "./pages/ArchitecturePage";
import PrivacyPage from "./pages/PrivacyPage";
import AccessibilityPage from "./pages/AccessibilityPage";
import TermsPage from "./pages/TermsPage";

import ScrollToTop from "./components/ScrollToTop";
import CaptainLogin from "./pages/captain/CaptainLogin";
import CaptainSignUp from "./pages/captain/CaptainSignUp";
import CaptainProtectWrapper from "./pages/captain/captainProtectWrapper";
import CaptainHome from "./pages/captain/CaptainHome";
import CaptainRiding from "./pages/captain/CaptainRiding";
import CaptainLogout from "./pages/captain/CaptainLogout";
import { Toaster } from "react-hot-toast";
import UserProfile from "./components/UserProfile";
import CaptainProfile from "./components/CaptainProfile";
import NotFound from "./pages/NotFound";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";

import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ThemeProvider>
      <AnalyticsProvider>
        <ScrollToTop />
        <ErrorBoundary>
          <Routes>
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

          <Route path="*" element={<NotFound />} />
        </Routes>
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