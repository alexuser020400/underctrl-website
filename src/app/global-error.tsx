"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1.5rem",
          backgroundColor: "#16191c",
          color: "#f3f4f1",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "1.5rem",
        }}
      >
        <div>
          <p style={{ margin: 0, fontSize: "1.25rem", fontWeight: 600 }}>
            Something went wrong. / Κάτι πήγε στραβά.
          </p>
          <p style={{ marginTop: "0.5rem", color: "#a7afb7" }}>
            Please try again, or email hello@underctrl.gr.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          style={{
            minHeight: 44,
            padding: "0 1.5rem",
            borderRadius: 999,
            border: "none",
            backgroundColor: "#c9ff3d",
            color: "#111315",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Retry / Ξαναδοκίμασε
        </button>
      </body>
    </html>
  );
}
