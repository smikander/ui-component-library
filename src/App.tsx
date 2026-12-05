import { useEffect, useState } from "react";
import { demos, groups } from "./gallery/registry";
import type { DemoName } from "./gallery/registry";
import Overview from "./gallery/Overview";
import CodePreview from "./gallery/CodePreview";
import { useTheme } from "./hooks/useTheme";

function readPage(): DemoName | "Overview" {
  const hash = window.location.hash.slice(1);
  return Object.prototype.hasOwnProperty.call(demos, hash) ? hash as DemoName : "Overview";
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const [menu, setMenu] = useState(false);
  const { theme, setTheme, dark, setDark } = useTheme();
  useEffect(() => {
    function navigate() { setPage(readPage()); setMenu(false); window.scrollTo(0, 0); }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  const Demo = page === "Overview" ? null : demos[page];
  function link(name: string) {
    return <a key={name} href={`#${name}`} onClick={() => setMenu(false)} aria-current={page === name ? "page" : undefined} className="gallery-link">{name}</a>;
  }
  return (
    <div className="gallery-shell">
      <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); document.getElementById("main-content")?.focus(); }}>Skip to content</a>
      <header className="gallery-header">
        <a href="#Overview" className="gallery-brand">UI <span>Component Library</span></a>
        <div className="gallery-controls">
          <select aria-label="Color theme" value={theme} onChange={e => setTheme(e.target.value as typeof theme)}><option value="violet">Violet</option><option value="petrol">Petrol</option><option value="green">Green</option></select>
          <button type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? "Light mode" : "Dark mode"}</button>
          <button type="button" className="gallery-menu" aria-expanded={menu} aria-controls="gallery-nav" onClick={() => setMenu(!menu)}>Menu</button>
        </div>
      </header>
      <div className="gallery-layout">
        <aside id="gallery-nav" className={`gallery-sidebar ${menu ? "is-open" : ""}`}>
          <nav aria-label="Components">
            <p className="gallery-category">Getting started</p>{link("Overview")}
            {Object.entries(groups).map(([group, names]) => <div key={group}><p className="gallery-category">{group}</p>{names.map(link)}</div>)}
          </nav>
        </aside>
        <main
          id="main-content"
          tabIndex={-1}
          className="gallery-main"
        >
          <div key={page}>
            {Demo ? (
              <>
                <p className="gallery-eyebrow">
                  Components / {page}
                </p>

                <h1>{page}</h1>

                <p className="gallery-intro">
                  Explore the available variants
                  and interactive examples.
                </p>

                <div className="gallery-preview">
                  <Demo />
                </div>

                <CodePreview name={page as DemoName} />
              </>
            ) : (
              <Overview />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
