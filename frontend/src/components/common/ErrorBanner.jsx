// Red alert strip shown above a form; size and spacing come from the caller
const ErrorBanner = ({ message, className, iconClassName }) => (
  <div className={`rounded-xl bg-red-500/10 border text-red-500 flex items-center space-x-2 ${className}`}>
    <i className={iconClassName}></i>
    <span>{message}</span>
  </div>
);

export default ErrorBanner;
