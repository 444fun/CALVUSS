# Nfumu Ngui

A Next.js application with Vercel Web Analytics integrated.

## Features

- ⚡️ **Next.js 14** - App Router with React Server Components
- 📊 **Vercel Web Analytics** - Track visitors and page views
- 💅 **TypeScript** - Type-safe development
- 🎨 **Modern CSS** - Clean and responsive design
- ✅ **ESLint** - Code quality and consistency

## Getting Started

First, install the dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Vercel Web Analytics

This project includes Vercel Web Analytics for tracking visitors and page views. The `@vercel/analytics` package is already installed and configured in the root layout (`src/app/layout.tsx`).

### How it works

The `<Analytics />` component from `@vercel/analytics/next` is included in the root layout, which automatically tracks:
- Page views
- Visitor data
- Performance metrics

When deployed to Vercel, the analytics will start collecting data automatically. You can view the analytics dashboard in your Vercel project settings under the Analytics tab.

### Local Development

In development mode, analytics events are logged to the console but not sent to Vercel.

## Project Structure

```
nfumu-ngui/
├── src/
│   └── app/
│       ├── layout.tsx      # Root layout with Analytics
│       ├── page.tsx        # Home page
│       ├── not-found.tsx   # 404 page
│       └── styles.css      # Global styles
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Build

To create a production build:

```bash
pnpm build
```

To start the production server:

```bash
pnpm start
```

## Linting

To run the linter:

```bash
pnpm lint
```

## Deploy to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Once deployed, enable Web Analytics in your project settings:
1. Go to your [Vercel dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Analytics** tab
4. Click **Enable** to activate Web Analytics

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Web Analytics Documentation](https://vercel.com/docs/analytics)
- [@vercel/analytics Package](https://vercel.com/docs/analytics/package)
