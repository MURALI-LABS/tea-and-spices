const Spinner = ({ size = "md", light = false }) => {
  const sizeClass =
    size === "sm" ? "h-4 w-4 border-2" : "h-5 w-5 border-2";

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block animate-spin rounded-full border-transparent ${sizeClass} ${
        light ? "border-white/40 border-t-white" : "border-leaf-200 border-t-leaf-600"
      }`}
    />
  );
};

export default Spinner;
