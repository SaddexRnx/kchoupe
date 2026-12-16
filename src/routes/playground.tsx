import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AppShell } from "@/components/app-shell";
import { Playground } from "@/components/pages/playground";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/playground")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Playground — KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/playground` }],
  }),
  component: () => (
    <AppShell active="playground">
      <Playground />
    </AppShell>
  ),
});