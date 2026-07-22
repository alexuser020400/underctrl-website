import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="el">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#16191c",
          color: "#f3f4f1",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <p style={{ color: "#c9ff3d", fontSize: "4rem", fontWeight: 600, margin: 0 }}>
            404
          </p>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 600, margin: "1rem 0" }}>
            Αυτή η σελίδα δεν υπάρχει. / This page doesn&apos;t exist.
          </h1>
          <Link
            href="/el"
            style={{
              display: "inline-block",
              marginTop: "1rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "9999px",
              background: "#c9ff3d",
              color: "#16191c",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Αρχική / Home
          </Link>
        </div>
      </body>
    </html>
  );
}
