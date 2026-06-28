export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#09090B",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "system-ui",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          fontWeight: 700,
          marginBottom: "1rem",
        }}
      >
        Claude Insight
      </h1>

      <p
        style={{
          fontSize: "1.3rem",
          opacity: 0.8,
          marginBottom: "2rem",
        }}
      >
        Know Your Claude.
      </p>

      <button
        style={{
          background: "#7C3AED",
          color: "white",
          border: "none",
          padding: "16px 28px",
          borderRadius: "12px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Coming Soon 🚀
      </button>
    </main>
  );
}