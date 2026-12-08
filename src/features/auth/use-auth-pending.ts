import { useEffect, useState } from "react";

export const authRequestTimeout = 15_000;

export function waitForAuthLoadingScreen() {
  return new Promise<void>((resolve) => window.setTimeout(resolve, 1000));
}

export function useAuthPending() {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    function onPageShow(event: PageTransitionEvent) {
      // Browser Back can restore the document with its pre-redirect React state.
      if (event.persisted) setPending(false);
    }

    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return [pending, setPending] as const;
}
