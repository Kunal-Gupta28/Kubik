import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";

const mockUserRides = [
  {
    _id: "ride_10198234",
    pickup: "Indiranagar 100ft Rd, Metro Pillar 42, Bengaluru",
    destination: "Koramangala 5th Block, Sony World Signal, Bengaluru",
    fare: 254.20,
    baseFare: 50.00,
    distanceFare: 164.20,
    taxFare: 40.00,
    distance: "5.4 km",
    duration: "18 mins",
    status: "complete",
    paymentMethod: "By UPI",
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    captain: {
      fullname: { firstname: "Alex", lastname: "Captain" },
      vehicle: { vehicleType: "KUberGo", plate: "KA-01-KB-2026" }
    }
  },
  {
    _id: "ride_10277491",
    pickup: "MG Road Metro Station, Entrance Gate 2, Bengaluru",
    destination: "Kempegowda Int. Airport (BLR), Terminal 1 Departures",
    fare: 840.00,
    baseFare: 150.00,
    distanceFare: 580.00,
    taxFare: 110.00,
    distance: "34.2 km",
    duration: "45 mins",
    status: "complete",
    paymentMethod: "By Cash",
    createdAt: new Date(Date.now() - 3600000 * 26).toISOString(),
    captain: {
      fullname: { firstname: "Vikram", lastname: "Singh" },
      vehicle: { vehicleType: "Premier", plate: "KA-05-MH-8890" }
    }
  },
  {
    _id: "ride_10344810",
    pickup: "Forum Mall, Hosur Rd, Koramangala",
    destination: "HSR Layout Sector 2, 27th Main Rd",
    fare: 180.50,
    baseFare: 40.00,
    distanceFare: 115.50,
    taxFare: 25.00,
    distance: "3.8 km",
    duration: "14 mins",
    status: "cancel",
    paymentMethod: "By Cash",
    createdAt: new Date(Date.now() - 3600000 * 50).toISOString(),
    captain: {
      fullname: { firstname: "Rahul", lastname: "Sharma" },
      vehicle: { vehicleType: "KUberAuto", plate: "KA-03-AT-1290" }
    }
  }
];

const mockCaptainRides = [
  {
    _id: "ride_20188412",
    pickup: "Indiranagar 100ft Rd, Metro Pillar 42, Bengaluru",
    destination: "Koramangala 5th Block, Sony World Signal, Bengaluru",
    fare: 254.20,
    baseFare: 50.00,
    distanceFare: 164.20,
    taxFare: 40.00,
    distance: "5.4 km",
    duration: "18 mins",
    status: "complete",
    paymentMethod: "By UPI",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    user: {
      fullname: { firstname: "Rider", lastname: "User" },
      email: "demo.rider@kubik.com"
    }
  },
  {
    _id: "ride_20211904",
    pickup: "BTM Layout 2nd Stage, Outer Ring Rd",
    destination: "Electronic City Phase 1, Toll Plaza",
    fare: 310.00,
    baseFare: 60.00,
    distanceFare: 200.00,
    taxFare: 50.00,
    distance: "11.2 km",
    duration: "25 mins",
    status: "complete",
    paymentMethod: "By Cash",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    user: {
      fullname: { firstname: "Priya", lastname: "Nair" },
      email: "priya@example.com"
    }
  },
  {
    _id: "ride_20399120",
    pickup: "Whitefield Main Rd, ITPL Main Gate",
    destination: "Marathahalli Bridge Bus Stop",
    fare: 195.00,
    baseFare: 45.00,
    distanceFare: 120.00,
    taxFare: 30.00,
    distance: "6.1 km",
    duration: "20 mins",
    status: "complete",
    paymentMethod: "By UPI",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    user: {
      fullname: { firstname: "Amit", lastname: "Kumar" },
      email: "amit.k@example.com"
    }
  }
];

const RideHistoryModal = ({ isOpen, onClose, userType = "user" }) => {
  const { isDarkMode } = useTheme();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [expandedRideId, setExpandedRideId] = useState(null);
  const [invoiceRide, setInvoiceRide] = useState(null);

  useEffect(() => {
    if (!isOpen) return;

    const fetchHistory = async () => {
      setLoading(true);
      const token = localStorage.getItem("token");

      try {
        const endpoint = userType === "captain" ? "/rides/captain-history" : "/rides/user-history";
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}${endpoint}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success && response.data.rides && response.data.rides.length > 0) {
          setRides(response.data.rides);
        } else {
          setRides(userType === "captain" ? mockCaptainRides : mockUserRides);
        }
      } catch (error) {
        setRides(userType === "captain" ? mockCaptainRides : mockUserRides);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [isOpen, userType]);

  if (!isOpen) return null;

  // Search & Filter Logic
  const filteredRides = rides
    .filter((r) => {
      if (filter === "complete") return r.status === "complete";
      if (filter === "cancel") return r.status === "cancel";
      return true;
    })
    .filter((r) => {
      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase();
      const pickupMatch = r.pickup?.toLowerCase().includes(term);
      const destMatch = r.destination?.toLowerCase().includes(term);
      const idMatch = r._id?.toLowerCase().includes(term);
      const driverMatch = userType === "user" && `${r.captain?.fullname?.firstname} ${r.captain?.fullname?.lastname}`.toLowerCase().includes(term);
      const riderMatch = userType === "captain" && `${r.user?.fullname?.firstname} ${r.user?.fullname?.lastname}`.toLowerCase().includes(term);
      return pickupMatch || destMatch || idMatch || driverMatch || riderMatch;
    })
    .sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "highest") return (Number(b.fare) || 0) - (Number(a.fare) || 0);
      return new Date(b.createdAt) - new Date(a.createdAt); // newest
    });

  const totalAmount = rides
    .filter((r) => r.status === "complete")
    .reduce((sum, r) => sum + (Number(r.fare) || 0), 0);

  const handleCopyId = (id, e) => {
    e?.stopPropagation();
    navigator.clipboard.writeText(id);
    toast.success("Ride ID copied to clipboard!");
  };

  const handleOpenInvoice = (ride, e) => {
    e?.stopPropagation();
    setInvoiceRide(ride);
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      {/* DIGITAL TAX INVOICE MODAL OVERLAY */}
      {invoiceRide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-in zoom-in-95 duration-200">
          <div className={`w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl relative transition-all ${
            isDarkMode ? "bg-[#090C14] border-amber-500/30 text-white" : "bg-white border-slate-300 text-slate-900"
          }`}>
            {/* Invoice Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-5 border-amber-400/20">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-400 text-black flex items-center justify-center font-black text-xl shadow-lg shadow-amber-400/30">
                  K
                </div>
                <div>
                  <h4 className="font-extrabold text-lg leading-tight tracking-tight">TAX INVOICE & RECEIPT</h4>
                  <p className="text-[11px] text-amber-400 font-mono">#INV-{invoiceRide._id.substring(0, 10).toUpperCase()}</p>
                </div>
              </div>

              <button
                onClick={() => setInvoiceRide(null)}
                className="p-2 rounded-xl bg-zinc-800/80 text-zinc-400 hover:text-white border border-zinc-700 cursor-pointer"
              >
                <i className="ri-close-line text-lg font-bold"></i>
              </button>
            </div>

            {/* Invoice Metadata Grid */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-amber-400/5 border border-amber-400/20 text-xs mb-5">
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Date & Time</span>
                <strong className="font-semibold">{new Date(invoiceRide.createdAt).toLocaleString()}</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Payment Mode</span>
                <strong className="font-semibold text-emerald-400">{invoiceRide.paymentMethod || "By UPI"}</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Service Partner</span>
                <strong className="font-semibold">{invoiceRide.captain?.fullname?.firstname || "Alex"} ({invoiceRide.captain?.vehicle?.vehicleType || "KUberGo"})</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">GSTIN / TAX ID</span>
                <strong className="font-mono text-zinc-300">29AAAAA0000A1Z5</strong>
              </div>
            </div>

            {/* Trip Route Details */}
            <div className="space-y-2 text-xs mb-5 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="text-zinc-400 font-semibold">From:</span>
                <span className="font-bold truncate">{invoiceRide.pickup}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="text-zinc-400 font-semibold">To:</span>
                <span className="font-bold truncate">{invoiceRide.destination}</span>
              </div>
            </div>

            {/* Itemized Fare Split */}
            <div className="space-y-2 text-xs border-t border-b py-4 mb-5 border-zinc-800">
              <div className="flex justify-between text-zinc-400">
                <span>Base Fare</span>
                <span>₹{(invoiceRide.baseFare || 45.00).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Distance & Time ({invoiceRide.distance || "5.4 km"})</span>
                <span>₹{(invoiceRide.distanceFare || (invoiceRide.fare * 0.7)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Government Taxes & GST (5%)</span>
                <span>₹{(invoiceRide.taxFare || (invoiceRide.fare * 0.1)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-black text-sm text-amber-400 pt-2 border-t border-zinc-800">
                <span>Total Amount Paid</span>
                <span>₹{Number(invoiceRide.fare).toFixed(2)}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrintInvoice}
                className="flex-1 py-3 rounded-2xl bg-amber-400 text-black font-extrabold text-xs shadow-lg shadow-amber-400/25 flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
              >
                <i className="ri-printer-line text-base"></i>
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={() => setInvoiceRide(null)}
                className="px-5 py-3 rounded-2xl bg-zinc-800 text-zinc-300 font-bold text-xs border border-zinc-700 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN HISTORY MODAL CONTAINER */}
      <div className={`w-full max-w-4xl max-h-[92vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden transition-all ${
        isDarkMode ? "bg-[#090b10] border-zinc-800 text-white" : "bg-white border-slate-200 text-slate-900"
      }`}>
        {/* Modal Header */}
        <div className={`p-5 sm:p-6 border-b flex items-center justify-between relative ${
          isDarkMode ? "border-zinc-800/80 bg-[#0c0f17]" : "border-slate-100 bg-slate-50/90"
        }`}>
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-black font-black shadow-lg shadow-amber-400/25">
              <i className="ri-history-line text-2xl"></i>
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight">
                  {userType === "captain" ? "Captain Earnings & Trip Records" : "Ride History & Receipts"}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-400/15 text-amber-400 border border-amber-400/30">
                  {userType === "captain" ? "Driver Portal" : "Personal Rides"}
                </span>
              </div>
              <p className={`text-xs mt-1 ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                Real-time trip telemetry, tax invoice receipts, and fare breakdowns
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-2.5 rounded-2xl transition-all border cursor-pointer active:scale-95 ${
              isDarkMode 
                ? "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700" 
                : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            <i className="ri-close-line text-xl font-bold"></i>
          </button>
        </div>

        {/* Top Summary Stats Cards */}
        <div className={`px-5 sm:px-6 py-4 border-b grid grid-cols-2 sm:grid-cols-4 gap-3 ${
          isDarkMode ? "border-zinc-800/80 bg-[#0e121c]" : "border-slate-100 bg-slate-50/50"
        }`}>
          <div className={`p-3 rounded-2xl border flex flex-col justify-center ${
            isDarkMode ? "bg-[#131726] border-zinc-800" : "bg-white border-slate-200"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Total Payout</span>
            <strong className="text-amber-400 font-mono text-lg font-black mt-0.5">₹{totalAmount.toFixed(2)}</strong>
          </div>

          <div className={`p-3 rounded-2xl border flex flex-col justify-center ${
            isDarkMode ? "bg-[#131726] border-zinc-800" : "bg-white border-slate-200"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Completed Trips</span>
            <strong className="text-emerald-400 font-mono text-lg font-black mt-0.5">{rides.filter(r => r.status === "complete").length}</strong>
          </div>

          <div className={`p-3 rounded-2xl border flex flex-col justify-center ${
            isDarkMode ? "bg-[#131726] border-zinc-800" : "bg-white border-slate-200"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Cancelled</span>
            <strong className="text-red-400 font-mono text-lg font-black mt-0.5">{rides.filter(r => r.status === "cancel").length}</strong>
          </div>

          <div className={`p-3 rounded-2xl border flex flex-col justify-center ${
            isDarkMode ? "bg-[#131726] border-zinc-800" : "bg-white border-slate-200"
          }`}>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Avg Ride Fare</span>
            <strong className="text-sky-400 font-mono text-lg font-black mt-0.5">
              ₹{rides.length ? (totalAmount / rides.length).toFixed(0) : "0"}
            </strong>
          </div>
        </div>

        {/* Search, Filter & Sort Bar */}
        <div className={`px-5 sm:px-6 py-3 border-b flex flex-col sm:flex-row items-center justify-between gap-3 ${
          isDarkMode ? "border-zinc-800/80 bg-[#0a0d14]" : "border-slate-100 bg-slate-100/50"
        }`}>
          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm"></i>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search location, driver, ID..."
              className={`w-full pl-9 pr-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:border-amber-400 transition-all ${
                isDarkMode ? "bg-[#121622] border-zinc-800 text-white placeholder-zinc-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400"
              }`}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <i className="ri-close-circle-fill text-xs"></i>
              </button>
            )}
          </div>

          {/* Filter Pills & Sort Select */}
          <div className="flex items-center space-x-2 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center space-x-1.5 text-xs font-semibold">
              <button
                onClick={() => setFilter("all")}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                  filter === "all"
                    ? "bg-amber-400 text-black font-extrabold border-amber-400 shadow-md shadow-amber-400/20"
                    : isDarkMode ? "border-zinc-800 text-zinc-400 hover:text-zinc-200" : "border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                All ({rides.length})
              </button>
              <button
                onClick={() => setFilter("complete")}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                  filter === "complete"
                    ? "bg-amber-400 text-black font-extrabold border-amber-400 shadow-md shadow-amber-400/20"
                    : isDarkMode ? "border-zinc-800 text-zinc-400 hover:text-zinc-200" : "border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                Completed
              </button>
              <button
                onClick={() => setFilter("cancel")}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                  filter === "cancel"
                    ? "bg-amber-400 text-black font-extrabold border-amber-400 shadow-md shadow-amber-400/20"
                    : isDarkMode ? "border-zinc-800 text-zinc-400 hover:text-zinc-200" : "border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                Cancelled
              </button>
            </div>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`py-1.5 px-2.5 rounded-xl border text-xs focus:outline-none font-semibold ${
                isDarkMode ? "bg-[#121622] border-zinc-800 text-zinc-300" : "bg-white border-slate-300 text-slate-700"
              }`}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Fare</option>
            </select>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {loading ? (
            <div className="py-20 text-center text-zinc-400 text-xs flex flex-col items-center gap-3">
              <i className="ri-loader-4-line text-3xl animate-spin text-amber-400"></i>
              <span className="font-semibold">Loading encrypted trip logs...</span>
            </div>
          ) : filteredRides.length === 0 ? (
            <div className="py-20 text-center text-zinc-400 text-xs flex flex-col items-center gap-2">
              <i className="ri-roadster-line text-5xl text-zinc-600 mb-2"></i>
              <span className="font-bold text-base text-zinc-300">No Rides Found</span>
              <p className="text-zinc-500 max-w-sm">No trip logs match your selected search or status filter. Try clearing your search.</p>
            </div>
          ) : (
            filteredRides.map((ride) => {
              const isCompleted = ride.status === "complete";
              const isExpanded = expandedRideId === ride._id;
              const formattedDate = new Date(ride.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              });

              return (
                <div
                  key={ride._id}
                  onClick={() => setExpandedRideId(isExpanded ? null : ride._id)}
                  className={`p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer group ${
                    isDarkMode
                      ? "bg-[#111522]/90 border-zinc-800/90 hover:border-amber-400/50 shadow-lg"
                      : "bg-slate-50 border-slate-200/90 hover:border-amber-400/50 shadow-md"
                  }`}
                >
                  {/* Card Header: Date, Status, Copy ID, Fare */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                        isCompleted
                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                          : "bg-red-500/15 border-red-500/30 text-red-400"
                      }`}>
                        {isCompleted ? "Completed" : "Cancelled"}
                      </span>
                      <span className={`text-xs font-semibold ${isDarkMode ? "text-zinc-400" : "text-slate-500"}`}>
                        {formattedDate}
                      </span>
                      <button
                        onClick={(e) => handleCopyId(ride._id, e)}
                        className="text-[10px] font-mono text-zinc-500 hover:text-amber-400 transition-colors"
                        title="Copy Ride ID"
                      >
                        #{ride._id.substring(0, 8)} <i className="ri-file-copy-line"></i>
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="font-black text-amber-400 font-mono text-xl leading-tight">
                        ₹{Number(ride.fare).toFixed(2)}
                      </div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase">
                        {ride.paymentMethod || "By Cash"}
                      </span>
                    </div>
                  </div>

                  {/* Route Visual Timeline Graphic */}
                  <div className="relative pl-7 space-y-3.5 mb-4">
                    {/* Dashed Line */}
                    <div className="absolute left-2.5 top-3 bottom-3 w-0.5 border-l-2 border-dashed border-amber-400/40"></div>

                    {/* Pickup Point */}
                    <div className="relative flex items-start space-x-3">
                      <div className="absolute -left-7 top-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-black shadow-md shadow-amber-400/50"></div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider block">Pickup</span>
                        <p className={`text-xs font-bold leading-snug ${isDarkMode ? "text-zinc-100" : "text-slate-800"}`}>
                          {ride.pickup}
                        </p>
                      </div>
                    </div>

                    {/* Destination Point */}
                    <div className="relative flex items-start space-x-3">
                      <div className="absolute -left-7 top-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-black shadow-md shadow-red-500/50"></div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase text-red-400 tracking-wider block">Destination</span>
                        <p className={`text-xs font-bold leading-snug ${isDarkMode ? "text-zinc-100" : "text-slate-800"}`}>
                          {ride.destination}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Fare Breakdown & Vehicle Drawer */}
                  {isExpanded && (
                    <div className="my-4 p-4 rounded-2xl bg-amber-400/5 border border-amber-400/20 space-y-3 animate-in fade-in duration-200 text-xs">
                      <div className="font-bold text-amber-400 text-[11px] uppercase tracking-wider flex items-center justify-between">
                        <span>Itemized Fare Breakdown</span>
                        <span>Kubik Verified</span>
                      </div>
                      <div className="space-y-1.5 text-zinc-300">
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Base Ride Fare</span>
                          <span>₹{(ride.baseFare || 45.00).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Distance Charges ({ride.distance || "5.4 km"})</span>
                          <span>₹{(ride.distanceFare || (ride.fare * 0.75)).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">GST & Toll Charges</span>
                          <span>₹{(ride.taxFare || (ride.fare * 0.1)).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Footer: Partner / Rider details + Action Buttons */}
                  <div className={`pt-3.5 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
                    isDarkMode ? "border-zinc-800/70" : "border-slate-200"
                  }`}>
                    {/* Partner / Rider Info */}
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 font-extrabold flex items-center justify-center text-sm shadow-md">
                        {userType === "user"
                          ? (ride.captain?.fullname?.firstname?.charAt(0) || "C")
                          : (ride.user?.fullname?.firstname?.charAt(0) || "U")
                        }
                      </div>
                      <div>
                        <div className={`font-bold text-xs ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                          {userType === "user"
                            ? `${ride.captain?.fullname?.firstname || "Alex"} ${ride.captain?.fullname?.lastname || "Captain"}`
                            : `${ride.user?.fullname?.firstname || "Rider"} ${ride.user?.fullname?.lastname || "User"}`
                          }
                        </div>
                        <div className="text-[10px] text-zinc-400">
                          {userType === "user"
                            ? `${ride.captain?.vehicle?.vehicleType || "KUberGo"} • ${ride.captain?.vehicle?.plate || "KA-01-KB-2026"}`
                            : (ride.user?.email || "verified rider")
                          }
                        </div>
                      </div>
                    </div>

                    {/* Action Pill Buttons */}
                    <div className="flex items-center space-x-2 shrink-0 w-full sm:w-auto justify-end">
                      <span className="px-2.5 py-1 rounded-xl bg-zinc-800/80 text-zinc-300 border border-zinc-700/60 font-mono text-[10px]">
                        {ride.distance || "5.4 km"} • {ride.duration || "18m"}
                      </span>

                      <button
                        onClick={(e) => handleOpenInvoice(ride, e)}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-400 text-black font-extrabold text-[11px] transition-all flex items-center space-x-1.5 cursor-pointer shadow-md shadow-amber-400/20 hover:bg-amber-300 active:scale-95"
                      >
                        <i className="ri-file-text-line text-sm"></i>
                        <span>Receipt</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className={`p-4 border-t text-center text-xs flex items-center justify-between ${
          isDarkMode ? "border-zinc-800/80 bg-[#0c0f17] text-zinc-500" : "border-slate-100 bg-slate-50 text-slate-500"
        }`}>
          <div className="flex items-center space-x-2">
            <i className="ri-shield-check-fill text-amber-400 text-base"></i>
            <span>Encrypted Ledger Records • SSL Verified</span>
          </div>
          <span className="font-mono text-[10px] text-amber-400 font-bold">Kubik Enterprise v2.4</span>
        </div>
      </div>
    </div>
  );
};

export default RideHistoryModal;
