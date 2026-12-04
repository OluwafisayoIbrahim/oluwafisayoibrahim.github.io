import type { ReactNode } from "react";
import type { ResearchProject } from "@/types/research";
import { ResearchDetailsPage } from "@/features/research/research-details-page";
import data from "@/content/bug-retrieval-data.json";

const methods: Record<string, string> = {
  minilm: "MiniLM",
  hybrid: "Hybrid RRF",
  "jaccard_hybrid_w0.3": "Jaccard hybrid",
  "idf_hybrid_w0.3": "IDF hybrid",
};
const label = (method: string) => methods[method] ?? method;
const signed = (value: number) => `${value >= 0 ? "+" : ""}${value.toFixed(5)}`;

function Section({
  number,
  id,
  title,
  children,
}: {
  number: string;
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="research-detail-section"
      aria-labelledby={`${id}-title`}
    >
      <span
        className="editorial-label research-section-number"
        aria-hidden="true"
      >
        {number}
      </span>
      <div>
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Table({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div
      className="research-table-scroll"
      role="region"
      aria-label={`${caption}; scroll horizontally on small screens`}
      tabIndex={0}
    >
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) =>
                column === 0 ? (
                  <th scope="row" key={column}>
                    {cell}
                  </th>
                ) : (
                  <td key={column}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BugRetrievalCaseStudy({
  research,
}: {
  research: ResearchProject;
}) {
  return (
    <ResearchDetailsPage research={research} publications={[]} wideFigure>
      <Section number="01" id="bug-overview" title="Research overview">
        <p>
          Different users can describe the same failure through different
          symptoms, error messages, or stack traces. I investigated how lexical
          search, transformer embeddings, and technical context help retrieve
          earlier reports for a developer to review.
        </p>
        <Table
          caption="Datasets and chronological evaluation populations"
          headers={[
            "Dataset",
            "Usable reports",
            "Development",
            "Test period",
            "Eligible queries",
          ]}
          rows={[
            ["Eclipse Platform", "85,155", "68,124", "17,031", "2,174"],
            ["IssueDupesLite", "19,094", "15,275", "3,819", "2,258"],
          ]}
        />
        <p className="research-detail-note">
          Eclipse represents one software ecosystem; IssueDupesLite contains
          multiple repositories. One empty Eclipse report was excluded from
          85,156 processed reports. Ranking metrics include only queries with a
          known earlier directly linked duplicate.
        </p>
      </Section>
      <Section
        number="02"
        id="bug-method"
        title="Retrieval and evaluation method"
      >
        <p>
          I compared lexical and semantic ranking, then tested whether
          technical-entity overlap and repository identity added useful
          information. Final evaluation used frozen checkpoints and ranking
          parameters.
        </p>
        <Table
          caption="Model and ranking configuration"
          headers={["Component", "Configuration", "Role"]}
          rows={[
            [
              "TF-IDF",
              "Development-fitted vocabulary and IDF",
              "Lexical similarity",
            ],
            [
              "MiniLM",
              "Dataset-specific 50-step pilot; 384 dimensions; 256 tokens",
              "Semantic similarity",
            ],
            [
              "Weighted RRF",
              "0.05 lexical + 0.95 semantic; rank constant 60",
              "Combines ranks rather than raw scores",
            ],
            [
              "Entity reranking",
              "Jaccard or IDF-weighted Jaccard; top 50; weight 0.30",
              "Uses shared technical identifiers",
            ],
            [
              "Repository filter",
              "Same-repository candidates on IssueDupesLite only",
              "Restricts the search space before scoring",
            ],
          ]}
        />
        <p>
          The earliest approximately 80% of reports formed the development
          period, with a separate chronological validation split. The latest 20%
          formed the test period. Each query could retrieve only strictly
          earlier reports, including earlier reports from the test period.
        </p>
        <p className="research-detail-note">
          The pilot checkpoints used MultipleNegativesRankingLoss with batch
          size 8 and learning rate 2e-5. Positive training pairs were isolated
          from validation and test reports. Some earlier test-stage results were
          inspected during development; the later freeze does not undo that
          exposure.
        </p>
      </Section>
      <Section number="03" id="bug-results" title="Primary evaluation results">
        <p>
          <strong>Hit@K</strong> measures the fraction of eligible queries with
          a known duplicate in the first K results. <strong>MRR</strong>{" "}
          averages the reciprocal rank of the first relevant report. Higher
          values are better. All tables below use earlier direct-link relevance.
        </p>
        {[
          {
            dataset: "eclipse",
            mode: "unrestricted",
            title: "Eclipse Platform / unrestricted candidates",
            note: "2,174 queries; mean 76,171.08 earlier candidates per query.",
          },
          {
            dataset: "issuedupes",
            mode: "unrestricted",
            title: "IssueDupesLite / unrestricted candidates",
            note: "2,258 queries; mean 17,267.29 earlier candidates per query.",
          },
          {
            dataset: "issuedupes",
            mode: "same_repository",
            title: "IssueDupesLite / same-repository candidates",
            note: "2,258 queries; mean 14.29 earlier candidates per query. This setting was not evaluated on Eclipse.",
          },
        ].map((group) => (
          <div
            className="research-comparison-group"
            key={`${group.dataset}-${group.mode}`}
          >
            <h3>{group.title}</h3>
            <p className="research-detail-note">{group.note}</p>
            <Table
              caption={group.title}
              headers={["Method", "Hit@1", "Hit@5", "Hit@10", "MRR"]}
              rows={data.primary
                .filter(
                  (row) =>
                    row.dataset === group.dataset && row.mode === group.mode,
                )
                .map((row) => [
                  label(row.method),
                  row.Hit1.toFixed(4),
                  row.Hit5.toFixed(4),
                  row.Hit10.toFixed(4),
                  row.MRR.toFixed(4),
                ])}
            />
          </div>
        ))}
        <p className="research-detail-note">
          TF-IDF was tested in earlier baseline and validation experiments; it
          is not a standalone row in the frozen final-test configuration.
        </p>
      </Section>
      <Section
        number="04"
        id="bug-interpretation"
        title="Interpretation and uncertainty"
      >
        <p>
          Fusion improved Hit@5 and Hit@10 on both datasets, but its MRR gains
          over MiniLM were small and their bootstrap intervals included zero.
          Entity reranking helped slightly on Eclipse and reduced MRR on
          IssueDupesLite.
        </p>
        <p>
          Repository restriction had the largest observed effect: IssueDupesLite
          hybrid MRR rose from 0.7153 to 0.8291 as the mean pool fell from
          17,267.29 to 14.29 reports, a 99.92% reduction. All eligible queries
          retained an earlier known duplicate in the same repository. This
          result is conditional on that coverage; end-to-end latency was not
          measured.
        </p>
        <details>
          <summary>MRR differences and 95% bootstrap intervals</summary>
          <Table
            caption="Paired bootstrap clustered by duplicate component; 5,000 resamples"
            headers={["Comparison", "MRR difference", "95% interval"]}
            rows={data.bootstrap.map((row) => [
              `${row.dataset === "eclipse" ? "Eclipse" : "IssueDupesLite"}${row.mode === "same_repository" ? " (same repository)" : ""}: ${label(row.treatment)} vs ${row.control === "unrestricted:hybrid" ? "unrestricted Hybrid RRF" : label(row.control)}`,
              signed(row.delta),
              `[${signed(row.ci_lower)}, ${signed(row.ci_upper)}]`,
            ])}
          />
          <p className="research-detail-note">
            Intervals are exploratory and unadjusted for multiple comparisons.
            They do not include uncertainty from retraining.
          </p>
        </details>
      </Section>
      <Section
        number="05"
        id="bug-relevance"
        title="Relevance sensitivity and limitations"
      >
        <p>
          I also evaluated fixed rankings using earlier members of the full
          duplicate component. Broader labels changed Eclipse scores more
          substantially: additional earlier component members occurred for
          40.02% of its queries, compared with 8.06% on IssueDupesLite.
        </p>
        <Table
          caption="MRR under direct-link and retrospective component relevance"
          headers={[
            "Dataset / candidates",
            "Method",
            "Direct-link MRR",
            "Component MRR",
          ]}
          rows={data.sensitivity.map((row) => [
            `${row.dataset === "eclipse" ? "Eclipse" : "IssueDupesLite"} / ${row.mode === "same_repository" ? "same repository" : "unrestricted"}`,
            label(row.method),
            row.direct_MRR.toFixed(4),
            row.group_MRR.toFixed(4),
          ])}
        />
        <p className="research-detail-note">
          This is a retrospective sensitivity analysis, not a replacement for
          the primary benchmark. Candidate reports remain earlier than the
          query, but full-graph component membership may incorporate future
          relationships.
        </p>
        <p>
          Incomplete duplicate labels, regex extraction errors, the 256-token
          input limit, and pilot-scale training constrain the findings.
          Evaluation covers ranking among queries with known earlier duplicates,
          rather than duplicate/nonduplicate classification. Further work could
          test additional repositories, improve long-report handling, and use
          time-observable relevance graphs.
        </p>
        <p>
          The{" "}
          <a
            className="editorial-link"
            href="https://github.com/OluwafisayoIbrahim/duplicate-bug-report-detection"
          >
            research repository
          </a>{" "}
          contains the full methodology, saved results, and reproducibility
          details.
        </p>
      </Section>
    </ResearchDetailsPage>
  );
}
