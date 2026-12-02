# String Theory Group, Bose Institute

The website of the String Theory Group at the Department of Physical Sciences, Bose
Institute, Kolkata. Live at <https://debaiudh97.github.io/string-theory-group/>.

Built with [Astro](https://astro.build). Every push to `main` rebuilds and publishes the
site through GitHub Actions (`.github/workflows/deploy.yml`).

## Run it on your computer

```bash
pnpm install
pnpm dev
```

## Change the content

Everything is in plain text files under `src/data/`:

| To change | Edit |
|---|---|
| Group name, statement, address, menu | `src/data/group.ts` |
| Members and former members | `src/data/people.ts` |
| News (talks, schools, workshops) | `src/data/news.ts` |
| Research themes and their papers | `src/data/research.ts` |
| Publication list | `src/data/publications.bib` |

To refresh the publication list from INSPIRE:

```bash
pnpm papers
```

The News page sorts items into "Coming up" and "Earlier" when the site is built, so it
updates on the next push after an event has passed.

## The opening figure

The home page opens on an interactive cross-section of a Calabi-Yau space,
`z1^n + z2^n = 1`, following Hanson's construction (Notices of the AMS 41, 1994). The
mathematics is in `src/lib/calabi-yau.ts`; the canvas and its controls are in
`src/components/CalabiYau.astro`. The same code draws `calabi-yau.svg` at build time, which
is shown when WebGL is unavailable.

## Sources

Members, positions and news follow the group leader's
[faculty page](https://jcbose.ac.in/faculty-details/pramod-kumar-shukla); papers come from
[INSPIRE](https://inspirehep.net/authors/1024591). The site is maintained by group members
and is not an official Bose Institute page.
