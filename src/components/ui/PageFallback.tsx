export function PageFallback() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "40vh",
      }}
    >
      <span className="spinner" aria-label="Loading page…" />
    </div>
  );
}
