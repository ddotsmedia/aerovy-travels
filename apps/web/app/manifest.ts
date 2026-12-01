import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Aerovy Travels",
    short_name: "Aerovy",
    description: "Flights, hotels, visas and holidays from Abu Dhabi and Dubai.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#4A1420",
    theme_color: "#6B1E2E",
    icons: [
      { src: "/brand/icon-180.png", sizes: "180x180", type: "image/png", purpose: "any" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/brand/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
