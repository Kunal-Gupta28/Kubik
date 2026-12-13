const FieldCaption = ({ className = "", children }) => (
  <span className={`text-xs text-gray-500 dark:text-gray-400 block font-medium ${className}`}>
    {children}
  </span>
);

export default FieldCaption;
