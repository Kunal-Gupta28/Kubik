import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";

import RememberedRoutes from "../components/common/RememberedRoutes";
import RequireAuth from "./RequireAuth";
import RequireRide from "./RequireRide";
import Redirect from "./Redirect";
import NotFound from "../pages/NotFound";
import PageLoader from "../components/ui/PageLoader";

const AuthShell = lazy(() => import("./AuthShell"));

import Start from "../pages/marketing/Start";

const CategoriesPage    = lazy(() => import("../pages/marketing/CategoriesPage"));
const DrivePage         = lazy(() => import("../pages/marketing/DrivePage"));
const SafetyPage        = lazy(() => import("../pages/marketing/SafetyPage"));
const ArchitecturePage  = lazy(() => import("../pages/marketing/ArchitecturePage"));
const PrivacyPage       = lazy(() => import("../pages/legal/PrivacyPage"));
const AccessibilityPage = lazy(() => import("../pages/legal/AccessibilityPage"));
const TermsPage         = lazy(() => import("../pages/legal/TermsPage"));
const UserLogin         = lazy(() => import("../pages/auth/UserLogin"));
const UserSignUp        = lazy(() => import("../pages/auth/UserSignUp"));
const CaptainLogin      = lazy(() => import("../pages/auth/CaptainLogin"));
const CaptainSignUp     = lazy(() => import("../pages/auth/CaptainSignUp"));

const Home          = lazy(() => import("../pages/user/Home"));
const Riding        = lazy(() => import("../pages/user/Riding"));
const UserProfile   = lazy(() => import("../pages/user/UserProfile"));

const CaptainHome    = lazy(() => import("../pages/captain/CaptainHome"));
const CaptainRiding  = lazy(() => import("../pages/captain/CaptainRiding"));
const CaptainProfile = lazy(() => import("../pages/captain/CaptainProfile"));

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
};

const AppRoutes = () => (
  <RememberedRoutes>
    {/* Public */}
    <Route path="/" element={<Start />} />
    <Route path="/categories"   element={<Suspense fallback={<PageLoader />}><CategoriesPage /></Suspense>} />
    <Route path="/drive"        element={<Suspense fallback={<PageLoader />}><DrivePage /></Suspense>} />
    <Route path="/safety"       element={<Suspense fallback={<PageLoader />}><SafetyPage /></Suspense>} />
    <Route path="/architecture" element={<Suspense fallback={<PageLoader />}><ArchitecturePage /></Suspense>} />
    <Route path="/privacy"      element={<Suspense fallback={<PageLoader />}><PrivacyPage /></Suspense>} />
    <Route path="/accessibility" element={<Suspense fallback={<PageLoader />}><AccessibilityPage /></Suspense>} />
    <Route path="/terms"        element={<Suspense fallback={<PageLoader />}><TermsPage /></Suspense>} />

    {/* Sign in and sign up */}
    <Route path="/users/login"      element={<Suspense fallback={<PageLoader />}><UserLogin /></Suspense>} />
    <Route path="/users/register"   element={<Suspense fallback={<PageLoader />}><UserSignUp /></Suspense>} />
    <Route path="/captains/login"   element={<Suspense fallback={<PageLoader />}><CaptainLogin /></Suspense>} />
    <Route path="/captains/register" element={<Suspense fallback={<PageLoader />}><CaptainSignUp /></Suspense>} />

    {/* Rider + Captain — socket.io & RideContext only inside here */}
    <Route element={<AuthShell />}>
      {/* Rider only */}
      <Route element={<RequireAuth key="user" role="user" />}>
        <Route path="/home"          element={<Suspense fallback={<PageLoader />}><Home /></Suspense>} />
        <Route path="/users/profile" element={<Suspense fallback={<PageLoader />}><UserProfile /></Suspense>} />
        <Route element={<RequireRide home="/home" />}>
          <Route path="/users/riding" element={<Suspense fallback={<PageLoader />}><Riding /></Suspense>} />
        </Route>
      </Route>

      {/* Captain only */}
      <Route element={<RequireAuth key="captain" role="captain" />}>
        <Route path="/captains/home"    element={<Suspense fallback={<PageLoader />}><CaptainHome /></Suspense>} />
        <Route path="/captains/profile" element={<Suspense fallback={<PageLoader />}><CaptainProfile /></Suspense>} />
        <Route element={<RequireRide home="/captains/home" />}>
          <Route path="/captains/riding" element={<Suspense fallback={<PageLoader />}><CaptainRiding /></Suspense>} />
        </Route>
      </Route>
    </Route>

    {Object.entries(REDIRECTS).map(([from, to]) => (
      <Route key={from} path={from} element={<Redirect to={to} />} />
    ))}
    <Route path="*" element={<NotFound />} />
  </RememberedRoutes>
);

export default AppRoutes;
