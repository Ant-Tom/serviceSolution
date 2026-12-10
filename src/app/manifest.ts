import type { MetadataRoute } from "next";
import { company } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.fullName,
    short_name: company.name,
    description: company.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#f3f5f6",
    theme_color: "#14232b",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
