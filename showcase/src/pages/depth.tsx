import type { ComponentChildren } from "preact";
import { Doc, Demo, Props } from "../lib/doc";

/* Three columns, or one under 520px. The min track is a third of the row
   over 520px and the full row under it, so auto-fit never lands on two. */
const THREE_UP =
  "display:grid;gap:var(--cn-grid-gap);grid-template-columns:repeat(auto-fit,minmax(clamp(calc((100% - 2 * var(--cn-grid-gap)) / 3 - 1px),calc((520px - 100%) * 999),100%),1fr))";
const SPEC_BOX = "width:100%;height:88px;display:grid;place-items:center;padding:12px;text-align:center";

function Height({ name, cls, note, children }: { name: string; cls: string; note: string; children?: ComponentChildren }) {
  return (
    <figure class="cn-stack cn-gap-16 cn-m-0" style="align-content:start;text-align:center">
      {children}
      <figcaption class="cn-stack cn-gap-4">
        <span class="cn-name">{name}</span>
        <code class="cn-code-meta">{cls}</code>
        <span class="cn-meta">{note}</span>
      </figcaption>
    </figure>
  );
}

/* A cube on the panel fill, wearing one shadow utility. */
function Cube({ cls, label, style = "" }: { cls: string; label?: string; style?: string }) {
  return (
    <div style="display:grid;gap:12px;justify-items:center">
      <div class={`cn-bg-base cn-r-card ${cls}`} style={`width:128px;height:128px;${style}`} />
      <code class="cn-code-meta">{label ?? cls}</code>
    </div>
  );
}

export default function DepthPage() {
  return (
    <Doc
      title="Depth"
      lede="Every elevation is one of a small set of shadows, lit from one light at the top left."
    >
      <Demo title="Four heights, on the page" classes="well · (the ground) · cn-raised-soft · panel · panel is-tilted">
        <div class="cn-stack cn-gap-32" style="width:100%">
          <div style={THREE_UP}>
            <Height name="Below the ground" cls=".well" note="One dark wall from the top left over the crust fill.">
              <div class="well cn-meta" style={SPEC_BOX}>Search invoices</div>
            </Height>
            <Height name="The ground" cls="--cn-surface-page" note="Base and nothing else.">
              <div class="cn-meta" style={SPEC_BOX}>Invoice #1042</div>
            </Height>
            <Height name="Raised, a control" cls=".cn-raised-soft" note="The same fill on a short shadow.">
              <div class="cn-bg-base cn-raised-soft cn-r-control cn-meta" style={SPEC_BOX}>Export</div>
            </Height>
          </div>
          <div style={THREE_UP}>
            <Height name="Raised, a panel" cls=".panel" note="The same fill on a long shadow.">
              <div class="panel cn-meta" style={SPEC_BOX}>Revenue</div>
            </Height>
            <Height name="The same panel, tipped" cls=".is-tilted" note="The one tilted aside, turned 1.4deg.">
              <div class="panel is-tilted cn-meta" style={SPEC_BOX}>This month</div>
            </Height>
            <Height name="Floating" cls="--shadow-pop" note="The overlay fill and the pop shadow.">
              <div class="cn-r-card cn-meta" style={`${SPEC_BOX};border:1px solid var(--edge-strong);background:var(--cn-surface-overlay);box-shadow:var(--shadow-pop)`}>Invoice sent</div>
            </Height>
          </div>
        </div>
      </Demo>

      <p class="cn-copy">
        Black on base reaches about 1.28:1 at most, so a shadow alone
        vanishes on a dim screen. It is the look and never the only cue: a
        chosen option is solid mauve, a pressable label is mauve text and an
        off control carries a pale mark.
      </p>

      <Demo
        title="The neu shadows"
        classes="cn-bg-base cn-r-card cn-raised | cn-raised-soft | well (cn-bg-well, cn-inset) | --neu-inset-soft"
        row
      >
        <Cube cls="cn-raised" />
        <Cube cls="cn-raised-soft" />
        <div style="display:grid;gap:12px;justify-items:center">
          <div class="well cn-r-card" style="width:128px;height:128px" />
          <code class="cn-code-meta">
            cn-inset
          </code>
        </div>
        <div style="display:grid;gap:12px;justify-items:center">
          <span style="display:flex;gap:10px;align-items:center">
            <input class="checkbox" type="checkbox" aria-label="inset-soft specimen" />
            <span class="stepper">
              <span>Draft</span>
            </span>
          </span>
          <code class="cn-code-meta">
            --neu-inset-soft
          </code>
        </div>
      </Demo>

      <p class="cn-copy">
        No component writes its own{" "}
        <code class="cn-code-inline">box-shadow</code>. It picks a token from
        the table below.
      </p>

      <Demo title="A panel inside a panel" classes="panel > panel">
        <div class="panel" style="max-width:520px;width:100%">
          <header class="panel-header">
            <h2>Billing</h2>
          </header>
          <div class="panel-body cn-stack cn-gap-16">
            <span class="cn-copy">Pro plan, billed monthly to the workspace owner.</span>
            <div class="panel panel-body cn-stack cn-gap-4">
              <span class="cn-label">Next invoice</span>
              <span class="cn-value">$1,240</span>
              <span class="cn-meta">Due Sep 1 · Visa ending 4242</span>
            </div>
          </div>
        </div>
      </Demo>

      <p class="cn-copy">
        The inner panel rests on its parent, so it takes{" "}
        <code class="cn-code-inline">--neu-raised-soft</code> and the card
        radius.
      </p>

      <Demo title="Press these" classes="cn-raised-soft cn-pressable | cn-engaged" row>
        <button type="button" class="btn cn-bg-base cn-text-mauve cn-edge cn-raised-soft cn-pressable">
          Save changes
        </button>
        <button type="button" class="btn cn-edge cn-engaged">
          Notifications on
        </button>
      </Demo>

      <Demo title="Radius roles" classes="cn-r-panel / cn-r-card / cn-r-control / cn-r-chip / cn-r-pill / cn-r-round" row>
        {[
          ["panel", "24px"],
          ["card", "16px"],
          ["control", "14px"],
          ["chip", "8px"],
          ["pill", "999px"],
          ["round", "50%"],
        ].map(([role, value]) => (
          <div key={role} style="display:grid;gap:10px;justify-items:center">
            <div
              class={`cn-bg-base cn-raised-soft cn-r-${role}`}
              style="width:64px;height:64px"
            />
            <code class="cn-code-meta">
              cn-r-{role}
            </code>
            <span class="cn-meta">{value}</span>
          </div>
        ))}
      </Demo>

      <Props
        title="Shadow tokens and utilities"
        rows={[
          { name: "--neu-raised", values: ".cn-raised", notes: "Panels: one long shadow, down and to the right." },
          { name: "--neu-raised-soft", values: ".cn-raised-soft", notes: "Link and button chips, and a panel inside a panel." },
          { name: "--plate / --hard-offset", notes: "The color and depth of the hard side under primary and secondary buttons, unchosen options and accent cards." },
          { name: "--neu-plate-cast", notes: "The soft shadow under a dark button's plate." },
          { name: "--neu-plate-seam", notes: "The even shadow round a dark button or a card held flush." },
          { name: "--neu-raised-hover", notes: "A raised chip under the pointer." },
          { name: "--neu-raised-sm", notes: "Avatars and marks." },
          { name: "--neu-inset", values: ".cn-inset", notes: "Wells and open accordions." },
          { name: "--neu-inset-field", notes: "Fields and open slots. Carved on every side." },
          { name: "--neu-inset-soft", notes: "Small carves: checkboxes, steps, the progress track." },
          { name: "--neu-inset-fill", notes: "The carve on solid mauve." },
          { name: "--shadow-pop", notes: "Overlays only." },
          { name: "--edge / --edge-soft / --edge-strong", default: "transparent", notes: "The edges of a raised surface, a separator and an overlay. prefers-contrast: more gives them a color." },
          { name: ".cn-pressable", notes: "Deepens its shadow on hover and goes flush while held." },
          { name: ".cn-engaged", notes: "A chosen or toggled option: solid mauve, pressed in, with dark text." },
          { name: ".cn-r-{panel,card,control,chip,pill,round}", notes: "Radii by role. Compact density steps every radius down." },
        ]}
      />
    </Doc>
  );
}
