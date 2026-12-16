import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AppShell } from "@/components/app-shell";
import { Dashboard } from "@/components/dashboard";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/dashboard")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Dashboard — KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/dashboard` }],
  }),
  component: () => (
    <AppShell active="dashboard">
      <Dashboard />
    </AppShell>
  ),
});