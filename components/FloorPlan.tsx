"use client";

import { useState } from "react";
import { doorPath, gap, plans, type Rect } from "@/data/plan";
import { sections, type SectionId } from "@/data/site";

const line = "stroke-ink fill-none";
const soft = `${line} opacity-55`;

// Line-art furniture for the wide plan, so each room reads as what it is.
function Furniture() {
  const racks = [900, 966, 1032];
  return (
    <g className={soft} strokeWidth={1.5}>
      {/* workshop: bench, stools, tool cabinet */}
      <rect x={84} y={84} width={300} height={36} />
      <circle cx={160} cy={150} r={12} />
      <circle cx={280} cy={150} r={12} />
      <rect x={430} y={150} width={66} height={100} />
      {/* drafting room: tilted board, parallel rule, stool */}
      <rect
        x={570}
        y={110}
        width={200}
        height={120}
        transform="rotate(-6 670 170)"
      />
      <line x1={575} y1={150} x2={765} y2={130} />
      <circle cx={818} cy={250} r={14} />
      {/* plant room: three racks */}
      {racks.map((x) => (
        <g key={x}>
          <rect x={x} y={88} width={48} height={150} />
          {Array.from({ length: 9 }, (_, i) => (
            <line
              key={i}
              x1={x + 6}
              x2={x + 42}
              y1={102 + i * 15}
              y2={102 + i * 15}
            />
          ))}
        </g>
      ))}
      {/* study: desk, chair, bookshelf */}
      <rect x={90} y={346} width={170} height={58} />
      <circle cx={175} cy={432} r={16} />
      <rect x={390} y={346} width={28} height={170} />
      {/* entrance hall: rug */}
      <rect x={610} y={392} width={170} height={74} strokeDasharray="6 6" />
      {/* archive: shelving */}
      {[350, 396, 442].map((y) => (
        <rect key={y} x={890} y={y} width={220} height={22} />
      ))}
    </g>
  );
}

function Plan({
  kind,
  hover,
  setHover,
}: {
  kind: "wide" | "tall";
  hover: SectionId | null;
  setHover: (id: SectionId | null) => void;
}) {
  const p = plans[kind];
  const wide = kind === "wide";
  const [ox, oy, ow, oh] = p.outer;
  return (
    <svg
      viewBox={`0 0 ${p.w} ${p.h}`}
      className={`text-ink w-full ${wide ? "hidden md:block" : "md:hidden"}`}
      role="group"
      aria-label="Floor plan of this site. Each room is a section."
    >
      <defs>
        <pattern
          id={`hatch-${kind}`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="10"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.35"
          />
        </pattern>
      </defs>

      {wide && <Furniture />}

      {sections.map((s) => {
        const [x, y, w, h]: Rect = p.rooms[s.id];
        const on = hover === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={`${s.room}: ${s.title}`}
            onMouseEnter={() => setHover(s.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(s.id)}
            onBlur={() => setHover(null)}
            className="cursor-pointer outline-none"
          >
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              fill={on ? `url(#hatch-${kind})` : "transparent"}
            />
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              className={line}
              strokeWidth={wide ? 5 : 4}
            />
            {on && (
              <rect
                x={x + 8}
                y={y + 8}
                width={w - 16}
                height={h - 16}
                className={line}
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
            )}
            <text
              x={x + 22}
              y={y + h - (wide ? 50 : 44)}
              className="fill-ink wide font-semibold"
              fontSize={wide ? 26 : 24}
            >
              {s.room}
            </text>
            <text
              x={x + 22}
              y={y + h - (wide ? 26 : 22)}
              className="fill-ink font-mono opacity-75"
              fontSize={wide ? 14 : 14}
            >
              {s.title.toLowerCase()}
            </text>
            {wide && (
              <text
                x={x + w - 20}
                y={y + h - 26}
                textAnchor="end"
                className="fill-ink font-mono opacity-60"
                fontSize={12}
              >
                {(w / 100).toFixed(1)} × {(h / 100).toFixed(1)} m
              </text>
            )}
          </a>
        );
      })}

      <rect
        x={ox}
        y={oy}
        width={ow}
        height={oh}
        className={line}
        strokeWidth={wide ? 9 : 7}
      />

      {p.doors.map((d, i) => (
        <g key={i}>
          <line
            {...gap(d)}
            className="stroke-paper"
            strokeWidth={wide ? 11 : 9}
          />
          <path d={doorPath(d)} className={line} strokeWidth={1.5} />
        </g>
      ))}

      {wide && (
        <g className="fill-ink font-mono" fontSize={13}>
          {/* overall dimensions */}
          <g className={line} strokeWidth={1}>
            <line x1={60} y1={28} x2={1140} y2={28} />
            <line x1={60} y1={20} x2={60} y2={36} />
            <line x1={1140} y1={20} x2={1140} y2={36} />
            <line x1={28} y1={60} x2={28} y2={560} />
            <line x1={20} y1={60} x2={36} y2={60} />
            <line x1={20} y1={560} x2={36} y2={560} />
          </g>
          <rect x={570} y={18} width={60} height={20} className="fill-paper" />
          <text x={600} y={33} textAnchor="middle">
            10.8 m
          </text>
          <rect x={18} y={285} width={20} height={50} className="fill-paper" />
          <text
            x={33}
            y={310}
            textAnchor="middle"
            transform="rotate(-90 28 310)"
          >
            5.0 m
          </text>
          {/* scale bar, north arrow */}
          <g transform="translate(60 596)">
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={i * 100}
                y={0}
                width={100}
                height={8}
                className={i % 2 ? "fill-paper stroke-ink" : "fill-ink"}
              />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <text
                key={i}
                x={i * 100}
                y={28}
                textAnchor="middle"
                fontSize={11}
              >
                {i}
              </text>
            ))}
            <text x={318} y={28} fontSize={11}>
              m
            </text>
          </g>
          <g transform="translate(1112 604)">
            <circle r={16} className={line} strokeWidth={1.2} />
            <path d="M0 -13 L6 6 L0 2 L-6 6 Z" className="fill-ink" />
            <text y={-22} textAnchor="middle" fontSize={11}>
              N
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

export default function FloorPlan() {
  const [hover, setHover] = useState<SectionId | null>(null);
  const room = sections.find((s) => s.id === hover);
  return (
    <figure>
      <Plan kind="wide" hover={hover} setHover={setHover} />
      <Plan kind="tall" hover={hover} setHover={setHover} />
      <figcaption className="text-ink-2 mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm">
        <span>Ground floor, scale 1:100. Every room is a section.</span>
        <span aria-live="polite" className="text-ink">
          {room ? `${room.room}. ${room.caption}` : "Pick a room to walk in."}
        </span>
      </figcaption>
    </figure>
  );
}
