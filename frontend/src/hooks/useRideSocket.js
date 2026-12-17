import { useEffect } from "react";

const useRideSocket = ({ socket, user, setRide, setStep, navigate }) => {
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
};

export default useRideSocket;
