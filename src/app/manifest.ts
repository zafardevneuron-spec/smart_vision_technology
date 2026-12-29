import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Smart Technologies — Telecom & IT, Energy & Power, Manpower Services KSA",
    short_name: "Smart Technologies",
    description:
      "Jeddah-based telecom & IT solutions, Solar World & 380kV/110kV power infrastructure works, and technical manpower contractor across Saudi Arabia.",
    start_url: "/",
    display: "standalone",
    background_color: "#021622",
    theme_color: "#003751",
    icons: [
      {
        src: "/brand/logo-emblem.png",
        sizes: "207x206",
        type: "image/png",
      },
    ],
  };
}

