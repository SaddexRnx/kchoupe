import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AppShell } from "@/components/app-shell";
import { Conversations } from "@/components/pages/conversations";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/conversations")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Conversations — KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/conversations` }],
  }),
  component: () => (
    <AppShell active="conversations">
      <Conversations />
    </AppShell>
  ),
});