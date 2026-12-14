import { PageHero, PageShell } from "@/components/page-kit";
import { pageMetadata, socialImages } from "@/lib/site-metadata";

export const metadata = pageMetadata("/resources/changelog", "NodeDots Changelog", "Release notes for the NodeDots CLI and GitHub Action.", socialImages.cli.url);

const releases = [
  {
    version: "0.3.1",
    date: "14 December 2026",
    summary: "Fewer false findings and one breakage that used to go unseen. Every fix came from a first-time contributor. Thank you, monchorox, Furox-Art, flaviomartil, and Aaryanvyas.",
    notes: [
      "API_METHOD_001 no longer reports HEAD requests to routes that export GET, or OPTIONS requests to any route. Next.js answers both on its own.",
      "Catch-all ([...slug]) and optional catch-all ([[...slug]]) route segments match the URLs they serve, so fetches to them no longer trigger API_ROUTE_001.",
      "Recognizes Pages Router API routes in pages/api and src/pages/api.",
      "EXPORT_BREAKAGE_001 follows removed exports through export * barrel files to the files that import them by name.",
      "A removed default export is not reported through export *, which never forwards default. A barrel that also re-exports a local file that can't be resolved puts the import under Unknown instead of reporting a break.",
      "The GitHub Action runs 0.3.1 by default.",
    ],
  },
  {
    version: "0.3.0",
    date: "12 December 2026",
    summary: "The first release with outside contributions. Thank you, Numxhaux and oladosuabayomi.",
    notes: [
      "Recognizes .mts and .cts files as TypeScript source, and .test or .spec files with those extensions as tests.",
      "Detects environment variables read through Bun.env and Deno.env.get().",
      "Finds the env inventory without a flag: the first of .env.example, .env.sample, .env.template, .env.local.example, and .env.defaults at the repository root.",
      "Documents each rule ID in the CLI README, with its trigger, severity, and an example.",
      "The GitHub Action runs 0.3.0 by default.",
    ],
  },
  {
    version: "0.2.0",
    date: "10 December 2026",
    summary: "First public release.",
    notes: [
      "Reads imports and exports with the TypeScript compiler instead of pattern matching.",
      "Resolves import paths through tsconfig.json and jsconfig.json.",
      "Reports only the exports whose behavior changed. Formatting and comment edits no longer count as changes.",
      "Adds CI output formats and a GitHub Action that posts a summary on each pull request.",
    ],
  },
  { version: "0.1.0", date: "October 2026", summary: "An early preview, withdrawn from npm. 0.2.0 is the first public release.", notes: [] },
];

export default function ChangelogPage() {
  return (
    <PageShell>
      <PageHero title="Changelog" lead="Release notes for the nodedots CLI and the GitHub Action." />
      <ol className="cx-releases">
        {releases.map(release => (
          <li key={release.version}>
            <div className="cx-release-meta"><h2>{release.version}</h2><time>{release.date}</time></div>
            <div>
              <p className="cx-release-summary">{release.summary}</p>
              {release.notes.length > 0 && <ul>{release.notes.map(note => <li key={note}>{note}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
