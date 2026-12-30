# Changelog

Newest version first.

## 3.0.0

**Breaking.** Soft shadows replace outlines and hard plates. Shadows vanish
on a dim screen, so fills, text and marks now carry every state.

- The page stays on mantle and everything on it is base. The topbar takes the base fill, `--cn-surface-raised`, in place of the page fill. A page that paints its topbar mantle drops that.
- Panels, controls, fields, tables, headers and overlays draw no line. `--edge`, `--edge-soft`, `--edge-strong` and `--control-edge` are transparent, and `prefers-contrast: more` gives them a color. A page that used one to draw its own line needs its own color.
- Raised surfaces cast one dark shadow with no contact edge, lit top edge or light side. Link and button chips deepen their shadow on hover and go flush when pressed. A flush ghost carves in.
- Primary and secondary buttons, unchosen segmented options and accent cards keep their hard plate. A press now slides the full depth and covers it, where it used to stop halfway. The plate loses its lit edge and the outline around the face. Secondary buttons and options add a soft shadow, `--neu-plate-cast`, to close the shape.
- Disabled buttons, chips and segmented options are one flat grey body with a dim label, on `--cn-surface-disabled`.
- Chosen options are solid mauve with the primary's ramp and grain: segmented options, engaged ghost buttons, the current step and `.cn-engaged`. They were a mauve wash inside a mauve rim.
- Secondary buttons, ghost buttons, link and button chips and unchosen segmented options take a mauve label. Ghosts inside a `nav` stay in the body color until chosen.
- An empty checkbox or radio shows a pale dot on crust. Both are 22px, and a chosen radio is solid mauve with a dark dot. `--control-mark` colors the dot and the off paddle.
- The switch paddle is a flat 22px square that slides across with no tilt, spring or shadow, and looks the same size on and off.
- Fields take a faint grey fill, `--cn-surface-field`, carved on every side by `--neu-inset-field`. An invalid field takes a red fill and a glyph in place of the red ring. A read-only field is plain text with no rule.
- Body text is `--text` and muted text `--subtext-1`, each one stop brighter. Field, choice, tag and `.cn-label` text is 600. The stacked `.stat` label is no longer uppercase.
- Radii: panel, card and control stay 16, 12 and 8px. Chips go from 4 to 6px, with new `--cn-radius-control-sm` (6px) and `--cn-radius-check` (5px). Field labels and help text line up with the field edge, without the 1px indent. Fields take the control radius. Chips, steps and marks take the chip radius in place of a full pill. Compact density steps every radius down.
- `.cn-grid-*` gaps are 24 to 48px, and 24px at compact density. Segmented options sit 16px apart.
- The progress track is 12px and `.is-lg` 16px. The slider track is 6px, with a flat 12px mauve thumb.
- A segmented option with only a label centers it. A note that runs out of room drops under its label.
- In a panel, the outer cells of a table and the ranked rows line up with the header title, on the new `--band-inset`. `.stat` has no side padding, so it lines up with the text around it.
- A ghost button at either end of a `.panel-footer` lines up its label with the content, not its box. A bare icon button at the end of a panel, modal or drawer header does the same with its glyph.
- The tilted panel turns 1.4deg and drops its plate.
- Renamed: `.btn-ghost.is-dashed` is `.btn-ghost.is-slot`, a carve in place of a dashed outline.
- Renamed: `--cn-plate-half` is `--cn-plate-flush`, a plate with no offset for a face held all the way down.
- Removed: `.cn-hard`, `.cn-pressable-slide` (use `.cn-raised-soft` with `.cn-pressable`), `.cn-edge-dashed`, `--engaged-edge`, `--cn-lit-edge`, `--cn-gloss-inset`, `--cn-switch-glow`, `--cn-carve-ring`, `--shadow-mark`, `--neu-shade`, `--neu-near`, `--neu-dark-soft`, `--tone-edge` and `--tone-border`.

## 2.0.1

- A `.legend-item` swatch reads `--tone` again when the item sets no `--series`. 0.5.0 moved the swatch to `--series` and dropped `--tone`, so a legend written for 0.4.1 drew every swatch in the accent. `--series` still wins when both are set, and an item that sets neither keeps the accent. A `--tone` set above the item does not reach the swatch.
- `.modal` and `.drawer` take the base fill, `--cn-surface-raised`, in place of the lighter overlay fill. Fields inside them use the same resting ring as fields on a panel, and `--cn-field-ring-overlay` is gone. Toasts, tooltips and the select list keep the overlay fill.

## 2.0.0

**Breaking.** This release removes what no page used. A page that used
1.0.0 without the names below looks the same.

- The sans is Inter again, in place of IBM Plex Sans. Pages link `Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900`.
- The `catppuccin-neu/js` and `catppuccin-neu/js/auto` modules are gone. No script ships.
- `tailwind/preset.cjs` and `tailwind/theme.css` are gone. `scripts/lint.mjs` no longer ships.
- Recipes removed: `.tabs`, `.menu`, `.listbox`, the combobox chevron, `.popover`, `.deck`, `.sidebar` and `.app-shell.has-sidebar`, `.bar-chart`, `.sparkline`, `.is-hatched`, `.pagination`, `.breadcrumbs`, `.skeleton`, `.cn-prose`, `.panel.is-lead` and `.stat-grid`.
- Modifiers removed: `.input-lg`, `.field.is-warning`, `.tag.is-solid`, `.tag.is-quiet`, `.chip.is-glyph`, `.avatar.is-lg`, `.nav-secondary`, `.stat.is-total`, and the table extras `.is-num`, `.is-trail`, `.cell-select` and `tr[aria-selected]`.
- Field styles removed: file inputs, the date picker icon and the indeterminate checkbox. They fall back to the plain field and checkbox.
- A status tag or banner draws no glyph by itself. Put an `svg` first.
- `aria-disabled="true"` styles buttons only. Chips, segmented options, checkboxes, radios and switches use `disabled`.
- Several open toasts stack as a plain column.
- A field in a `.panel` or `.well` inside a `.modal` or `.drawer` takes the overlay field ring.
- An `.input` in a `.data-table` cell is full size.
- `.accordion.is-open` no longer opens. Use `open`, `data-open` or the checkbox form.
- The `::view-transition` timing rules are gone. A page that opts in to view transitions sets its own.
- Layout removed: `.cn-grid-12` with `.cn-span-*`, `.cn-container` and the container folds, `.cn-split`, `.cn-with-side`, `.cn-measure` and `.cn-mx-auto`. `.cn-grid-2/3/4` stay. The `@container` folds of the grids, `.kv`, `.stat`, `.segmented`, `.accordion`, `.panel-footer` and the panel and dialog titles went with `.cn-container`. The viewport folds stay.
- Utilities removed: `.cn-fg*` and most `.cn-bg-*`, `.cn-heading`, `.cn-spine`, `.cn-flat`, `.cn-pop`, `.cn-cast`, `.cn-hard-sm`, `.cn-hard-lg`, `.cn-edge-line/-mauve/-accent/-tone`, `.cn-r-mark`, `.cn-arrive`, `.cn-morph`, `.cn-inset-soft`, `.cn-mark-drop`, `.cn-tint-accent`, `.cn-text-tone`, `.cn-p-4`, `.cn-px-32`, `.cn-py-0/16/24/32`, `.cn-mb-4`, the 48 and 64 spacing steps, and six `.cn-text-*` hues. `css/utilities.css` lists what stays.
- Modes removed: `data-contrast="more"` and `data-density="cozy"`. `prefers-contrast: more` and `data-density="compact"` stay.
- Tokens removed: `--cn-series-*`, `--cn-ramp-*`, `--cn-diverge-*`, `--cn-step-*`, the status `-tint/-wash/-edge/-border` ladders, `--cn-fg-soft` (use `--cn-fg-body`), `--cn-fg-disabled` (use `--cn-fg-faint`), `--space-8`, and other tokens that no recipe or page read. Set `--series` from a palette hue.
- `.cn-tone-danger`, `-warning`, `-success` and `-info` tint at 4%, the same as every other tone.
- `SPEC.md` is the design rules and a recipe index. Value tables live in `css/tokens.css`.

## 1.0.0

No visual or API change from 0.5.0. It trims comments and docs prose.

## 0.5.0

**Breaking**
- Every name deprecated in 0.4.0 is gone.
- `--line`, `--muted` and `--soft` are gone. Use `--surface-0` or `--edge`, `--cn-fg-muted` and `--cn-fg-body`.
- The sans is IBM Plex Sans in place of Inter. Pages link `IBM+Plex+Sans:ital,wght@0,400..700;1,400..700`.
- Type sizes are rem and most roles are larger, so re-check fixed-height rows.
- The page ground is mantle. Panels and plated controls stay on base, one fill step above it.
- Body text is `--cn-fg-body`, subtext-1, in place of subtext-0.
- `.cn-grid-2/3/4` gaps are 24px in place of 16px. A grid of small items adds `.cn-gap-16`.
- `--tone` defaults to `--cn-info` in place of peach. `.legend-item` reads `--series`, then `--accent`.

**New**
- Text roles `--cn-fg`, `-body`, `-muted`, `-placeholder` and `-faint`, and status roles `--cn-danger`, `-warning`, `-success` and `-info` with `.cn-tone-*` classes.
- The focus ring is `--cn-focus`, the text color, in place of mauve.
- Shadows mix from one ink and drop the light top-left layer. A panel wears the `--edge` hairline on all four sides.
- `.slider`, `.cn-skip-link`, `.btn[aria-busy="true"]`, and `aria-disabled="true"` on buttons.
- An invalid field draws a full ring in its tone. A read-only field shows its value on a rule.
- Under `pointer: coarse` targets are 44px. Under `hover: none` hover lifts are off.
- Other recipes and a script module arrived here and left in 2.0.0.

## Earlier

- 0.4.1: solid accent fills paint a lit ramp with film grain. `--grain` sets its strength.
- 0.4.0: renames classes and tokens. `git show v1.0.0:CHANGELOG.md` has the migration table.
- 0.1.0 to 0.3.2: see the git tags.

## Tried and rejected

- Recipes no page renders: tabs, a menu, a listbox, a sidebar, charts, pagination, breadcrumbs, skeletons, a prose class, a second panel rank, a 12-column grid. A recipe enters when a page needs it.
- A script module for keyboard models. The package is CSS only.
- Removing the ornaments (tilt, grain, scrim blur, spring, page-enter). They are the package's identity. Slop was repetition and inconsistency.
- A carved progress track. At 7px the carve reads as mud.
- A sticky `::after` fade band on scrolling wells. It broke against the well's padding.
- `display` with `allow-discrete` for div overlays. Native dialogs use it instead.
- Three rocker switch designs: glyph halves, a seesaw fold and a hinged angled paddle. The sliding paddle reads clearest.
- A shadow-only look with no fills behind the states. It passed axe and could not be read at low brightness.
- A light shadow on the lit side of raised surfaces. On a dark ground it reads as grey haze.
- Visible plate sides under panels and controls.
- A grey tile or a thin edge for the empty checkbox. The pale dot reads better.
- A hover card. A tooltip or a dialog covers it.
- Mono for data roles. Numbers read better in sans with tabular figures.
- Vendored CSS in every consumer. Copies drift from the installed package.
- A `.dock`. A short page scrolls, and a long one uses the topbar.
- Display type at 820 and -.055em. It closed the counters and crashed punctuation.
- A per-cell soft inset for the row press. It drew a seam at every column.
- A mauve, pink and peach progress gradient by default. Three bars on one page showed three colors at the same x.
- A rosewater mix for the primary hover. It makes a hex Mocha does not have.
- A numbered-mark stepper. The pills read fine.
- A tinted carve for invalid fields. A colored inner shadow looks like a glowing pit.
