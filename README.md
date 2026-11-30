# Reproducer for TanStack/router#8736

Back pressed before hydration hydrates the server markup of the reloaded page against the Back destination.

Router 1.170.46, router-core 1.171.39, react-start 1.170.0, React 19.3.0. The only change from `examples/react/start-bare` is `src/client.tsx`, which waits 3 s before `hydrateRoot` to stand in for a slow client bundle.

```sh
npm install
npm run build
npm run preview   # http://localhost:3000
```

1. Open http://localhost:3000/a and wait for it to hydrate (3 s).
2. Click "Go to B" (client navigation).
3. Reload `/b`.
4. Within 3 s, press the browser's Back button.

Actual: the URL is `/a` while the page still shows "Page B". When hydration runs, React reports a recoverable error (`[onRecoverableError] Minified React error #418`, args `HTML`) and client-renders "Page A".

Expected: the server markup hydrates as `/b`, then the router moves to `/a`, with no hydration error.

With the change from TanStack/router#8925 applied to `@tanstack/router-core/dist/esm/load-client.js`, the same steps hydrate without an error and end on "Page A".
