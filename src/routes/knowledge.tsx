import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AppShell } from "@/components/app-shell";
import { Knowledge } from "@/components/pages/knowledge";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/knowledge")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Knowledge — KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/knowledge` }],
  }),
  component: () => (
    <AppShell active="knowledge">
      <Knowledge />
    </AppShell>
  ),
});