import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AuthPage } from "@/components/marketing/auth";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/signup")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Create your workspace — KC" },
      { name: "description", content: "Start a 14-day free trial and launch your first AI employee in minutes." },
      { property: "og:title", content: "Create your workspace — KC" },
      { property: "og:description", content: "Start a 14-day free trial and launch your first AI employee in minutes." },
      { property: "og:url", content: `${SITE_URL}/signup` },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/signup` }],
  }),

  component: () => <AuthPage mode="signup" />,
});