import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { AnalyticsProvider } from "./context/AnalyticsContext";
import ScrollToTop from "./components/layout/ScrollToTop";
import ErrorBoundary from "./components/common/ErrorBoundary";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <ThemeProvider>
      <AnalyticsProvider>
        
        {/* Scrolls to the top whenever the route changes. */}
        <ScrollToTop />
        <ErrorBoundary>
          <AppRoutes />
        </ErrorBoundary>

        {/* notification */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000, // Reduced duration for better UX
            style: {
              background: "#333",
              color: "#fff",
            },
            success: {
              theme: {
                primary: "#4aed88",
              },
            },
            error: {
              theme: {
                primary: "#ff4b4b",
              },
            },
          }}
        />
      </AnalyticsProvider>
    </ThemeProvider>
  );
}

export default App;
