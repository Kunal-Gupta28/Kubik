import { Route } from "react-router-dom";

import RememberedRoutes from "../components/common/RememberedRoutes";
import RequireAuth from "./RequireAuth";
import RequireRide from "./RequireRide";
import Redirect from "./Redirect";

import Start from "../pages/marketing/Start";
import RidePage from "../pages/marketing/RidePage";
import CategoriesPage from "../pages/marketing/CategoriesPage";
import DrivePage from "../pages/marketing/DrivePage";
import SafetyPage from "../pages/marketing/SafetyPage";
import ArchitecturePage from "../pages/marketing/ArchitecturePage";
import PrivacyPage from "../pages/legal/PrivacyPage";
import AccessibilityPage from "../pages/legal/AccessibilityPage";
import TermsPage from "../pages/legal/TermsPage";
import AnalyticsDashboard from "../pages/admin/AnalyticsDashboard";
import UserLogin from "../pages/auth/UserLogin";
import UserSignUp from "../pages/auth/UserSignUp";
import CaptainLogin from "../pages/auth/CaptainLogin";
import CaptainSignUp from "../pages/auth/CaptainSignUp";
import Home from "../pages/user/Home";
import Riding from "../pages/user/Riding";
import UserProfile from "../pages/user/UserProfile";
import CaptainHome from "../pages/captain/CaptainHome";
import CaptainRiding from "../pages/captain/CaptainRiding";
import CaptainProfile from "../pages/captain/CaptainProfile";
import NotFound from "../pages/NotFound";

// Old or alternative URLs -> the one real URL of that page
const REDIRECTS = {
  "/login": "/users/login",
  "/signup": "/users/register",
  "/register": "/users/register",
  "/users/signup": "/users/register",
  "/captain/login": "/captains/login",
  "/captain/signup": "/captains/register",
  "/captains/signup": "/captains/register",
  "/captain-home": "/captains/home",
  "/admin/dashboard": "/admin",
  "/analytics": "/admin",
};

const AppRoutes = () => (
  <RememberedRoutes>
    {/* Public */}
    <Route path="/" element={<Start />} />
    <Route path="/ride" element={<RidePage />} />
    <Route path="/categories" element={<CategoriesPage />} />
    <Route path="/drive" element={<DrivePage />} />
    <Route path="/safety" element={<SafetyPage />} />
    <Route path="/architecture" element={<ArchitecturePage />} />
    <Route path="/privacy" element={<PrivacyPage />} />
    <Route path="/accessibility" element={<AccessibilityPage />} />
    <Route path="/terms" element={<TermsPage />} />
    <Route path="/admin" element={<AnalyticsDashboard />} />

    {/* Sign in and sign up */}
    <Route path="/users/login" element={<UserLogin />} />
    <Route path="/users/register" element={<UserSignUp />} />
    <Route path="/captains/login" element={<CaptainLogin />} />
    <Route path="/captains/register" element={<CaptainSignUp />} />

    {/* Rider only. The keys make each role run its own sign in check */}
    <Route element={<RequireAuth key="user" role="user" />}>
      <Route path="/home" element={<Home />} />
      <Route path="/users/profile" element={<UserProfile />} />
      <Route element={<RequireRide home="/home" />}>
        <Route path="/users/riding" element={<Riding />} />
      </Route>
    </Route>

    {/* Captain only */}
    <Route element={<RequireAuth key="captain" role="captain" />}>
      <Route path="/captains/home" element={<CaptainHome />} />
      <Route path="/captains/profile" element={<CaptainProfile />} />
      <Route element={<RequireRide home="/captains/home" />}>
        <Route path="/captains/riding" element={<CaptainRiding />} />
      </Route>
    </Route>

    {Object.entries(REDIRECTS).map(([from, to]) => (
      <Route key={from} path={from} element={<Redirect to={to} />} />
    ))}
    <Route path="*" element={<NotFound />} />
  </RememberedRoutes>
);

export default AppRoutes;
