import { ImageResponse } from "next/og";

export const alt =
  "FreelanceHub connects freelance work, talent, services, and project management";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 82px",
          color: "#ffffff",
          background:
            "linear-gradient(125deg, #100c2b 0%, #21184a 54%, #09090f 100%)",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -150,
            width: 520,
            height: 520,
            borderRadius: 260,
            background: "rgba(132, 108, 255, 0.22)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 180,
            bottom: -240,
            width: 420,
            height: 420,
            borderRadius: 210,
            background: "rgba(69, 108, 255, 0.14)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#6553ed",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            FH
          </div>
          <div
            style={{
              marginLeft: 16,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            FreelanceHub
          </div>
        </div>
        <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#c5baff",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Freelance work, in sync
          </div>
          <div
            style={{
              maxWidth: 950,
              marginTop: 22,
              fontSize: 68,
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: -3,
            }}
          >
            Find talent. Build great work.
          </div>
          <div
            style={{
              marginTop: 24,
              color: "#d4d0e8",
              fontSize: 25,
              lineHeight: 1.4,
            }}
          >
            Services, milestones, and projects together in one workspace.
          </div>
        </div>
      </div>
    ),
    size
  );
}
