import { useState } from "react";
import { SourceBadge } from "../components/SourceBadge";
import { AgentSearch } from "../components/AgentSearch";

/**
 * What the governed Supply Chain Enterprise domain looks like inside Snowflake itself.
 *
 * These are Snowsight screenshots of the Business Ontology page, not app renderings, so a viewer can match what the
 * app reads to the place it is defined and approved (tools/capture_screenshots.py, US demo account).
 */
const SHOTS: { file: string; title: string; where: string; points: string[]; why: string }[] = [
  {
    file: "ont_graph.png", title: "The Supply Chain Enterprise domain graph", where: "Business Ontology → Graph",
    points: [
      "33 nodes and 49 relationships, approved and active: 23 entities, 6 metrics, a dimension and 3 Action nodes",
      "Hierarchy: Party → Supplier and Customer; Facility → Plant and Distribution Center; Order → Sales, Production, Purchase and Planned Order",
      "Business verbs as edges: produces, is delivered from, fulfills, is grouped in, propagates along; Action nodes act on Sales Order, Plant and Recovery Change Request",
    ],
    why: "These are the relationships the scenario network, the ripple, the recovery plan and the agent's decisions are read from.",
  },
  {
    file: "ont_plant.png", title: "Plant: where the ripple lands", where: "Plant node",
    points: [
      "Definition, synonyms (Werk, WERKS) and the relationships to Product Family, Plant Capacity, Inventory Buffer and Equipment",
      "Representations: VW_ONT_PLANT, SCN_CAPACITY and SCN_ECONOMICS, the views the scenario engine reads",
    ],
    why: "Every relation the scenario uses to find exposed plants and customer markets is visible and governed here.",
  },
  {
    file: "ont_action.png", title: "Reassign Delivering Plant: a governed action", where: "Action node",
    points: [
      "Its contract: parameters, the four criteria that must hold, the effects in S/4HANA and the procedure that executes it",
      "Acts on Sales Order; the agent reads these criteria before it answers any \"can we reassign\" question",
    ],
    why: "A decision is made against the governed contract, not inferred from data, and the same contract gates the write-back.",
  },
];

export default function SnowflakeOntology() {
  const [open, setOpen] = useState<string | null>(null);
  // screenshots are captured separately (public/snowsight/); a shot not captured yet is left out rather than shown broken
  const [missing, setMissing] = useState<Set<string>>(new Set());
  const src = (f: string) => `${import.meta.env.BASE_URL}snowsight/${f}`;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-slate-600">
        <SourceBadge source="native" />
        <span>
          Screenshots from <b>Snowsight → Horizon Catalog → Business Ontology</b>, the native Snowflake
          feature. The Ontology page renders the same domain inside the app; this page shows where it is
          defined, approved and audited. Click any image to enlarge it.
        </span>
      </div>

      {SHOTS.filter((s) => !missing.has(s.file)).map((s, i) => (
        <section key={s.file} className="grid gap-4 rounded-lg border border-gray-200 bg-white p-4 lg:grid-cols-[3fr_2fr]">
          <button className="overflow-hidden rounded-md border border-gray-200" onClick={() => setOpen(s.file)}>
            <img src={src(s.file)} alt={s.title} className="w-full" loading="lazy"
              onError={() => setMissing((m) => new Set(m).add(s.file))} />
          </button>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-sky-700">
              {i + 1}. {s.where}
            </div>
            <h2 className="mt-1 text-base font-bold text-slate-800">{s.title}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-3 text-sm text-slate-700"><b>Why it matters:</b> {s.why}</p>
          </div>
        </section>
      ))}

      <AgentSearch />

      <p className="text-xs text-slate-500">
        Business Ontology is in preview and enabled on the US demo account. Screenshots from the US demo account.
      </p>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6" onClick={() => setOpen(null)}>
          <img src={src(open)} alt="" className="max-h-full max-w-full rounded-md shadow-2xl" />
        </div>
      )}
    </div>
  );
}
