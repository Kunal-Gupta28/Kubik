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


      {/* Left Hero Column */}
      <AuthLeftHero />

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
              <h1 className="text-2xl font-extrabold tracking-tight mb-1">
                Register as Captain
              </h1>
              <p className={`text-xs ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                Enter your personal and vehicle details to get started
              </p>
            </div>

            {/* Role Switcher */}
            <div className={`grid grid-cols-2 gap-1 p-1 rounded-2xl border mb-6 text-xs font-semibold ${
              isDarkMode ? "bg-[#14141b] border-zinc-800/90" : "bg-slate-100 border-slate-200"
            }`}>
              <button
                type="button"
                onClick={() => navigate("/users/register")}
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

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Personal Info Grid */}
              <div>
                <label className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                  isDarkMode ? "text-zinc-400" : "text-slate-500"
                }`}>
                  Personal Name
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <input
                      name="firstName"
                      type="text"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={handleChange}
                      className={`w-full text-xs font-semibold py-2.5 px-3.5 rounded-xl border outline-none transition-all ${
                        errors.firstName
                          ? "border-red-500 bg-red-500/5"
                          : isDarkMode
                          ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
                          : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white"
                      }`}
                    />
                    {errors.firstName && <p className="mt-1 text-[11px] font-medium text-red-500">{errors.firstName}</p>}
                  </div>

                  <div>
                    <input
                      name="lastName"
                      type="text"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={handleChange}
                      className={`w-full text-xs font-semibold py-2.5 px-3.5 rounded-xl border outline-none transition-all ${
                        isDarkMode
                          ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
                          : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Email & Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                    isDarkMode ? "text-zinc-400" : "text-slate-500"
                  }`}>
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="captain@kubik.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full text-xs font-semibold py-2.5 px-3.5 rounded-xl border outline-none transition-all ${
                      errors.email
                        ? "border-red-500 bg-red-500/5"
                        : isDarkMode
                        ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
                        : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white"
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-[11px] font-medium text-red-500">{errors.email}</p>}
                </div>

                <div>
                  <label className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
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
                  {errors.password && <p className="mt-1 text-[11px] font-medium text-red-500">{errors.password}</p>}
                </div>
              </div>

              {/* Vehicle Section */}
              <div className="pt-3.5 border-t border-zinc-800/80">
                <div className="flex items-center space-x-1.5 mb-3 text-xs font-extrabold text-amber-500 uppercase tracking-wider">
                  <i className="ri-car-fill text-sm"></i>
                  <span>Vehicle Registration</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className={`block mb-1 text-[11px] font-semibold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                      Color
                    </label>
                    <select
                      name="vehicleColor"
                      value={form.vehicleColor}
                      onChange={handleChange}
                      className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none select-custom transition-all cursor-pointer ${
                        errors.vehicleColor
                          ? "border-red-500 bg-red-500/5"
                          : isDarkMode
                          ? "bg-[#14141b] text-white border-zinc-800 focus:border-amber-400"
                          : "bg-slate-50 text-slate-900 border-slate-200 focus:border-amber-400 focus:bg-white"
                      }`}
                    >
                      <option value="" disabled>Select Color</option>
                      <option value="Black">Black</option>
                      <option value="White">White</option>
                      <option value="Silver">Silver</option>
                      <option value="Red">Red</option>
                      <option value="Blue">Blue</option>
                      <option value="Yellow">Yellow</option>
                    </select>
                    {errors.vehicleColor && <p className="mt-1 text-[10px] font-medium text-red-500">{errors.vehicleColor}</p>}
                  </div>

                  <div>
                    <label className={`block mb-1 text-[11px] font-semibold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                      License Plate
                    </label>
                    <input
                      name="vehiclePlate"
                      type="text"
                      placeholder="KA-01-AB-1234"
                      maxLength={MAX_PLATE_LENGTH}
                      value={form.vehiclePlate}
                      onChange={handleChange}
                      className={`w-full text-xs font-semibold py-2.5 px-3.5 rounded-xl border outline-none uppercase font-mono transition-all ${
                        errors.vehiclePlate
                          ? "border-red-500 bg-red-500/5"
                          : isDarkMode
                          ? "bg-[#14141b] text-white placeholder-zinc-500 border-zinc-800 focus:border-amber-400"
                          : "bg-slate-50 text-slate-900 placeholder-slate-400 border-slate-200 focus:border-amber-400 focus:bg-white"
                      }`}
                    />
                    {errors.vehiclePlate && <p className="mt-1 text-[10px] font-medium text-red-500">{errors.vehiclePlate}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block mb-1 text-[11px] font-semibold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                      Capacity
                    </label>
                    <select
                      name="vehicleCapacity"
                      value={form.vehicleCapacity}
                      onChange={handleChange}
                      className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none select-custom transition-all cursor-pointer ${
                        errors.vehicleCapacity
                          ? "border-red-500 bg-red-500/5"
                          : isDarkMode
                          ? "bg-[#14141b] text-white border-zinc-800 focus:border-amber-400"
                          : "bg-slate-50 text-slate-900 border-slate-200 focus:border-amber-400 focus:bg-white"
                      }`}
                    >
                      <option value="" disabled>Select Seats</option>
                      <option value="1">1 Person (Moto)</option>
                      <option value="3">3 Persons (Auto)</option>
                      <option value="4">4 Persons (Car)</option>
                      <option value="6">6 Persons (SUV)</option>
                    </select>
                    {errors.vehicleCapacity && <p className="mt-1 text-[10px] font-medium text-red-500">{errors.vehicleCapacity}</p>}
                  </div>

                  <div>
                    <label className={`block mb-1 text-[11px] font-semibold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                      Type
                    </label>
                    <select
                      name="vehicleType"
                      value={form.vehicleType}
                      onChange={handleChange}
                      className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none select-custom transition-all cursor-pointer ${
                        errors.vehicleType
                          ? "border-red-500 bg-red-500/5"
                          : isDarkMode
                          ? "bg-[#14141b] text-white border-zinc-800 focus:border-amber-400"
                          : "bg-slate-50 text-slate-900 border-slate-200 focus:border-amber-400 focus:bg-white"
                      }`}
                    >
                      <option value="" disabled>Select Category</option>
                      <option value="car">Car (Sedan/SUV)</option>
                      <option value="auto">Auto (3-Wheeler)</option>
                      <option value="moto">Moto (Motorcycle)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className={`group btn-shimmer w-full py-3.5 rounded-xl font-extrabold text-sm transition-all duration-300 mt-3 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer active:scale-[0.98] ${
                  loading
                    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    : "bg-amber-400 hover:bg-amber-300 text-black shadow-amber-400/20"
                }`}
              >
                <span>{loading ? "Registering..." : "Complete Registration"}</span>
                {!loading && (
                  <i className="ri-arrow-right-line text-base font-bold group-hover:translate-x-1.5 transition-transform duration-200"></i>
                )}
              </button>

            </form>

            {/* Footer Redirect Link */}
            <div className={`pt-5 mt-5 border-t text-center text-xs ${
              isDarkMode ? "border-zinc-800/80 text-zinc-400" : "border-slate-200 text-slate-500"
            }`}>
              <span>Already registered as Captain? </span>
              <Link
                to="/captains/login"
                className="font-extrabold text-amber-500 hover:underline"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainSignUp;



