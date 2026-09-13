import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../../context/CaptainContext";
import DarkModeToggle from "../../components/DarkModeToggle";
import KubikLogoIcon from "../../components/KubikLogoIcon";
import AuthLeftHero from "../../components/AuthLeftHero";
import { useTheme } from "../../context/ThemeContext";

const CaptainSignUp = () => {
  const navigate = useNavigate();
  const { setCaptain } = useContext(CaptainDataContext);
  const { isDarkMode } = useTheme();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    vehicleColor: "",
    vehiclePlate: "",
    vehicleCapacity: "",
    vehicleType: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const MAX_PLATE_LENGTH = 10;
  const vehiclePlateRegex = /^[A-Za-z0-9-]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!emailRegex.test(form.email)) newErrors.email = "Invalid email format.";
    if (!form.password) newErrors.password = "Password required.";
    else if (form.password.length < 6) newErrors.password = "Min 6 characters.";
    if (!form.vehicleColor) newErrors.vehicleColor = "Select color.";
    if (!form.vehiclePlate.trim()) newErrors.vehiclePlate = "Plate required.";
    else if (!vehiclePlateRegex.test(form.vehiclePlate)) newErrors.vehiclePlate = "Alphanumerics only.";
    if (!form.vehicleCapacity) newErrors.vehicleCapacity = "Select capacity.";
    if (!form.vehicleType) newErrors.vehicleType = "Select type.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const data = {
      fullname: {
        firstname: form.firstName,
        lastname: form.lastName,
      },
      email: form.email,
      password: form.password,
      vehicle: {
        color: form.vehicleColor,
        plate: form.vehiclePlate,
        capacity: Number(form.vehicleCapacity),
        vehicleType: form.vehicleType,
      },
    };

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/register`,
        data
      );
      if (res.status === 201) {
        setCaptain(res.data.captain);
        localStorage.setItem("token", res.data.token);
        navigate("/captains/home");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      if (error.response?.data?.message) {
        setErrors({ general: error.response.data.message });
      } else {
        setErrors({ general: "Registration failed. Please try again." });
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
                    isDarkMode ? "bg-emerald-500/10 border-emerald-500/30 text-[#06C167]" : "bg-[#0F172A] text-white border-[#0F172A] shadow-md"
                  }`}>
                    <KubikLogoIcon size={34} />
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-1">
                  Register as Captain
                </h2>
                <p className={`text-xs sm:text-sm font-medium ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                  Enter your details & vehicle info to start earning
                </p>
              </div>

              {/* Ultra-Smooth Role Selection Pills */}
              <div className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl border mb-6 ${
                isDarkMode ? "bg-[#16161D] border-zinc-800" : "bg-slate-100 border-slate-200"
              }`}>
                <button
                  type="button"
                  onClick={() => navigate("/users/register")}
                  className={`py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                    isDarkMode ? "text-zinc-400 hover:text-zinc-200" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <i className="ri-user-3-line text-sm text-[#06C167]"></i>
                  <span>User / Rider</span>
                </button>

                <button
                  type="button"
                  className="py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center space-x-2 bg-emerald-500/20 text-[#06C167] border border-emerald-500/40 shadow-lg cursor-pointer"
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

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Full Name Fields */}
                <div>
                  <label className={`block mb-1 text-[11px] font-extrabold uppercase tracking-wider ${
                    isDarkMode ? "text-zinc-400" : "text-slate-500"
                  }`}>
                    Personal Name
                  </label>
                  <div className="flex space-x-2.5">
                    <div className="flex-1">
                      <input
                        name="firstName"
                        type="text"
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 sm:py-3 px-3.5 rounded-xl border focus:outline-none transition-all ${
                          errors.firstName
                            ? "border-red-500 bg-red-500/5"
                            : isDarkMode
                            ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        name="lastName"
                        type="text"
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 sm:py-3 px-3.5 rounded-xl border focus:outline-none transition-all ${
                          isDarkMode
                            ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      />
                    </div>
                  </div>
                  {errors.firstName && (
                    <p className="mt-1 text-xs font-semibold text-red-500">{errors.firstName}</p>
                  )}
                </div>

                {/* Email & Password Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={`block mb-1 text-[11px] font-extrabold uppercase tracking-wider ${
                      isDarkMode ? "text-zinc-400" : "text-slate-500"
                    }`}>
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="captain@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={`w-full text-xs sm:text-sm font-semibold py-2.5 sm:py-3 px-3.5 rounded-xl border focus:outline-none transition-all ${
                        errors.email
                          ? "border-red-500 bg-red-500/5"
                          : isDarkMode
                          ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167]"
                          : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white"
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs font-semibold text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label className={`block mb-1 text-[11px] font-extrabold uppercase tracking-wider ${
                      isDarkMode ? "text-zinc-400" : "text-slate-500"
                    }`}>
                      Password
                    </label>
                    <div className="relative">
                      <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Min 6 chars"
                        value={form.password}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 sm:py-3 pl-3.5 pr-9 rounded-xl border focus:outline-none transition-all ${
                          errors.password
                            ? "border-red-500 bg-red-500/5"
                            : isDarkMode
                            ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 p-0.5"
                      >
                        <i className={showPassword ? "ri-eye-off-line text-sm" : "ri-eye-line text-sm"}></i>
                      </button>
                    </div>
                    {errors.password && <p className="mt-1 text-xs font-semibold text-red-500">{errors.password}</p>}
                  </div>
                </div>

                {/* Vehicle Details Section */}
                <div className="pt-3 border-t border-slate-200 dark:border-zinc-800/80">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#06C167] flex items-center space-x-1.5 mb-2.5">
                    <i className="ri-car-fill"></i>
                    <span>Vehicle Information</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mb-2.5">
                    <div>
                      <label className={`block mb-1 text-[11px] font-bold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                        Color
                      </label>
                      <select
                        name="vehicleColor"
                        value={form.vehicleColor}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 px-3 rounded-xl border focus:outline-none transition-all ${
                          errors.vehicleColor
                            ? "border-red-500 bg-red-500/5"
                            : isDarkMode
                            ? "bg-[#16161D] text-white border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      >
                        <option value="">Select Color</option>
                        <option value="Black">Black</option>
                        <option value="White">White</option>
                        <option value="Silver">Silver</option>
                        <option value="Red">Red</option>
                        <option value="Blue">Blue</option>
                        <option value="Yellow">Yellow</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block mb-1 text-[11px] font-bold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                        License Plate
                      </label>
                      <input
                        name="vehiclePlate"
                        type="text"
                        placeholder="MH-02-AB-1234"
                        maxLength={MAX_PLATE_LENGTH}
                        value={form.vehiclePlate}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 px-3 rounded-xl border focus:outline-none uppercase transition-all ${
                          errors.vehiclePlate
                            ? "border-red-500 bg-red-500/5"
                            : isDarkMode
                            ? "bg-[#16161D] text-white placeholder-zinc-500 border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] placeholder-slate-400 border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className={`block mb-1 text-[11px] font-bold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                        Capacity
                      </label>
                      <select
                        name="vehicleCapacity"
                        value={form.vehicleCapacity}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 px-3 rounded-xl border focus:outline-none transition-all ${
                          errors.vehicleCapacity
                            ? "border-red-500 bg-red-500/5"
                            : isDarkMode
                            ? "bg-[#16161D] text-white border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      >
                        <option value="">Select Seats</option>
                        <option value="1">1 Person (Moto)</option>
                        <option value="3">3 Persons (Auto)</option>
                        <option value="4">4 Persons (Car)</option>
                        <option value="6">6 Persons (SUV)</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block mb-1 text-[11px] font-bold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                        Type
                      </label>
                      <select
                        name="vehicleType"
                        value={form.vehicleType}
                        onChange={handleChange}
                        className={`w-full text-xs sm:text-sm font-semibold py-2.5 px-3 rounded-xl border focus:outline-none transition-all ${
                          errors.vehicleType
                            ? "border-red-500 bg-red-500/5"
                            : isDarkMode
                            ? "bg-[#16161D] text-white border-zinc-800 focus:border-[#06C167]"
                            : "bg-[#F1F5F9] text-[#0F172A] border-slate-200 focus:border-[#06C167] focus:bg-white"
                        }`}
                      >
                        <option value="">Select Category</option>
                        <option value="car">Car (Sedan/SUV)</option>
                        <option value="auto">Auto (3-Wheeler)</option>
                        <option value="moto">Moto (Motorcycle)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-xl font-black text-sm sm:text-base transition-all duration-300 mt-3 flex items-center justify-center space-x-2 shadow-lg active:scale-[0.98] cursor-pointer ${
                    loading
                      ? "bg-zinc-400 cursor-not-allowed text-white"
                      : "bg-[#06C167] hover:bg-[#05a85a] text-black shadow-emerald-500/25 hover:shadow-emerald-500/40"
                  }`}
                >
                  <span>{loading ? "Registering..." : "Complete Captain Registration"}</span>
                  {!loading && <i className="ri-arrow-right-line text-lg"></i>}
                </button>
              </form>

              {/* Footer Registration Redirect Link */}
              <div className={`pt-4 mt-4 border-t text-center text-xs ${
                isDarkMode ? "border-zinc-800/80 text-zinc-400" : "border-slate-200 text-slate-500"
              }`}>
                <span>Already registered as Captain? </span>
                <Link
                  to="/captains/login"
                  className="font-extrabold text-[#06C167] hover:underline"
                >
                  Sign In to Dashboard →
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

export default CaptainSignUp;
