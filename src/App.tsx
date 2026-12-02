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
            <path d="m7.5 3.5 4.5 3 4.5-3 4 2.7-1.8 5.1-2-1.2V21H7.8V10.1l-2 1.2L4 6.2l3.5-2.7Z" />
            <path d="m7.5 3.5 2.4 5.2m6.6-5.2-2.4 5.2M9.9 8.7h4.2M12 8.7l-1.4 3.2 1.4 1.6 1.4-1.6L12 8.7Z" />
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

