import { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "remixicon/fonts/remixicon.css";
import axios from "axios";

// Components
import AppShell from "../../components/ui/AppShell";
import Button from "../../components/ui/Button";
import ListRow from "../../components/ui/ListRow";
import RouteSummary from "../../components/ui/RouteSummary";
import StepHeader from "../../components/ui/StepHeader";
import ErrorBanner from "../../components/common/ErrorBanner";
import LiveTracking from "../../components/ride/LiveTracking";
import SidebarHeader from "../../components/layout/SidebarHeader";
import LocationInput from "../../components/user/LocationInput";
import LocationSearchPanel from "../../components/user/LocationSearchPanel";
import Vehicle from "../../components/user/Vehicle";
import LookingForDriver from "../../components/user/LookingForDriver";
import WaitingForDriver from "../../components/user/WaitingForDriver";

// Contexts
import { SocketContext } from "../../context/socketContext";
import { UserDataContext } from "../../context/UserContext";
import { useRideContext } from "../../context/RideContext";
import { apiUrl } from "../../lib/api";
import { getPosition } from "../../lib/location";

// Order of the booking steps, used by the progress bar
const STEPS = {
  search: { number: 1, title: "Where to?" },
  choose: { number: 2, title: "Choose a ride" },
  searching: { number: 3, title: "Finding your captain", subtitle: "This usually takes a moment" },
  arriving: { number: 4, title: "Your captain is on the way" },
};

const readRecent = () => JSON.parse(localStorage.getItem("recentSearches") || "[]");

const Home = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserDataContext);
  const { socket } = useContext(SocketContext);
  const {
    pickup, setPickup,
    destination, setDestination,
    setRide, setVehicleInfo,
    distance, duration,
  } = useRideContext();

  const [step, setStep] = useState("search");
  const [activeField, setActiveField] = useState("destination");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recent, setRecent] = useState(readRecent);
  const [vehicle, setVehicle] = useState(null);
  const [locating, setLocating] = useState(false);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");
  const rideIdRef = useRef(null);

  // Resolves to the address of the current position, or "" after showing why it failed
  const locateMe = async () => {
    setLocating(true);
    setError("");
    let address = "";
    try {
      const { coords } = await getPosition();
      const response = await axios.get(apiUrl("/maps/getReverseGeocode"), {
        params: { userCoordinates: `${coords.latitude}, ${coords.longitude}` },
      });
      address = response.data?.address || "";
      if (!address) setError("No address found here. Please type your pickup.");
    } catch (err) {
      console.warn("Could not get current location:", err.message);
      setError(
        err.code === 1
          ? "Location access is blocked. Allow it in your browser or type your pickup."
          : "Could not get your location. Please type your pickup."
      );
    }
    if (address) setPickup(address);
    setLocating(false);
    return address;
  };

  // Suggestions wait until typing pauses
  useEffect(() => {
    if (query.length <= 2) {
      setSuggestions([]);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const response = await axios.get(apiUrl("/maps/get-suggestion"), {
          params: { input: query },
        });
        if (!cancelled) setSuggestions(response.data);
      } catch (err) {
        console.error("Error fetching suggestions:", err);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const typeInto = (setValue) => (e) => {
    setValue(e.target.value);
    setQuery(e.target.value);
  };

  const selectAddress = (address) => {
    if (activeField === "pickup") {
      setPickup(address);
      setActiveField("destination");
    } else {
      setDestination(address);
    }
    const updated = [address, ...recent.filter((item) => item !== address)].slice(0, 4);
    setRecent(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
    setQuery("");
  };

  // The riding screens draw the route from the saved coordinates
  const saveCoordinates = async (from, to) => {
    try {
      const response = await axios.get(apiUrl("/maps/getAddressCoordinates"), {
        params: { pickup: from, destination: to },
      });
      localStorage.setItem("coordinates", JSON.stringify(response.data));
    } catch (err) {
      console.error("Error fetching coordinates:", err.response?.data || err.message);
    }
  };

  const seePrices = async (e) => {
    e.preventDefault();
    if (!destination) return;
    const from = pickup || (await locateMe());
    if (!from) return;
    setVehicle(null);
    setError("");
    setStep("choose");
    saveCoordinates(from, destination);
  };

  const confirmRide = async () => {
    setBooking(true);
    setError("");
    setVehicleInfo(vehicle);
    try {
      const response = await axios.post(
        apiUrl("/rides/create"),
        { pickupPoint: pickup, destination, fare: vehicle.fare, distance, duration }
      );
      rideIdRef.current = response.data._id;
      // A captain may already have accepted by the time this returns
      setStep((current) => (current === "arriving" ? current : "searching"));
    } catch (err) {
      console.error("Error creating ride:", err);
      setError("Could not book this ride. Please try again.");
    } finally {
      setBooking(false);
    }
  };

  // Used by the Cancel button and by the search timer
  const stopSearch = async (message = "") => {
    try {
      await axios.post(apiUrl("/rides/cancel"), { rideId: rideIdRef.current });
    } catch (err) {
      // 409: a captain accepted just now, "ride-confirmed" moves the screen on
      if (err.response?.status === 409) return;
      console.error("Error cancelling ride:", err);
    }
    setError(message);
    setStep((current) => (current === "searching" ? "choose" : current));
  };

  const resetRideState = () => {
    setPickup("");
    setDestination("");
    setRide(null);
  };

  useEffect(() => {
    resetRideState();
    return resetRideState;
  }, []);

  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join", { userType: "user", userId: user._id });

    socket.on("ride-confirmed", (ride) => {
      setRide(ride);
      setStep("arriving");
    });

    socket.on("ride-start", (ride) => {
      navigate("/users/riding", { state: { ride } });
    });

    return () => {
      socket.off("ride-confirmed");
      socket.off("ride-start");
      setRide(null);
    };
  }, [user]);

  const { number, title, subtitle } = STEPS[step];

  const footer = {
    search: (
      <Button type="submit" form="trip-form" disabled={!destination} loading={locating}>
        See prices
      </Button>
    ),
    choose: (
      <Button onClick={confirmRide} disabled={!vehicle} loading={booking}>
        {vehicle ? `Confirm ${vehicle.vehicleType} · ₹${vehicle.fare}` : "Confirm ride"}
      </Button>
    ),
    searching: (
      <Button variant="danger" onClick={() => stopSearch()}>
        Cancel request
      </Button>
    ),
  }[step];

  return (
    <AppShell
      header={<SidebarHeader userType="user" />}
      footer={footer}
      map={<LiveTracking pickup={pickup} destination={destination} userType="user" />}
    >
      <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        <StepHeader
          step={number}
          total={4}
          title={title}
          subtitle={subtitle}
          onBack={step === "choose" ? () => setStep("search") : undefined}
        />

        {step === "search" && (
          <>
            <form id="trip-form" onSubmit={seePrices} className="px-5 space-y-2">
              <LocationInput
                markerClassName="rounded-full"
                placeholder={locating ? "Finding your location..." : "Pickup location (current location if empty)"}
                value={pickup}
                onFocus={() => setActiveField("pickup")}
                onChange={typeInto(setPickup)}
              />
              <LocationInput
                markerClassName=""
                placeholder="Where to?"
                value={destination}
                autoFocus
                onFocus={() => setActiveField("destination")}
                onChange={typeInto(setDestination)}
              />
              <button type="submit" hidden />
            </form>

            {activeField === "pickup" && (
              <div className="px-2 pt-2">
                <ListRow
                  icon={locating ? "ri-loader-4-line animate-spin" : "ri-crosshair-2-line"}
                  title="Use current location"
                  onClick={async () => {
                    if (await locateMe()) setActiveField("destination");
                  }}
                />
              </div>
            )}

            {error && (
              <div className="px-5 pt-3">
                <ErrorBanner message={error} className="px-4 py-3 border-red-500/30 text-sm" iconClassName="ri-error-warning-line" />
              </div>
            )}

            <LocationSearchPanel suggestions={suggestions} recent={recent} onSelect={selectAddress} />
          </>
        )}

        {step === "choose" && (
          <div className="px-5 pb-5 space-y-4">
            <RouteSummary pickup={pickup} destination={destination} />
            {error && (
              <ErrorBanner message={error} className="px-4 py-3 border-red-500/30 text-sm" iconClassName="ri-error-warning-line" />
            )}
            <Vehicle selected={vehicle?.vehicleType} onSelect={setVehicle} />
          </div>
        )}

        {step === "searching" && (
          <div className="px-5 pb-5">
            <LookingForDriver onTimeout={() => stopSearch("No captain found. Please try again.")} />
          </div>
        )}

        {step === "arriving" && (
          <div className="px-5 pb-5">
            <WaitingForDriver />
          </div>
        )}
      </motion.div>
    </AppShell>
  );
};

export default Home;
