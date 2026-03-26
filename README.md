Basic Health Tech Website

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Hostinger Deployment Note

Deploy this project as a Node.js app, not as a static export.

- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Node.js version: `18` or newer, preferably `20`
- Application root: project root containing `package.json`

Important:

- Do not use `next export`
- Do not deploy an `out/` folder
- This site should run with `next build` and `next start`
