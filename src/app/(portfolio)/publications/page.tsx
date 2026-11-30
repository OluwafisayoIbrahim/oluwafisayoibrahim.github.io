import type { Metadata } from "next";
export const metadata: Metadata = {
  openGraph: {
    title: "Publications and writing",
    description:
      "Solar power neural network research by Oluwafisayo Ibrahim: SSRN and Zenodo preprints on forecasting, features, baselines and held-out-day validation.",
    url: "/publications/",
    type: "website",
  },
  title: "Publications and writing",
  description:
    "Solar power neural network research by Oluwafisayo Ibrahim: SSRN and Zenodo preprints on forecasting, features, baselines and held-out-day validation.",
  keywords: [
    "SSRN preprint",
    "Zenodo preprint",
    "Solar power",
    "Artificial neural networks",
    "Research writing",
    "Re-evaluating neural networks for solar power estimation",
    "Held-out-day validation",
  ],
  alternates: { canonical: "/publications/" },
};
import { PublicationsPage } from "@/features/publications/publications-page";

export default function Page() {
  return <PublicationsPage />;
}
