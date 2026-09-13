import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../../context/UserContext";
import DarkModeToggle from "../../components/DarkModeToggle";
import KubikLogoIcon from "../../components/KubikLogoIcon";
import AuthLeftHero from "../../components/AuthLeftHero";
import { useTheme } from "../../context/ThemeContext";

const UserSignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);
  const { isDarkMode } = useTheme();

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName.trim()) newErrors.firstName = "First name is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email address.";

    if (!password) newErrors.password = "Password is required.";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formHandler = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const newUserData = {
      fullname: { firstname: firstName, lastname },
      email,
      password,
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/register`,
        newUserData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 201) {
        const data = response.data;
        setUser(data.user);
        localStorage.setItem("token", data.token);
        navigate("/home");
      }
    } catch (error) {
      console.error("Registration error:", error.response?.data || error);
      if (error.response?.data?.message === "User already exists") {
        setErrors({ email: "An account with this email already exists." });
      } else {
        setErrors({ general: "Registration failed. Please try again later." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen w-full max-w-full grid grid-cols-1 lg:grid-cols-2 font-sans transition-colors duration-300 relative overflow-x-hidden ${
      isDarkMode ? "bg-[#050505] text-white" : "bg-[#F8FAFC] text-[#0F172A]"
    }`}>
      {/* Top Floating Control Bar */}
      <div className="absolute top-5 left-5 right-5 z-50 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => navigate("/")}
          className={`pointer-events-auto px-4 py-2 rounded-2xl border backdrop-blur-xl transition-all flex items-center space-x-2 text-xs font-extrabold hover:scale-105 active:scale-95 shadow-md cursor-pointer ${
            isDarkMode
              ? "bg-[#121212]/90 border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700"
              : "bg-white/90 border-slate-200 text-slate-700 hover:text-[#0F172A] shadow-slate-200/50"
          }`}
        >
          <i className="ri-arrow-left-line text-sm text-[#06C167]"></i>
          <span>Back to Home</span>
        </button>

        <div className="pointer-events-auto">
          <DarkModeToggle />
        </div>
      </div>

      {/* Left Hero Feature Showcase Column */}
      <AuthLeftHero />

      {/* Right Form Container */}
      <div className="w-full min-h-screen flex flex-col justify-center items-center p-4 sm:p-8 lg:p-12 relative z-10 overflow-y-auto overflow-x-hidden max-w-full">
        <div className="w-full max-w-md my-auto py-8">
          {/* Card Outer Glow Ring Wrapper */}
          <div className="p-[1px] rounded-[2.2rem] bg-gradient-to-b from-emerald-500/30 via-white/10 to-transparent shadow-2xl">
            <div className={`w-full rounded-[2.1rem] p-6 sm:p-8 transition-all duration-300 backdrop-blur-2xl ${
              isDarkMode
                ? "bg-[#0D0D11]/90 text-white"
                : "bg-white/95 text-[#0F172A] shadow-xl"
            }`}>
              
              {/* Header Branding */}
              <div className="text-center mb-6">
                <div className="flex justify-center mb-3">
                  <div className={`p-3 rounded-2xl border transition-all duration-300 ${
                    isDarkMode ? "bg-zinc-900/90 border-zinc-800 text-[#06C167]" : "bg-[#0F172A] text-white border-[#0F172A] shadow-md"
                  }`}>
                    <KubikLogoIcon size={34} />
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-1">
                  Create Account
                </h2>
                <p className={`text-xs sm:text-sm font-medium ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                  Sign up to start booking rides instantly
                </p>
              </div>

              {/* Ultra-Smooth Role Selection Pills */}
              <div className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl border mb-6 ${
                isDarkMode ? "bg-[#16161D] border-zinc-800" : "bg-slate-100 border-slate-200"
              }`}>
                <button
                  type="button"
                  className="py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center space-x-2 bg-zinc-800 text-white shadow-lg border border-zinc-700 dark:bg-zinc-800 cursor-pointer"
                >
                  <i className="ri-user-3-line text-sm text-[#06C167]"></i>
                  <span>User / Rider</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/captains/register")}
                  className={`py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                    isDarkMode ? "text-zinc-400 hover:text-zinc-200" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <i className="ri-steering-2-line text-sm"></i>
                  <span>Captain Partner</span>
                </button>
              </div>

              {/* Error Banner */}
              {errors.general && (
                <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 text-xs font-semibold flex items-center space-x-2">
                  <i className="ri-error-warning-fill text-base shrink-0"></i>
                  <span>{errors.general}</span>
                </div>
              )}

              <form onSubmit={formHandler} className="space-y-4">
                {/* Full Name Fields */}
                <div>
                  <label className={`block mb-1.5 text-[11px] font-extrabold uppercase tracking-wider ${
                    isDarkMode ? "text-zinc-400" : "text-slate-500"
                  }`}>
                    Full Name
                  </label>
                  <div className="flex space-x-2.5">
                    <div className="flex-1 relative">
                      <i className="ri-user-fill absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                      <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className={`w-full text-xs sm:text-sm font-semibold py-3 pl-10 pr-3 rounded-xl border focus:outline-none transition-all ${
                          errors.firstName
                            ? "border-red-500 bg-red-500/5 focus:ring-2 focus:ring-red-500/30"
                            : isDarkMode
                            ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167] focus:ring-2 focus:ring-[#06C167]/30"
                            : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white focus:ring-2 focus:ring-[#06C167]/20 shadow-inner"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Last Name"
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                        className={`w-full text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl border focus:outline-none transition-all ${
                          isDarkMode
                            ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167] focus:ring-2 focus:ring-[#06C167]/30"
                            : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white focus:ring-2 focus:ring-[#06C167]/20 shadow-inner"
                        }`}
                      />
                    </div>
                  </div>
                  {errors.firstName && (
                    <p className="mt-1 text-xs font-semibold text-red-500 flex items-center space-x-1">
                      <i className="ri-error-warning-line text-xs"></i>
                      <span>{errors.firstName}</span>
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className={`block mb-1.5 text-[11px] font-extrabold uppercase tracking-wider ${
                    isDarkMode ? "text-zinc-400" : "text-slate-500"
                  }`}>
                    Email Address
                  </label>
                  <div className="relative">
                    <i className="ri-mail-fill absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={`w-full text-xs sm:text-sm font-semibold py-3 pl-10 pr-4 rounded-xl border focus:outline-none transition-all ${
                        errors.email
                          ? "border-red-500 bg-red-500/5 focus:ring-2 focus:ring-red-500/30"
                          : isDarkMode
                          ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167] focus:ring-2 focus:ring-[#06C167]/30"
                          : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white focus:ring-2 focus:ring-[#06C167]/20 shadow-inner"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-xs font-semibold text-red-500 flex items-center space-x-1">
                      <i className="ri-error-warning-line text-xs"></i>
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className={`block mb-1.5 text-[11px] font-extrabold uppercase tracking-wider ${
                    isDarkMode ? "text-zinc-400" : "text-slate-500"
                  }`}>
                    Password
                  </label>
                  <div className="relative">
                    <i className="ri-lock-fill absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className={`w-full text-xs sm:text-sm font-semibold py-3 pl-10 pr-10 rounded-xl border focus:outline-none transition-all ${
                        errors.password
                          ? "border-red-500 bg-red-500/5 focus:ring-2 focus:ring-red-500/30"
                          : isDarkMode
                          ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167] focus:ring-2 focus:ring-[#06C167]/30"
                          : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white focus:ring-2 focus:ring-[#06C167]/20 shadow-inner"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 p-0.5"
                    >
                      <i className={showPassword ? "ri-eye-off-line text-base" : "ri-eye-line text-base"}></i>
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs font-semibold text-red-500 flex items-center space-x-1">
                      <i className="ri-error-warning-line text-xs"></i>
                      <span>{errors.password}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-black text-sm sm:text-base transition-all duration-300 mt-2 flex items-center justify-center space-x-2 shadow-lg active:scale-[0.98] cursor-pointer ${
                    loading
                      ? "bg-zinc-400 cursor-not-allowed text-white"
                      : "bg-[#06C167] hover:bg-[#05a85a] text-black shadow-emerald-500/25 hover:shadow-emerald-500/40"
                  }`}
                >
                  <span>{loading ? "Creating Account..." : "Create Account"}</span>
                  {!loading && <i className="ri-arrow-right-line text-lg"></i>}
                </button>
              </form>

              {/* Footer Registration Redirect Link */}
              <div className={`pt-5 mt-5 border-t text-center text-xs ${
                isDarkMode ? "border-zinc-800/80 text-zinc-400" : "border-slate-200 text-slate-500"
              }`}>
                <span>Already have an account? </span>
                <Link
                  to="/users/login"
                  className="font-extrabold text-[#06C167] hover:underline"
                >
                  Sign In to Kubik →
                </Link>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-center mt-6 text-slate-400 font-medium">
            🔒 256-Bit SSL Encrypted Security · Kubik Mobility Platform
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserSignUp;
