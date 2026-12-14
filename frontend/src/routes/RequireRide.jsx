import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useRideContext } from "../context/RideContext";

// Trip screens need a ride; typing the URL directly goes back home
const RequireRide = ({ home }) => {
  const { state } = useLocation();
  const { ride } = useRideContext();

  return state?.ride || ride ? <Outlet /> : <Navigate to={home} replace />;
};

export default RequireRide;
