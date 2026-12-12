# Changelog

## 0.3.0 (2026-12-12)

The first release with outside contributions. Thank you, @Numxhaux and @oladosuabayomi.

- Recognizes `.mts` and `.cts` files as TypeScript source, and `.test`/`.spec` files with those extensions as tests (#9).
- Detects environment variables read through `Bun.env.KEY`, `Bun.env["KEY"]`, destructuring from `Bun.env`, and `Deno.env.get("KEY")` (#20).
- Finds the env inventory without a flag: the first of `.env.example`, `.env.sample`, `.env.template`, `.env.local.example`, and `.env.defaults` at the repository root. Findings name the file that was used. `--env-example PATH` still takes priority, and an explicit path that is missing is reported instead of falling back to `.env.sample` (#21).
- `.env.template`, `.env.local.example`, and `.env.defaults` are now read as inventories. Earlier versions skipped them as private configuration.
- The README documents each rule ID with its trigger, severity, and an example (#23).

## 0.2.0 (2026-12-10)

First public release.

- Reads imports and exports with the TypeScript compiler instead of pattern matching.
- Resolves import paths through `tsconfig.json` and `jsconfig.json`.
- Reports only the exports whose behavior changed. Formatting and comment edits no longer count as changes.
- Adds CI output formats and a GitHub Action that posts a summary on each pull request.

## 0.1.0

An early preview. It was withdrawn from npm, so its version number can't be reused. 0.2.0 is the first public release.
