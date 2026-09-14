import { useState, useEffect } from "react";
import { useCaptainContext } from "../context/CaptainContext";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Loader from "./Loader";

const CaptainProfile = () => {
  const { captain, setCaptain } = useCaptainContext();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [formData, setFormData] = useState({
    firstname: captain?.fullname?.firstname || "",
    lastname: captain?.fullname?.lastname || "",
    email: captain?.email || "",
    phone: captain?.phone || "+91 98765 12345",
    vehiclePlate: captain?.vehicle?.plate || captain?.vehicleNumber || "KA-01-AB-1234",
    vehicleType: captain?.vehicle?.vehicleType || captain?.vehicleModel || "Premier Sedan",
    vehicleColor: captain?.vehicle?.color || "Silver",
  });

  useEffect(() => {
    if (captain) {
      setFormData({
        firstname: captain?.fullname?.firstname || "",
        lastname: captain?.fullname?.lastname || "",
        email: captain?.email || "",
        phone: captain?.phone || "+91 98765 12345",
        vehiclePlate: captain?.vehicle?.plate || captain?.vehicleNumber || "KA-01-AB-1234",
        vehicleType: captain?.vehicle?.vehicleType || captain?.vehicleModel || "Premier Sedan",
        vehicleColor: captain?.vehicle?.color || "Silver",
      });
    }
  }, [captain]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (section) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (token) {
        await axios.put(
          `${import.meta.env.VITE_BASE_URL}/captains/update-profile`,
          {
            fullname: { firstname: formData.firstname, lastname: formData.lastname },
            phone: formData.phone,
            vehicle: {
              plate: formData.vehiclePlate,
              vehicleType: formData.vehicleType,
              color: formData.vehicleColor,
            },
          },
          { headers: { Authorization: `Bearer ${token}` } }
        ).catch(() => {});
      }

      setCaptain((prev) => ({
        ...prev,
        fullname: {
          firstname: formData.firstname,
          lastname: formData.lastname,
        },
        phone: formData.phone,
        vehicle: {
          ...prev?.vehicle,
          plate: formData.vehiclePlate,
          vehicleType: formData.vehicleType,
          color: formData.vehicleColor,
        },
      }));
      setEditingField(null);
    } catch (err) {
      console.error("Failed to update captain profile", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size should be less than 5MB");
      return;
    }

    setIsLoading(true);
    try {
      const data = new FormData();
      data.append("image", file);

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/upload-profile-image`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setCaptain((prev) => ({
        ...prev,
        image: response.data.image || response.data.url,
      }));
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setCaptain(null);
    navigate("/captain-login");
  };

  if (isLoading) {
    return (
      <div className="h-[100dvh] w-full flex justify-center items-center bg-gray-50 dark:bg-[#0c0c0e]">
        <Loader message="Updating profile..." />
      </div>
    );
  }

  const initials = `${captain?.fullname?.firstname?.[0] || "C"}${captain?.fullname?.lastname?.[0] || "P"}`.toUpperCase();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#0c0c0e] text-gray-900 dark:text-gray-100 transition-colors duration-300 py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Main Card */}
        <div className="bg-white dark:bg-[#16161a] rounded-3xl shadow-xl border border-gray-200/80 dark:border-zinc-800/80 overflow-hidden">
          
          {/* Header Banner - Cab Captain Theme */}
          <div className="relative h-44 sm:h-48 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 p-6 flex items-start justify-between border-b border-amber-500/20 dark:border-zinc-800">
            
            {/* Subtle Texture */}
            <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

            {/* Navigation Button */}
            <button
              onClick={() => navigate("/captain-home")}
              className="relative z-10 flex items-center gap-2 px-4 py-2 rounded-2xl bg-black/80 hover:bg-black text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md hover:scale-105"
            >
              <i className="ri-arrow-left-line"></i>
              <span>Captain Dashboard</span>
            </button>

            {/* Theme Toggle */}
            <div className="relative z-10 flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-2xl bg-black/80 hover:bg-black text-white transition-all duration-200 hover:scale-105 shadow-md"
                aria-label="Toggle theme"
              >
                {isDarkMode ? (
                  <i className="ri-sun-line text-amber-400"></i>
                ) : (
                  <i className="ri-moon-line text-yellow-300"></i>
                )}
              </button>
            </div>
          </div>

          {/* Captain Profile Content */}
          <div className="relative px-6 sm:px-8 pb-8">
            
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 -mt-16 sm:-mt-16 mb-8 text-center sm:text-left">
              
              {/* Avatar */}
              <div className="relative group">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 border-white dark:border-[#16161a] bg-zinc-900 shadow-xl overflow-hidden flex items-center justify-center ring-4 ring-amber-400/30">
                  {captain?.image ? (
                    <img
                      src={captain.image}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-amber-400 text-black font-extrabold text-3xl sm:text-4xl flex items-center justify-center">
                      {initials}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => document.getElementById("captainImageUpload").click()}
                  className="absolute -bottom-1 -right-1 w-8 h-8 flex items-center justify-center rounded-full bg-amber-400 hover:bg-amber-300 text-black font-bold shadow-md transition-transform hover:scale-110 border-2 border-white dark:border-[#16161a]"
                  title="Upload Photo"
                >
                  <i className="ri-camera-fill text-sm"></i>
                </button>
                <input
                  type="file"
                  id="captainImageUpload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>

              {/* Title & Captain Badge */}
              <div className="flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {captain?.fullname?.firstname} {captain?.fullname?.lastname}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-black shadow-sm">
                    <i className="ri-steering-2-fill"></i> Verified Captain
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center justify-center sm:justify-start gap-1.5">
                  <i className="ri-mail-fill text-amber-500"></i>
                  {captain?.email}
                </p>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-bold transition-all"
              >
                <i className="ri-logout-box-r-line"></i>
                Sign Out
              </button>
            </div>

            {/* Captain Ride Metrics */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1f1f24] border border-gray-200/60 dark:border-zinc-800 text-center">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-1 text-base font-bold">
                  ₹
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Earnings</p>
                <p className="text-lg sm:text-xl font-bold mt-0.5 text-emerald-600 dark:text-emerald-400">₹{captain?.totalEarnings || "2,450"}</p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1f1f24] border border-gray-200/60 dark:border-zinc-800 text-center">
                <div className="w-8 h-8 rounded-full bg-amber-400/10 text-amber-500 mx-auto flex items-center justify-center mb-1 text-base">
                  <i className="ri-star-fill"></i>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Rating</p>
                <p className="text-lg sm:text-xl font-bold mt-0.5">{captain?.averageRating || "4.9"} ★</p>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1f1f24] border border-gray-200/60 dark:border-zinc-800 text-center">
                <div className="w-8 h-8 rounded-full bg-amber-400/10 text-amber-500 mx-auto flex items-center justify-center mb-1 text-base">
                  <i className="ri-taxi-fill"></i>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium font-medium">Trips Completed</p>
                <p className="text-lg sm:text-xl font-bold mt-0.5">{captain?.totalTrips || 48}</p>
              </div>

            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Driver Details Card */}
              <div className="p-6 rounded-2xl bg-gray-50/80 dark:bg-[#1c1c22] border border-gray-200/60 dark:border-zinc-800 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 pb-3">
                  <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                    <i className="ri-user-line text-amber-500"></i>
                    Driver Details
                  </h3>
                  {editingField !== "personal" ? (
                    <button
                      onClick={() => setEditingField("personal")}
                      className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSubmit("personal")}
                        className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-400 text-black hover:bg-amber-300"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingField(null)}
                        className="px-2 py-1 text-xs font-bold rounded-lg bg-gray-200 dark:bg-zinc-700 text-gray-800 dark:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Full Name</span>
                    {editingField === "personal" ? (
                      <div className="flex gap-2 mt-1">
                        <input
                          type="text"
                          name="firstname"
                          value={formData.firstname}
                          onChange={handleChange}
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                          placeholder="First Name"
                        />
                        <input
                          type="text"
                          name="lastname"
                          value={formData.lastname}
                          onChange={handleChange}
                          className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                          placeholder="Last Name"
                        />
                      </div>
                    ) : (
                      <p className="font-semibold mt-0.5">{captain?.fullname?.firstname} {captain?.fullname?.lastname}</p>
                    )}
                  </div>

                  <div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Contact Number</span>
                    {editingField === "personal" ? (
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full mt-1 px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                      />
                    ) : (
                      <p className="font-semibold mt-0.5">{formData.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Vehicle & License Card */}
              <div className="p-6 rounded-2xl bg-gray-50/80 dark:bg-[#1c1c22] border border-gray-200/60 dark:border-zinc-800 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 pb-3">
                  <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                    <i className="ri-car-line text-amber-500"></i>
                    Registered Vehicle
                  </h3>
                  {editingField !== "vehicle" ? (
                    <button
                      onClick={() => setEditingField("vehicle")}
                      className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSubmit("vehicle")}
                        className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-400 text-black hover:bg-amber-300"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingField(null)}
                        className="px-2 py-1 text-xs font-bold rounded-lg bg-gray-200 dark:bg-zinc-700 text-gray-800 dark:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-3 text-sm">
                  {/* Real Vehicle License Plate Graphic */}
                  <div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium mb-1">License Plate</span>
                    {editingField === "vehicle" ? (
                      <input
                        type="text"
                        name="vehiclePlate"
                        value={formData.vehiclePlate}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-xs font-mono font-bold focus:ring-2 focus:ring-amber-400 outline-none uppercase"
                      />
                    ) : (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-400 text-black border-2 border-black font-mono font-black tracking-widest text-sm shadow-sm">
                        <span className="text-[10px] px-1 bg-black text-amber-400 rounded">IND</span>
                        <span>{formData.vehiclePlate}</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Vehicle Category</span>
                      {editingField === "vehicle" ? (
                        <select
                          name="vehicleType"
                          value={formData.vehicleType}
                          onChange={handleChange}
                          className="w-full mt-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                        >
                          <option value="Premier Sedan">Premier Sedan</option>
                          <option value="KUberGo Hatchback">KUberGo Hatchback</option>
                          <option value="KUberAuto 3-Wheeler">KUberAuto 3-Wheeler</option>
                          <option value="MOTO Bike">MOTO Bike</option>
                        </select>
                      ) : (
                        <p className="font-semibold mt-0.5">{formData.vehicleType}</p>
                      )}
                    </div>

                    <div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 block font-medium">Vehicle Color</span>
                      {editingField === "vehicle" ? (
                        <input
                          type="text"
                          name="vehicleColor"
                          value={formData.vehicleColor}
                          onChange={handleChange}
                          className="w-full mt-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                        />
                      ) : (
                        <p className="font-semibold mt-0.5">{formData.vehicleColor}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptainProfile;
 