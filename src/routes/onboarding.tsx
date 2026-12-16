import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { Onboarding } from "@/components/marketing/onboarding";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/onboarding")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Welcome to KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/onboarding` }],
  }),
  component: Onboarding,
});