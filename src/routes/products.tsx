import { createFileRoute } from "@tanstack/react-router";
import { setNoIndexHeader } from "@/lib/noindex";
import { AppShell } from "@/components/app-shell";
import { Products } from "@/components/pages/products";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/products")({
  beforeLoad: () => setNoIndexHeader(),
  head: () => ({
    meta: [
      { title: "Products — KC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/products` }],
  }),
  component: () => (
    <AppShell active="products">
      <Products />
    </AppShell>
  ),
});