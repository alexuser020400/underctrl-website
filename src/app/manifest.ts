import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Under Ctrl Digital Services",
    short_name: "Under Ctrl",
    start_url: "/",
    display: "standalone",
    background_color: "#16191c",
    theme_color: "#16191c",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
