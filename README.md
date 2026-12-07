# Sacchazine Development V1.0 — Starter

A mobile-first Blogger XML starter with:
- Tailwind CSS v4 Play CDN for the visual development preview only
- Tailwind CLI for production CSS generation
- CSS embedded into Blogger XML
- GitHub Actions build and XML validation

## Requirements
- Node.js 22+
- npm
- For local XML validation: `xmllint` (package: `libxml2-utils` on Ubuntu)

## Quick start

```bash
npm install
npm run dev
```

Open `development/index.html` in a browser using a local static server. The Tailwind Browser CDN is used only by this preview.

Build the Blogger template:

```bash
npm run build
npm run validate
```

Output: `build/sacchazine.xml`

## Important
The generated XML is a **starter vertical slice**, not a complete commercial Blogger theme.
Upload it first to a test Blogger blog. Verify Blogger's widget rendering and Layout editor behavior before expanding it.

The production XML does not include the Tailwind Browser CDN.
