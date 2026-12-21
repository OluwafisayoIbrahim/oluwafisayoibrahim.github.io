import Image from "next/image";
import Link from "next/link";
import type { ResearchProject } from "@/types/research";
import { ResearchImageViewer } from "./research-image-viewer";

export function ResearchCard({ research }: { research: ResearchProject }) {
  return (
    <article className="research-row">
      <div>
        <h3 className="editorial-heading research-title">
          <Link href={`/research/${research.slug}/`}>{research.title}</Link>
        </h3>
        <p className="research-summary">{research.summary}</p>
        <Link
          className="editorial-link research-read"
          href={`/research/${research.slug}/`}
        >
          Explore research <span aria-hidden="true">↗</span>
        </Link>
      </div>
      {research.thumbnail && (
        <ResearchImageViewer image={research.thumbnail} className="research-thumbnail">
          <Image
            src={research.thumbnail.src}
            alt={research.thumbnail.alt}
            width={720}
            height={432}
            unoptimized
          />
        </ResearchImageViewer>
      )}
    </article>
  );
}
