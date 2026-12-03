# Design

Cool paper and navy ink by day and a deep navy sky by night, with one computed object on it.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#f6f8fb` | `#0a1020` | page |
| `--ink` | `#0f1b2d` | `#e8edf5` | text |
| `--soft` | `#475569` | `#9aa8bd` | secondary text |
| `--rule` | `#cbd5e1` | `#25304a` | hairlines |
| `--accent` | `#1e4fa3` | `#8ab4ff` | links, slider thumb, current page |
| `--gilt` | `#c8962a` | `#e3b451` | gold as line and fill: rule starts, title strokes, current page, slider, selected degree |
| `--gold` | `#8f5a05` | `#e3b451` | focus ring, selection, member underline |

The figure's patches run navy, blue, gold (`STOPS` in `src/lib/calabi-yau.ts`) and
are the same in both themes.

## Type

- Newsreader (variable, optical sizing): headings and reading text. Headings weight 400.
- Instrument Sans: navigation, captions, small print.
- IBM Plex Mono: dates, arXiv numbers, the angle readout. Numbers only.

## Layout

- `.wrap`: 78rem, fluid gutter. `.section`: heading in a 15rem left column, content right,
  a hairline above. One column under 760px.
- `.entries`: date or number in the left column, title and details right.
- No cards, no shadows, no rounded panels. Circles appear only on the figure's controls.

## Motion

The Calabi-Yau figure is the one moving thing: it turns slowly until touched. The title
drifts as the opening screen leaves (scroll-driven, written as longhand `animation-*`
properties because the minifier breaks the shorthand). Both stop under "Reduce motion".
