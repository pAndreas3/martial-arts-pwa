import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Martial Arts Student App",
    short_name: "MA Student",
    description: "Progressive Web App for martial arts school students",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0891b2",
    icons: [
      {
        src: "/icon-192x192.jpg",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.jpg",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
