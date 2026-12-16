import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";
import UserContext from "./context/UserContext.jsx";
import CaptainContextProvider from "./context/CaptainContext.jsx";
import "./index.css";
import "./styles/install";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <CaptainContextProvider>
        <UserContext>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </UserContext>
      </CaptainContextProvider>
    </ErrorBoundary>
  </StrictMode>
);
