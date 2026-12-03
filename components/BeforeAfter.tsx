import CaseStudyFigure from "./CaseStudyFigure";
import ProseColumn from "./ProseColumn";

type Shot = { src: string; alt: string; width: number; height: number };

export type Mapping = {
  /** Short name of what wasn't working (Before). */
  problem: string;
  /** What was wrong with it, explained. */
  detail: React.ReactNode;
  /** Short name of the change (After). */
  fix: string;
  /** Why the change is better. */
  why: React.ReactNode;
};

// Fixed colours, not theme tokens: they must match the numbered markers
// baked into the annotated screenshots in both light and dark themes.
const BEFORE_COLOR = "bg-[#EA580C]";
const AFTER_COLOR = "bg-[#2563EB]";

function Badge({ n, color }: { n: number; color: string }) {
  return (
    <span
      aria-hidden
      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${color}`}
    >
      {n}
    </span>
  );
}

function Heading({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
      <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {children}
    </p>
  );
}

/** Before/after walkthrough. The Before screenshot (numbered orange markers)
 * comes first with each problem explained; the After screenshot (matching
 * blue numbers) follows with a one-line Before → After mapping per number
 * and the reasoning behind it. Screenshots span the middle column; the
 * text sits in the reading column. */
export default function BeforeAfter({
  before,
  after,
  items,
}: {
  before: Shot;
  after: Shot;
  items: Mapping[];
}) {
  return (
    <div className="space-y-10">
      <div>
        <Heading color={BEFORE_COLOR}>Before: what wasn&rsquo;t working</Heading>
        <CaseStudyFigure {...before} frame fullBleed />
        <ProseColumn className="mt-6">
          <ol className="space-y-4">
            {items.map((item, i) => (
              <li key={item.problem} className="flex gap-3">
                <Badge n={i + 1} color={BEFORE_COLOR} />
                <p className="copy-body text-body">
                  <span className="sr-only">{i + 1}. </span>
                  <strong className="text-ink">{item.problem}.</strong> {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </ProseColumn>
      </div>

      <div>
        <Heading color={AFTER_COLOR}>After: how each one maps</Heading>
        <CaseStudyFigure {...after} frame fullBleed />
        <ProseColumn className="mt-6">
          <ol className="space-y-5">
            {items.map((item, i) => (
              <li key={item.fix} className="flex gap-3">
                <Badge n={i + 1} color={AFTER_COLOR} />
                <div>
                  <p className="text-sm text-muted">
                    <span className="sr-only">{i + 1}. Before: </span>
                    <span className="line-through decoration-1">{item.problem}</span>
                    <span aria-hidden> &rarr;</span>
                  </p>
                  <p className="font-semibold text-ink">
                    <span className="sr-only">After: </span>
                    {item.fix}
                  </p>
                  <p className="copy-body mt-1 text-body">{item.why}</p>
                </div>
              </li>
            ))}
          </ol>
        </ProseColumn>
      </div>
    </div>
  );
}
