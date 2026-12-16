# KC

A sales and customer support workspace for shops in Algeria, Morocco and Tunisia. It brings WhatsApp, Instagram, Messenger and Telegram into one inbox, answers customers in Darija, French or English, and turns the chat into a cash-on-delivery order.

[![CI](https://github.com/SaddexRnx/kchoupe/actions/workflows/ci.yml/badge.svg)](https://github.com/SaddexRnx/kchoupe/actions/workflows/ci.yml)

![KC dashboard](docs/screenshots/dashboard-dark.png)

## Why I built it

I watched shop owners near me run everything by hand: Instagram messages, cash on delivery, shipping slips. The tools they were offered assumed English and card payments. Here, customers write in Darija, pay at the door, and give a wilaya and commune instead of a postcode. KC starts from that.

## What it does

| Area | What you get |
| --- | --- |
| **Inbox** | WhatsApp, Instagram, Messenger and Telegram in one place. A person can take over any chat with one click |
| **AI replies** | Answers in the customer's language, knows your catalog, collects the wilaya, commune and phone number, quotes delivery and writes the order |
| **Delivery** | Prices per wilaya, free-delivery thresholds, cash on delivery tracked apart from the total, your own list of carriers, a tracking timeline |
| **Products** | Import from a Shopify, WooCommerce or YouCan address. It warns you when a shop doesn't publish reliable stock numbers |
| **AI employees** | Several assistants, each with its own model, tone and limits. Use your own AI key if you prefer |
| **Learning** | Replies you approve are reused in later answers |
| **Admin** | Workspaces, users and numbers in one view, broadcasts, bans, and a security page |

![Conversations in KC](docs/screenshots/conversations-dark.png)

More pictures, in dark and light, are in [`docs/screenshots`](docs/screenshots).

## Run it locally

You need [Bun](https://bun.sh) and a [Supabase](https://supabase.com) project.

```sh
git clone https://github.com/SaddexRnx/kchoupe.git
cd kchoupe
bun install
cp .env.example .env      # then fill it in
bunx supabase link        # choose your project
bunx supabase db push     # creates the tables
bun run dev               # http://localhost:8080
```

| Command | What it does |
| --- | --- |
| `bun run build` | Production build for Cloudflare Workers (runs the SEO checks first) |
| `bun run test` | Checks the titles, links and robots rules of every page |

### Settings

| Variable | What it's for |
| --- | --- |
| `VITE_SITE_URL` | Your public address, used in links and the sitemap |
| `VITE_SUPABASE_*`, `SUPABASE_*` | Your Supabase project. Keep `SUPABASE_SERVICE_ROLE_KEY` on the server |
| `AI_GATEWAY_URL`, `AI_GATEWAY_API_KEY` | The built-in AI, from any OpenAI-compatible provider |
| `VITE_GOOGLE_LOGIN` | Set to `supabase` once Google login is on in your Supabase project |

Channel tokens and AI keys of each shop are added inside the app, not in this file.

## Security

Row level security on every table, two-factor login with backup codes, a fresh check before destructive actions, per-user limits, an audit log, and data export and deletion on request. Pages behind the login are hidden from search engines.

Found a problem? Message me on [Telegram](https://t.me/Saddex_x) before opening a public issue.

## Where things are

```
src/routes/            pages, plus webhooks in api/public
src/components/        interface
src/lib/               server functions, translations, MCP tools
supabase/migrations/   tables and access rules
tests/                 SEO checks
```

KC also has an MCP server at `/mcp`, so an AI assistant you trust can read your products and orders and create an order for you.

Built with TanStack Start, React 19, Tailwind 4, Supabase and Cloudflare Workers.

## License

All rights reserved. You're welcome to read the code and learn from it. Ask me before you use it in a product.

Built by [Saddek Renane](https://github.com/SaddexRnx), a developer in Algeria.
