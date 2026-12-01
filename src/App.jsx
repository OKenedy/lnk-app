import { useEffect, useState } from "react";
import { startLegacyApp } from "./legacyApp.js";

const initialState = {
  content: `
    <section class="welcome">
      <p class="eyebrow">LNK · Mentor matching</p>
      <h1>Your study workspace</h1>
      <p class="intro">Find a mentor, plan a study session, and keep track of what you want to learn.</p>
    </section>
  `,
  theme: "light",
  view: "welcome",
};

function App() {
  const [appState, setAppState] = useState(initialState);

  useEffect(() => {
    startLegacyApp((content, nextState) => {
      setAppState({ content, ...nextState });
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = appState.theme;
  }, [appState.theme]);

  return (
    <div className="app">
      <header className="top">
        <a className="brand" href="#" aria-label="LNK home" data-action="home">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
              <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
            </svg>
          </span>
          <span className="brand-name">LNK</span>
        </a>
        <div className="top-actions">
          <span className="privacy-pill" title="Your information is saved in this browser only">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 1 1 8 0v3" />
            </svg>
            <span>Private on this device</span>
          </span>
          <button className="top-button" type="button" data-action="theme" aria-label="Toggle colour theme">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
            <span className="theme-label">{appState.theme === "dark" ? "Dark" : "Light"}</span>
          </button>
        </div>
      </header>
      <div className="layout">
        <aside className="side-nav" id="sideNav" hidden>
          <p className="nav-label">Workspace</p>
          <nav id="desktopNav" aria-label="Main navigation" />
        </aside>
        <main
          id="main"
          tabIndex="-1"
          data-view={appState.view}
          dangerouslySetInnerHTML={{ __html: appState.content }}
        />
      </div>
      <nav className="bottom-nav" id="mobileNav" aria-label="Main navigation" />
    </div>
  );
}

export default App;
