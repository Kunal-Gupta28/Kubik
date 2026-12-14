import { useEffect } from "react";
import { Routes, createRoutesFromChildren, matchRoutes, useLocation } from "react-router-dom";

// Remember only registered destinations, including across address-bar navigation.
export default function RememberedRoutes({ children }) {
  const location = useLocation();
  const matches = matchRoutes(createRoutesFromChildren(children), location);
  const valid = matches?.at(-1)?.route.path !== "*" && !!matches;
  useEffect(() => {
    if (!valid) return;
    try {
      sessionStorage.setItem("kubik:last-page", location.pathname + location.search + location.hash);
    } catch { /* History navigation remains available without storage. */ }
  }, [valid, location.pathname, location.search, location.hash]);
  return <Routes>{children}</Routes>;
}
