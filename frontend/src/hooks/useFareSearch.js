import { useState } from 'react';
import { useRideContext } from '../context/RideContext';
import { vehicleCategories } from '../lib/rideOptions';

// Pickup / destination / vehicle state for the public booking cards
export const useFareSearch = () => {
  const { setPickup: setGlobalPickup, setDestination: setGlobalDestination, setVehicleInfo, setFare: setGlobalFare } = useRideContext();

  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [activeInput, setActiveInput] = useState(null); // 'pickup' | 'destination' | null
  const [selectedVehicle, setSelectedVehicle] = useState('go');
  const [isCalculated, setIsCalculated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearchPrices = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !destination.trim()) {
      setErrorMsg('Please enter both pickup and destination locations.');
      return;
    }
    setErrorMsg('');
    setGlobalPickup(pickup);
    setGlobalDestination(destination);
    setIsCalculated(true);
  };

  // Stores the chosen ride in RideContext and returns it
  const commitBooking = (vehicleId = selectedVehicle) => {
    const chosen = vehicleCategories.find((v) => v.id === vehicleId) || vehicleCategories[1];
    setVehicleInfo(chosen);
    setGlobalFare(chosen.numericPrice);
    setGlobalPickup(pickup);
    setGlobalDestination(destination);
    return chosen;
  };

  const swapLocations = () => {
    setPickup(destination);
    setDestination(pickup);
    setErrorMsg('');
  };

  const selectSuggestion = (location) => {
    if (activeInput === 'pickup') setPickup(location);
    else setDestination(location);
    setActiveInput(null);
  };

  return {
    pickup, setPickup,
    destination, setDestination,
    activeInput, setActiveInput,
    selectedVehicle, setSelectedVehicle,
    isCalculated, setIsCalculated,
    errorMsg, setErrorMsg,
    handleSearchPrices,
    commitBooking,
    swapLocations,
    selectSuggestion,
  };
};
