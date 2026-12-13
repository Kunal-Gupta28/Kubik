import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import RideDetails from "../ride/RideDetails";
import {useCaptainContext} from '../../context/CaptainContext' 

const FinishRide = (props) => {
  const {ride} = useCaptainContext()

  const navigate = useNavigate();

  async function endRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/end-ride`,
      {
        rideId: ride._id,
      },
      { headers: { Authorization: `bearer ${localStorage.getItem("token")}` } }
    );

    if (response.status === 200) {
      navigate("/captains/home");
    }
  }
  return (
    <div className="w-full bg-[#0d0d12]/95 text-white p-5 sm:p-6 rounded-t-3xl border-t border-zinc-800/90 backdrop-blur-2xl shadow-2xl space-y-4">
      <div className="text-center cursor-pointer" onClick={() => props.setFinishRidePanel(false)}>
        <i className="ri-arrow-down-wide-fill text-2xl text-zinc-500 hover:text-white transition-colors"></i>
      </div>

      <div className="text-center space-y-1">
        <h2 className="text-xl font-black text-white">
          Complete Passenger Drop-off
        </h2>
        <p className="text-xs text-zinc-400 font-medium">Verify fare payment collection upon arrival</p>
      </div>

      {/* Trip Fare Card */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-[#06C167]/15 border border-[#06C167]/30 text-[#06C167] flex items-center justify-center">
            <i className="ri-map-pin-2-fill text-xl"></i>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">Destination Reached</h3>
            <p className="text-xs text-zinc-400 font-medium">4.2 km total distance</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xl font-black text-[#06C167] font-mono block">
            ₹{ride?.fare || "180"}
          </span>
          <span className="text-[9px] font-extrabold uppercase text-zinc-400">Total Collectible</span>
        </div>
      </div>

      <div className="rounded-2xl p-3 border border-zinc-800/80 bg-zinc-900/40">
        <RideDetails userType="captain" />
      </div>

      {/* Confirm button */}
      <button
        onClick={endRide}
        className="w-full py-3.5 bg-[#06C167] hover:bg-[#05a85a] rounded-2xl text-black font-extrabold text-sm text-center transition-all shadow-lg shadow-emerald-500/20 btn-shimmer btn-interactive cursor-pointer active:scale-95"
      >
        Finish Ride & Collect Payment
      </button>
    </div>
  );
};

export default FinishRide;
