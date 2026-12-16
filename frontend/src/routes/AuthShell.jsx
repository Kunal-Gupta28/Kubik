import { Outlet } from "react-router-dom";
import { SocketProvider } from "../context/socketContext";
import { RideContextProvider } from "../context/RideContext";

const AuthShell = () => (
  <SocketProvider>
    <RideContextProvider>
      <Outlet />
    </RideContextProvider>
  </SocketProvider>
);

export default AuthShell;
