# Design

A sheet of bone paper by day and a dark sky by night, with one computed object on it.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#f3efe6` | `#0c0f14` | page |
| `--ink` | `#16181d` | `#ece8dd` | text |
| `--soft` | `#54575f` | `#a8a59c` | secondary text |
| `--rule` | `#cfc8b7` | `#2c323d` | hairlines |
| `--accent` | `#b0321b` | `#ff9072` | links, slider thumb, current page |
| `--teal` | `#0c6a66` | `#62cfc6` | focus ring, selection, member underline |

The figure's patches run teal, ochre, vermilion (`STOPS` in `src/lib/calabi-yau.ts`) and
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
