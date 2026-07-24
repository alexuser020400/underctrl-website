import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Under Ctrl — Digital Services";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#16191c",
          backgroundImage:
            "radial-gradient(circle at 78% 25%, rgba(55,223,255,0.16), transparent 55%), radial-gradient(circle at 12% 85%, rgba(201,255,61,0.12), transparent 50%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 20,
              backgroundColor: "rgba(255,255,255,0.06)",
              color: "#c9ff3d",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            UC
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 32, fontWeight: 700, color: "#f3f4f1" }}>
              Under Ctrl
            </span>
            <span
              style={{
                fontSize: 15,
                letterSpacing: 4,
                color: "rgba(243,244,241,0.55)",
              }}
            >
              DIGITAL SERVICES
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 52,
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#f3f4f1",
            maxWidth: 920,
          }}
        >
          {t("title")}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 26,
            color: "#a7afb7",
            maxWidth: 820,
          }}
        >
          {t("description")}
        </div>
      </div>
    ),
    { ...size },
  );
}
