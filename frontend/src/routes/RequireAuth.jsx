import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Loader from "../components/common/Loader";
import { useUserContext } from "../context/UserContext";
import { useCaptainContext } from "../context/CaptainContext";
import { apiUrl, ROLE_KEY } from "../lib/api";

// Renders the nested routes only for a signed in user or captain
const RequireAuth = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useUserContext();
  const { setCaptain } = useCaptainContext();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const setProfile = role === "captain" ? setCaptain : setUser;

    axios
      .get(apiUrl(`/${role}s/profile`))
      .then((response) => {
        localStorage.setItem(ROLE_KEY, role);
        setProfile(response.data);
        setIsLoading(false);
      })
      .catch(() => {
        localStorage.removeItem(ROLE_KEY);
        // state carries the booking a signed out rider had started
        navigate(`/${role}s/login`, { state: location.state, replace: true });
      });
  }, []);

  if (isLoading) {
    return (
      <div className="h-[100dvh] w-full flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  return <Outlet />;
};

export default RequireAuth;
