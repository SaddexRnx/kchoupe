import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AppShell } from "@/components/app-shell";
import { SupportPage } from "@/components/pages/support";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/support")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Support — KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/support` }],
  }),
  component: () => (
    <AppShell active="support">
      <SupportPage />
    </AppShell>
  ),
});
