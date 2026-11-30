import type { Publication } from "@/types/publication";
export const publications: readonly Publication[] = [
  {
    id: "solar-ann-preprint",
    showMetrics: true,
    title:
      "Forecasting Solar Power Generation using Artificial Neural Networks",
    authors: [{ name: "Oluwafisayo Ibrahim" }],
    year: 2024,
    venue: "SSRN · Preprint",
    abstract: "",
    doi: "10.2139/ssrn.4771898",
    featured: true,
    researchSlugs: ["solar-ann-matlab"],
    links: [
      { label: "Read preprint", href: "https://doi.org/10.2139/ssrn.4771898" },
    ],
  },
  {
    id: "python-reimplementation",
    title:
      "Re-evaluating neural networks for solar power estimation: features, baselines and held-out-day validation",
    authors: [{ name: "Oluwafisayo Ibrahim" }],
    year: 2026,
    venue: "Zenodo · Preprint",
    abstract: "",
    doi: "10.5281/zenodo.24320496",
    featured: true,
    researchSlugs: ["solar-python-reevaluation"],
    links: [
      {
        label: "Read preprint",
        href: "https://doi.org/10.5281/zenodo.24320496",
      },
    ],
  },
];
