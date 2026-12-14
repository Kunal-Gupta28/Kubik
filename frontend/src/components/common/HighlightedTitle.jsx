import { useTheme } from "../../context/ThemeContext";

// Keep the full heading as one text node when no highlight is needed.
const HighlightedTitle = ({ children, phrase = children }) => {
  const { isDarkMode } = useTheme();
  const start = children.indexOf(phrase);
  if (isDarkMode || start === -1) return children;

  return (
    <>
      {children.slice(0, start)}
      <span className="day-mark">{phrase}</span>
      {children.slice(start + phrase.length)}
    </>
  );
};

export default HighlightedTitle;
