# Deploy Ryann Reich's portfolio to Vercel

This is a React (TanStack Start) site, so there is no hand-written index.html / styles.css / main.js.
Vercel builds them for you:
- index.html  -> created at build time in dist/client/
- styles      -> src/styles.css and src/rr.css (compiled into dist/client/assets/*.css)
- scripts     -> src/**/*.tsx (compiled into dist/client/assets/*.js)

## Steps
1. Create a GitHub repo and push this whole folder (node_modules and dist are ignored).
2. On vercel.com: Add New > Project > import the repo.
3. Vercel reads vercel.json automatically (bun install, `npm run build:vercel`, output dist/client). Click Deploy.
4. Project > Settings > Domains to add your own domain.

Local test: `bun install && bun run build:vercel`, then serve dist/client.
