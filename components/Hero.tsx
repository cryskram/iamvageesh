import { BEND, LANE_COLOR, LANE_STROKE, laneX, log } from "@/data/log";
import { ext } from "@/data/site";
import Ref from "./Ref";

// The tip of the commit graph: it draws itself row by row on load (CSS only, off for reduced motion).
const H = "clamp(2.4rem,8vw,5.75rem)"; // name size; the HEAD node sits on its first line
const HEAD_S = 0.4; // seconds the line takes down the tall name row
const STEP = 0.18; // and down each row after it
const NODE_Y = 28; // px to the node on branch rows: half of py-3.5 + a 28px line

const root = log[log.length - 1];

type Row = { lane: number; content: React.ReactNode; refs?: string[] };

const rows: Row[] = [
  {
    lane: 0,
    refs: ["HEAD -> main"],
    content: (
      <>
        <h1
          className="semi-wide leading-[0.95] font-semibold tracking-[-0.015em]"
          style={{ fontSize: H }}
        >
          Vageesh G&nbsp;N
        </h1>
        <p className="mt-5 max-w-[34ch] text-xl leading-snug md:text-2xl">
          I build backend systems and the infrastructure under them, and try to
          keep both boring at 3&nbsp;a.m.
        </p>
      </>
    ),
  },
  {
    lane: 1,
    refs: ["lab"],
    content: (
      <>
        <span className="text-ink-2">exploring</span> Kubernetes, Nix and how
        deploy platforms work
      </>
    ),
  },
  {
    lane: 2,
    refs: ["orbit"],
    content: (
      <>
        <span className="text-ink-2">building</span>{" "}
        <a href="#orbit" className="link font-semibold">
          Orbit
        </a>
        , my own small Heroku
      </>
    ),
  },
  {
    lane: 2,
    refs: ["nightjar"],
    content: (
      <>
        <span className="text-ink-2">running</span>{" "}
        <a
          href="https://nightjar.vageesh.in"
          {...ext}
          className="link font-semibold"
        >
          Nightjar
        </a>
        , which keeps watch over my websites
      </>
    ),
  },
  {
    lane: 0,
    content: (
      <>
        <span className="text-ink-2">
          Building things since {root.date.split(" ")[1]}.
        </span>{" "}
        <a href="#log" className="link font-semibold">
          Read the log
        </a>
      </>
    ),
  },
];

export default function Hero() {
  return (
    <header className="px-5 pt-14 pb-14 sm:px-8 md:pt-20 md:pb-20">
      <ol>
        {rows.map((row, i) => {
          const head = i === 0;
          const last = i === rows.length - 1;
          const y = head ? `calc(${H} * 0.5)` : `${NODE_Y}px`;
          const start = head ? 0 : HEAD_S + (i - 1) * STEP;
          const node = head ? 0 : STEP / 2; // the line passes a row's node halfway down
          const t = (extra: number) => ({
            animationDelay: `calc(var(--splash) + ${(start + extra).toFixed(2)}s)`,
          });
          return (
            <li key={i} className="grid grid-cols-[64px_minmax(0,1fr)]">
              <div aria-hidden="true" className="relative">
                {/* main runs from HEAD down to the last row */}
                <span
                  className="grow-down bg-ink-2 absolute w-[2px]"
                  style={{
                    left: laneX(0) - 1,
                    top: head ? y : 0,
                    ...(last ? { height: y } : { bottom: -1 }),
                    ...t(0),
                    animationDuration: `${head ? HEAD_S : last ? STEP / 2 : STEP}s`,
                  }}
                />
                {row.lane > 0 && (
                  <svg
                    className="absolute top-0 left-0 overflow-visible"
                    width={64}
                    height={NODE_Y + BEND}
                  >
                    <path
                      pathLength={1}
                      d={`M${laneX(row.lane)} ${NODE_Y} C${laneX(row.lane)} ${NODE_Y + BEND * 0.7} ${laneX(0)} ${NODE_Y + BEND * 0.3} ${laneX(0)} ${NODE_Y + BEND}`}
                      className={`draw ${LANE_STROKE[row.lane]} fill-none`}
                      strokeWidth={2}
                      style={t(node)}
                    />
                  </svg>
                )}
                <span
                  className={`pop absolute rounded-full ${
                    head
                      ? "bg-accent ring-accent/30 ring-4"
                      : `border-paper border-2 ${LANE_COLOR[row.lane]}`
                  }`}
                  style={{
                    left: laneX(row.lane) - (head ? 8 : 6),
                    top: `calc(${y} - ${head ? 8 : 6}px)`,
                    width: head ? 16 : 12,
                    height: head ? 16 : 12,
                    ...t(node),
                  }}
                />
              </div>
              <div
                className={`rise min-w-0 ${head ? "pb-10" : "py-3.5 text-lg leading-7"}`}
                style={t(node)}
              >
                {head ? (
                  <>
                    {row.content}
                    <p className="mt-4 [&>span]:ml-0">
                      {row.refs?.map((r) => (
                        <Ref key={r} r={r} />
                      ))}
                    </p>
                  </>
                ) : (
                  <p>
                    {row.content}
                    {row.refs?.map((r) => (
                      <Ref key={r} r={r} />
                    ))}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </header>
  );
}
