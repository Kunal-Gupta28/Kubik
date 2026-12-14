import { Navigate, useLocation } from "react-router-dom";

// Sends an old URL to its real one without losing the query, hash or state
const Redirect = ({ to }) => {
  const { search, hash, state } = useLocation();

  return <Navigate to={{ pathname: to, search, hash }} state={state} replace />;
};

export default Redirect;
