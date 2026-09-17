import axios from "axios";
import { useState, useEffect } from "react";
import { useRideContext } from "../context/RideContext";

const Vehicle = ({
  vehiclePanelOpen,
  setConfirmRidePanel,
  setVehiclePanelOpen,
}) => {
  const [fares, setFares] = useState({});
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const { pickup, destination, setVehicleInfo, setDistance, setDuration } = useRideContext();

  // vehicle options
  const vehicleOptions = [
    {
      image: "/images/UberSelect-White.webp",
      vehicleType: "KUberGo",
      capacity: 4,
      minsAway: 2,
      description: "Affordable, compact rides for daily commute",
    },
    {
      image: "/images/UberMoto.webp",
      vehicleType: "MOTO",
      capacity: 1,
      minsAway: 3,
      description: "Fast & affordable motorcycle rides",
    },
    {
      image: "/images/UberComfort-Premium.webp",
      vehicleType: "Premier",
      capacity: 4,
      minsAway: 2,
      description: "Comfortable sedans, top-rated drivers",
    },
    {
      image: "/images/UberAuto.webp",
      vehicleType: "KUberAuto",
      capacity: 3,
      minsAway: 5,
      description: "Hassle-free, doorstep auto rides",
    },
  ];

  // get fare
  useEffect(() => {
    const fetchFares = async () => {
      if (!pickup || !destination) return;

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/rides/get-fare`,
          {
            params: { pickup, destination },
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const fareObj = {};
        response.data.fares.forEach(({ vehicleType, fare }) => {
          fareObj[vehicleType] = fare;
        });
        setFares(fareObj);
        setDistance(response.data.distanceTime.distance);
        setDuration(response.data.distanceTime.duration);
      } catch (error) {
        console.error("Error fetching fares:", error);
      }
    };

    fetchFares();
  }, [pickup, destination, vehiclePanelOpen]);

  return (
    <div className="w-full my-1 overflow-y-auto no-scrollbar space-y-3">
      {/* Header Tag Bar */}
      <div className="flex items-center justify-between px-1 mb-2">
        <span className="text-xs font-bold text-slate-400 dark:text-zinc-400 uppercase tracking-widest">
          Available Options
        </span>
        <span className="text-[11px] font-extrabold text-amber-500 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-400/15 px-3 py-1 rounded-full border border-amber-500/30 dark:border-amber-400/30 uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
          <i className="ri-flashlight-fill text-amber-500 dark:text-amber-400 text-xs"></i>
          Upfront Fares
        </span>
      </div>

      {/* Vehicle Options List */}
      <div className="space-y-3">
        {vehicleOptions.map((vehicle) => {
          const isSelected = selectedVehicle === vehicle.vehicleType;
          const fare = fares[vehicle.vehicleType] ?? "--";

          return (
            <div
              key={vehicle.vehicleType}
              onClick={() => {
                setVehicleInfo({
                  ...vehicle,
                  fare,
                });
                setSelectedVehicle(vehicle.vehicleType);
                setVehiclePanelOpen(false);
                setConfirmRidePanel(true);
              }}
              className={`
                relative flex items-center p-4 sm:p-4.5 rounded-3xl cursor-pointer
                transition-all duration-300 border group active:scale-[0.98]
                ${isSelected 
                  ? "bg-gradient-to-r from-amber-500/15 via-slate-900/95 to-amber-500/10 dark:from-amber-500/20 dark:via-[#141A29] dark:to-amber-500/15 border-2 border-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.22)] ring-2 ring-amber-400/30" 
                  : "bg-white dark:bg-[#121724]/90 hover:bg-slate-50 dark:hover:bg-[#182033] border-slate-200/90 dark:border-zinc-800/90 hover:border-amber-400/60 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.06)] hover:shadow-xl"
                }
              `}
            >
              {/* Vehicle Image Container */}
              <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center p-2 bg-slate-900 dark:bg-zinc-950 rounded-2xl border border-slate-800 dark:border-zinc-800 shadow-inner group-hover:border-amber-400/50 transition-colors">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300 filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]"
                  src={vehicle.image}
                  alt={vehicle.vehicleType}
                />
              </div>

              {/* Vehicle Details */}
              <div className="flex-1 px-4 min-w-0 space-y-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-black text-base text-slate-900 dark:text-white tracking-tight truncate">
                    {vehicle.vehicleType}
                  </h4>
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700/80 flex-shrink-0">
                    <i className="ri-user-fill text-[10px] text-amber-500 dark:text-amber-400"></i>
                    <span>{vehicle.capacity}</span>
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="inline-flex items-center space-x-1 text-[11px] font-extrabold text-[#06C167] bg-[#06C167]/15 px-2.5 py-0.5 rounded-full border border-[#06C167]/30">
                    <i className="ri-time-line text-xs"></i>
                    <span>{vehicle.minsAway} mins away</span>
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium leading-relaxed truncate pt-0.5">
                  {vehicle.description}
                </p>
              </div>

              {/* Fare & CTA Action */}
              <div className="text-right flex-shrink-0 pl-2 flex flex-col items-end justify-center space-y-1.5">
                <p className="font-black text-2xl text-slate-900 dark:text-amber-400 font-mono tracking-tight drop-shadow-[0_2px_4px_rgba(245,158,11,0.2)]">
                  ₹{fare}
                </p>
                <div className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black shadow-md shadow-amber-400/25 flex items-center gap-1 group-hover:scale-105 transition-all cursor-pointer">
                  <span>Select</span>
                  <i className="ri-arrow-right-s-line text-sm font-bold"></i>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Vehicle;
