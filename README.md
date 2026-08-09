This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## The /sprint outreach page

`/sprint` is the page you send in DMs when capacity opens up. It's `noindex` and
deliberately not in the site nav — it should arrive through a message, not a
search. `/sprints`, `/slots` and `/slot` redirect to it.

Give every DM its own tag — `kodastra.com/sprint?ref=john` — and the ref follows
that person through every event, including a return visit with a bare URL.

Everything that goes stale (the month, the number of open slots, prices,
turnarounds) lives in `lib/sprint.ts`. Set `slotsLeft: 0` to flip the page into
"fully booked" between rounds.

Signals fan out to two places, neither of which can block the page:

| Destination | What it's for | Env var |
| --- | --- | --- |
| Discord / Slack | the ping you act on | `KODASTRA_LEAD_WEBHOOK_URL`, `KODASTRA_WEBHOOK_URL` |
| Google Sheet | the record you keep | `KODASTRA_SHEET_WEBHOOK_URL` |

With none set, everything still lands in the server log as one JSON line
(`sprint.lead` / `sprint.event`). See `.env.example` for the Discord steps and
`scripts/sheet-endpoint.gs` for the Google Sheets one.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
