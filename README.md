# Graph Algorithm Visualizer Web

React + TypeScript + Vite port of the JavaFX graph algorithm visualizer.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
npm run qa
```

`npm run qa` expects the Vite app to already be running. If Vite chooses a port other than `5175`, pass it with `QA_URL`:

```bash
QA_URL=http://localhost:5173 npm run qa
```

## Deploying to Vercel

From this `web` directory:

```bash
npx vercel
```

Use `npm run build` as the build command and `dist` as the output directory.
