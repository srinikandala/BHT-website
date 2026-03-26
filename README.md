Basic Health Tech Website

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Static export output is generated in the `out/` folder.

## Hostinger Deployment Note

Deploy this project as a static site.

- Build command: `npm install && npm run build`
- Publish/deploy directory: `out`
- Node.js version: `18` or newer, preferably `20`
- Application root: project root containing `package.json`

Important:

- This repo is configured with Next static export via `output: "export"`
- `npm run build` generates a deployable static site in `out/`
- No Node.js server is required after build
