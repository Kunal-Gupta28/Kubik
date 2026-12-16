import { AlertCircle } from "lucide-react";

// Red alert strip shown above a form; size and spacing come from the caller
const ErrorBanner = ({ message, className }) => (
  <div className={`rounded-xl bg-red-500/10 border text-red-500 flex items-center space-x-2 ${className}`}>
    <AlertCircle size={16} className="shrink-0" />
    <span>{message}</span>
  </div>
);

export default ErrorBanner;
