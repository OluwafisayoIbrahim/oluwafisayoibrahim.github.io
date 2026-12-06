import Link from "next/link";
import { ResearchResultsTable } from "@/components/research/research-results-table";
import { ResearchFigure } from "@/components/research/research-figure";
import { ProjectTools } from "@/components/projects/project-tools";
import type { Publication } from "@/types/publication";
import type { ResearchProject } from "@/types/research";
import type { ReactNode } from "react";

export interface ResearchDetailsPageProps {
  research: ResearchProject;
  publications: readonly Publication[];
  children?: ReactNode;
  wideFigure?: boolean;
}
export function ResearchDetailsPage({
  research,
  publications,
  children,
  wideFigure = false,
}: ResearchDetailsPageProps) {
  return (
    <article className="page-container research-detail">
      <Link className="editorial-link" href="/#selected-research">
        ← Selected research
      </Link>
      <div className={`research-detail-intro${research.figure ? " has-figure" : ""}${wideFigure ? " has-wide-figure" : ""}`}>
      <header className="research-detail-header">
        <p className="editorial-label">{research.topics.join(" / ")}</p>
        <h1>{research.title}</h1>
        <p className="research-detail-summary">{research.summary}</p>
      </header>
      {research.figure && !wideFigure && <ResearchFigure image={research.figure} />}
      </div>
      {research.figure && wideFigure && (
        <div style={{ width: "100%", marginBottom: "3rem" }}>
          <ResearchFigure image={research.figure} sizes="(max-width: 1200px) 100vw, 1200px" />
        </div>
      )}
      <div className="research-detail-body">
        {children ?? research.sections.map((section, index) => (
          <section
            key={section.id}
            aria-labelledby={section.id}
            className="research-detail-section"
          >
            <span
              className="editorial-label research-section-number"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 id={section.id}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {research.comparison?.sectionId === section.id && <ResearchResultsTable comparison={research.comparison} />}
            </div>
          </section>
        ))}
        {publications.length > 0 && (
          <section className="research-detail-publication">
            <h2>{publications.length === 1 ? "Related preprint" : "Related preprints"}</h2>
            {publications.map((publication) => (
              <p key={publication.id}>
                <a
                  className="editorial-link"
                  href={publication.doi ? `https://doi.org/${publication.doi}` : publication.links[0]?.href}
                >
                  {publication.title} <span aria-hidden="true">↗</span>
                </a>
                <br />
                <span className="research-detail-note">
                  {[publication.venue, publication.year, publication.doi && `DOI: ${publication.doi}`].filter(Boolean).join(" · ")}
                </span>
              </p>
            ))}
          </section>
        )}
        <footer className="research-detail-resources">
          <ProjectTools tools={research.tools} />
          <nav
            aria-label="Project resources"
            className="research-resource-links"
          >
            {research.links.map((link) => (
              <a className="editorial-link" key={link.href} href={link.href}>
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </article>
  );
}
