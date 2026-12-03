import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";
import { Hero } from "@/components/portfolio/Hero";
import { Navigator } from "@/components/portfolio/Navigator";
import { Sections } from "@/components/portfolio/Sections";
import { PortfolioProvider } from "@/components/portfolio/state";

function InitialLoader() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let closeTimer = 0;
    let exitTimer = 0;
    const minimumDisplay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 700);
    });
    const criticalImages = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        '#main-content img[loading="eager"], #main-content img:not([loading])',
      ),
    );
    const imagesReady = Promise.all(
      criticalImages.map((image) => {
        const loaded = image.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              image.addEventListener("load", () => resolve(), { once: true });
              image.addEventListener("error", () => resolve(), { once: true });
            });
        return loaded.then(() => image.decode?.().catch(() => undefined));
      }),
    );
    const fontsReady = document.fonts?.ready.catch(() => undefined) ?? Promise.resolve();
    const resourcesReady = Promise.all([imagesReady, fontsReady]);
    const failSafe = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2600);
    });

    void Promise.race([
      Promise.all([minimumDisplay, resourcesReady]).then(() => undefined),
      failSafe,
    ]).then(() => {
      if (cancelled) return;
      setReady(true);
      closeTimer = window.setTimeout(() => setExiting(true), 280);
      exitTimer = window.setTimeout(() => setVisible(false), 520);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(closeTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="initial-loader"
      data-ready={ready}
      data-exiting={exiting}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="initial-loader-content">
        <div className="initial-loader-route" aria-hidden="true">
          <GraduationCap className="initial-loader-icon" strokeWidth={1.6} />
          <span className="initial-loader-track">
            <span className="initial-loader-fill" />
          </span>
          <svg
            className="initial-loader-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m8 3 4 3 4-3 4 4-3 4-1 10H8L7 11 4 7l4-4Z" />
            <path d="m8 3 2 6 2-3 2 3 2-6" />
            <path d="m12 6-2 3 1 3-1 7 2 2 2-2-1-7 1-3-2-3Z" />
          </svg>
        </div>
        <p className="initial-loader-label">manager in making</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <InitialLoader />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navigator />
      <main
        id="main-content"
        tabIndex={-1}
        className="pb-24 outline-none lg:pb-0"
      >
        <Hero />
        <Sections />
      </main>
    </PortfolioProvider>
  );
}
