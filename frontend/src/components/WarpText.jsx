const WarpText = ({ children, className = "", isVisible = false, delay = 0 }) => {
  return (
    <span
      className={`warp-text-wrapper ${className} ${isVisible ? "warp-visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </span>
  );
};

export default WarpText;
