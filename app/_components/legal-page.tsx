import type { ReactNode } from "react";
import { BackHome } from "./site";

type LegalSection = { id: string; title: string; content: ReactNode };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <main id="main" className="shell inner-page">
      <BackHome />
      <header className="legal-heading">
        <h1>{title}</h1>
        <p>Effective <time dateTime="2026-12-10">10 December 2026</time></p>
      </header>
      <div className="legal-layout">
        <nav className="legal-index" aria-label="On this page">
          <p className="eyebrow">On this page</p>
          <ul>
            {sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}
          </ul>
        </nav>
        <article className="legal-copy">
          <p className="legal-intro">{intro}</p>
          {sections.map(({ id, title, content }) => (
            <section key={id} id={id}>
              <h2>{title}</h2>
              {content}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
