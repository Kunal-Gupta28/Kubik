import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../../context/CaptainContext";
import DarkModeToggle from "../../components/DarkModeToggle";
import KubikLogoIcon from "../../components/KubikLogoIcon";
import AuthLeftHero from "../../components/AuthLeftHero";
import { useTheme } from "../../context/ThemeContext";

const CaptainLogin = () => {
  const { setCaptain } = useContext(CaptainDataContext);
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleEmail = (e) => setEmail(e.target.value);
  const handlePassword = (e) => setPassword(e.target.value);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!emailRegex.test(email))
      newErrors.email = "Invalid email address.";

    if (!password) newErrors.password = "Password is required.";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/login`,
        { email, password }
      );

      if (response.status === 200) {
        setCaptain(response.data.captain);
        localStorage.setItem("token", response.data.token);
        navigate("/captains/home");
      }
    } catch (error) {
      console.error("Login failed:", error.response);
      if (error.response?.data?.message === "Invalid username or password") {
        setErrors({
          general: "Invalid email or password.",
        });
      } else {
        setErrors({ general: error.response?.data?.message || "Invalid credentials or network error." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail("demo.captain@kubik.com");
    setPassword("password123");
  };

  const handleDemoLogin = async (e) => {
    if (e) e.preventDefault();
    setEmail("demo.captain@kubik.com");
    setPassword("password123");
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/login`,
        { email: "demo.captain@kubik.com", password: "password123" }
      );

      if (response.status === 200) {
        setCaptain(response.data.captain);
        localStorage.setItem("token", response.data.token);
        navigate("/captains/home");
      }
    } catch (error) {
      console.error("Demo login failed:", error.response);
      setErrors({ general: "Demo login failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 font-sans transition-colors duration-300 relative overflow-x-hidden ${
      isDarkMode ? "bg-[#050507] text-zinc-100" : "bg-[#F8FAFC] text-zinc-900"
    }`}>
      {/* Top Floating Bar */}
      <div className="absolute top-5 left-5 right-5 z-50 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => navigate("/")}
          className={`pointer-events-auto px-3.5 py-1.5 rounded-xl border backdrop-blur-md transition-all flex items-center space-x-2 text-xs font-bold hover:scale-105 active:scale-95 shadow-sm ${
            isDarkMode
              ? "bg-zinc-900/90 border-zinc-800 text-zinc-200 hover:text-white"
              : "bg-white/90 border-slate-200 text-slate-700 hover:text-slate-900"
          }`}
        >
          <i className="ri-arrow-left-line text-sm text-amber-500"></i>
          <span>Home</span>
        </button>

        <div className="pointer-events-auto">
          <DarkModeToggle />
        </div>
      </div>

      {/* Left Hero */}
      <AuthLeftHero role="captain" onDemoLogin={handleDemoLogin} onFillDemo={handleFillDemo} />

      {/* Right Content Area */}
      <div className="w-full min-h-screen flex flex-col justify-center items-center p-4 sm:p-8 lg:p-12 relative z-10 overflow-y-auto">
        <div className="w-full max-w-md my-auto py-6">
          {/* Card Wrapper */}
          <div className={`w-full rounded-3xl p-6 sm:p-8 border transition-all ${
            isDarkMode
              ? "bg-[#0d0d12]/90 border-zinc-800/80 backdrop-blur-xl shadow-2xl"
              : "bg-white border-slate-200/90 shadow-[0_20px_60px_rgba(15,23,42,0.12)]"
          }`}>
            {/* Header Branding */}
            <div className="text-center mb-6">
              <div className="inline-flex justify-center p-3 rounded-2xl bg-amber-400 text-black font-extrabold shadow-md mb-3">
                <KubikLogoIcon size={28} />
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight mb-1">Captain Partner Portal</h1>
              <p className={`text-xs ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                Sign in to manage trip requests and track your daily earnings
              </p>
            </div>

            {/* Role Switcher */}
            <div className={`grid grid-cols-2 gap-1 p-1 rounded-2xl border mb-6 text-xs font-semibold ${
              isDarkMode ? "bg-[#14141b] border-zinc-800/90" : "bg-slate-100 border-slate-200"
            }`}>
              <button
                type="button"
                onClick={() => navigate("/users/login")}
                className={`py-2 rounded-xl transition-all cursor-pointer ${
                  isDarkMode ? "text-zinc-400 hover:text-zinc-200" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <i className="ri-taxi-line mr-1"></i> User / Rider
              </button>
              <button
                type="button"
                className={`py-2 rounded-xl transition-all cursor-pointer ${
                  isDarkMode ? "bg-amber-400 text-black font-extrabold shadow-sm" : "bg-amber-400 text-black shadow-sm font-extrabold"
                }`}
              >
                <i className="ri-steering-2-fill mr-1"></i> Captain Partner
              </button>
            </div>

            {/* Error Banner */}
            {errors.general && (
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-medium flex items-center space-x-2">
                <i className="ri-error-warning-line text-base shrink-0"></i>
                <span>{errors.general}</span>
              </div>
            )}

            <form onSubmit={formHandler} className="space-y-4">
              <div>
                <label htmlFor="email" className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                  isDarkMode ? "text-zinc-400" : "text-slate-500"
                }`}>
                  Captain Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleEmail}
                  placeholder="captain@kubik.com"
                  className={`w-full text-xs font-semibold py-2.5 px-3.5 rounded-xl border outline-none transition-all ${
                    errors.email
                      ? "border-red-500 bg-red-500/5"
                      : isDarkMode
                      ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
                      : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                  isDarkMode ? "text-zinc-400" : "text-slate-500"
                }`}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={handlePassword}
                    placeholder="••••••••"
                    className={`w-full text-xs font-semibold py-2.5 pl-3.5 pr-9 rounded-xl border outline-none transition-all ${
                      errors.password
                        ? "border-red-500 bg-red-500/5"
                        : isDarkMode
                        ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
                        : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 p-0.5"
                  >
                    <i className={showPassword ? "ri-eye-off-line text-sm" : "ri-eye-line text-sm"}></i>
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`group btn-shimmer w-full py-3.5 rounded-xl font-extrabold text-sm transition-all duration-300 mt-2 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer active:scale-[0.98] ${
                  loading
                    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    : "bg-amber-400 hover:bg-amber-300 text-black shadow-amber-400/20"
                }`}
              >
                <span>{loading ? "Signing in..." : "Start Driving"}</span>
                {!loading && (
                  <i className="ri-arrow-right-line text-base font-bold group-hover:translate-x-1.5 transition-transform duration-200"></i>
                )}
              </button>

            </form>

            {/* Footer Redirect Link */}
            <div className={`pt-5 mt-5 border-t text-center text-xs ${
              isDarkMode ? "border-zinc-800/80 text-zinc-400" : "border-slate-200 text-slate-500"
            }`}>
              <span>Want to drive with Kubik? </span>
              <Link
                to="/captains/register"
                className="font-extrabold text-amber-500 hover:underline"
              >
                Register as Captain
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainLogin;
