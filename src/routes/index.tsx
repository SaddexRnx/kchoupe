import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/marketing/landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KC — Your AI Workforce for Commerce" },
      { name: "description", content: "Build, train, and deploy AI employees that sell, support, and grow your store 24/7. Made for North Africa first." },
      { property: "og:title", content: "KC — Your AI Workforce for Commerce" },
      { property: "og:description", content: "Build, train, and deploy AI employees that sell, support, and grow your store 24/7. Made for North Africa first." },
      { property: "og:url", content: "https://kchoupe.lovable.app/" },
      { property: "og:image", content: "https://kchoupe.lovable.app/og-image.jpg" },
      { name: "twitter:image", content: "https://kchoupe.lovable.app/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://kchoupe.lovable.app/" }],
  }),

  component: Landing,
});