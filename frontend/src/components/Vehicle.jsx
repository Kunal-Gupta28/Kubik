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
    <div className="w-full my-2 overflow-y-auto no-scrollbar rounded-3xl">
      <div className="flex flex-col space-y-3 p-4">
        <div className="flex items-center justify-between px-1 mb-1">
          <h3 className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
            Available Rides
          </h3>
          <span className="text-[11px] font-bold text-[#06C167] bg-[#06C167]/15 px-2.5 py-1 rounded-full border border-[#06C167]/30 uppercase tracking-widest">
            Upfront Fares
          </span>
        </div>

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
                relative flex items-center p-3.5 rounded-2xl cursor-pointer
                transition-all duration-300 ease-in-out border group active:scale-[0.98]
                ${isSelected 
                  ? "bg-[#06C167]/15 shadow-xl border-[#06C167] ring-1 ring-[#06C167]/50" 
                  : "bg-white/80 dark:bg-zinc-900/70 hover:bg-white dark:hover:bg-zinc-800/90 border-slate-200 dark:border-zinc-800/80 hover:border-emerald-500/40"
                }
              `}
            >
              {/* Vehicle Image */}
              <div className="w-16 h-14 flex-shrink-0 flex items-center justify-center p-1 bg-slate-100 dark:bg-zinc-950/60 rounded-xl border border-slate-200/50 dark:border-white/5">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src={vehicle.image}
                  alt={vehicle.vehicleType}
                />
              </div>

              {/* Vehicle Details */}
              <div className="flex-1 px-3.5 min-w-0">
                <div className="flex items-center space-x-2 mb-0.5">
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white tracking-tight truncate">
                    {vehicle.vehicleType}
                  </h4>
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-white/10 flex-shrink-0">
                    <i className="ri-user-fill text-[10px] text-[#06C167]"></i>
                    <span>{vehicle.capacity}</span>
                  </span>
                </div>
                <p className="text-[11px] font-bold text-[#06C167] flex items-center mb-0.5">
                  <i className="ri-time-line mr-1"></i>
                  <span>{vehicle.minsAway} mins away</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium leading-tight">
                  {vehicle.description}
                </p>
              </div>

              {/* Fare */}
              <div className="text-right flex-shrink-0 pl-2">
                <p className="font-black text-xl text-slate-900 dark:text-white tracking-tight">
                  ₹{fare}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Vehicle;
