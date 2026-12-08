import { useEffect } from 'react';

// GitHub Pages tells browsers to keep the page for up to 10 minutes.
// To show a new version faster, we check version.json every 60 seconds
// (with cache: 'no-store' so it is never cached). If the build ID changed,
// we reload the page with "?v=<new build>" in the URL, which skips the browser cache.
const CHECK_EVERY_MS = 60 * 1000;

export default function useUpdateCheck() {
  useEffect(() => {
    if (import.meta.env.DEV) return; // only in the deployed app

    async function checkForUpdate() {
      try {
        const response = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) return;
        const { build } = await response.json();
        if (build && build !== __BUILD_ID__) {
          window.location.replace(`${window.location.pathname}?v=${build}${window.location.hash}`);
        }
      } catch {
        // offline or the file is missing: try again next time
      }
    }

    checkForUpdate();
    const timer = setInterval(checkForUpdate, CHECK_EVERY_MS);
    return () => clearInterval(timer);
  }, []);
}
