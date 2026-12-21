import Image from "next/image";
import type { ImageAsset } from "@/types/content";
import { ResearchImageViewer } from "./research-image-viewer";

export function ResearchFigure({ image, sizes = "(max-width: 800px) 100vw, 480px" }: { image: ImageAsset; sizes?: string }) {
  return (
    <figure className="research-figure">
      <ResearchImageViewer image={image} className="research-figure-link">
        <span className="research-figure-frame" style={{ display: "block", position: "relative", width: "100%", aspectRatio: image.aspectRatio ?? "4 / 3" }}>
          <Image src={image.src} alt={image.alt} fill sizes={sizes} />
        </span>
      </ResearchImageViewer>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}
