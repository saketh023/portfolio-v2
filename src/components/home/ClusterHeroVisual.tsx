import { useEffect, useRef, useState } from 'react';

interface Point {
  x: number;
  y: number;
}

interface ShardNode {
  id: string;
  label: string;
  role: "leader" | "follower";
  x: number;
  y: number;
}

interface Shard {
  id: string;
  name: string;
  box: { x: number; y: number; width: number; height: number };
  leader: ShardNode;
  followers: [ShardNode, ShardNode];
}

interface Packet {
  id: string;
  x: number;
  y: number;
  variant: "prepare" | "paxos" | "commit";
}

const CYCLE_MS = 9000;
const INITIAL_ELAPSED = 2200;

const COORD_ANCHOR: Point = { x: 230, y: 62 };

const SHARDS: Shard[] = [
  {
    id: "s1",
    name: "SHARD 01",
    box: { x: 20, y: 108, width: 126, height: 122 },
    leader: { id: "L1", label: "L1", role: "leader", x: 83, y: 138 },
    followers: [
      { id: "F1", label: "F1", role: "follower", x: 50, y: 192 },
      { id: "F2", label: "F2", role: "follower", x: 116, y: 192 },
    ],
  },
  {
    id: "s2",
    name: "SHARD 02",
    box: { x: 167, y: 108, width: 126, height: 122 },
    leader: { id: "L2", label: "L2", role: "leader", x: 230, y: 138 },
    followers: [
      { id: "F3", label: "F3", role: "follower", x: 197, y: 192 },
      { id: "F4", label: "F4", role: "follower", x: 263, y: 192 },
    ],
  },
  {
    id: "s3",
    name: "SHARD 03",
    box: { x: 314, y: 108, width: 126, height: 122 },
    leader: { id: "L3", label: "L3", role: "leader", x: 377, y: 138 },
    followers: [
      { id: "F5", label: "F5", role: "follower", x: 344, y: 192 },
      { id: "F6", label: "F6", role: "follower", x: 410, y: 192 },
    ],
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function quadBezier(p0: Point, p1: Point, p2: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

function coordToLeaderPoint(leader: ShardNode, t: number): Point {
  const target: Point = { x: leader.x, y: leader.y - 14 };
  const control: Point = { x: COORD_ANCHOR.x, y: 92 };
  return quadBezier(COORD_ANCHOR, control, target, t);
}

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export default function ClusterHeroVisual() {
  const figure = useRef<HTMLElement>(null);
  const elapsedTime = useRef(INITIAL_ELAPSED);
  const [totalElapsed, setTotalElapsed] = useState(INITIAL_ELAPSED);
  const [canAnimate, setCanAnimate] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setCanAnimate(!mediaQuery.matches);
    updateMotion();
    mediaQuery.addEventListener('change', updateMotion);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (figure.current) observer.observe(figure.current);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!canAnimate || !inView || paused) return;
    let frameId = 0;
    const startTime = performance.now();
    const startingElapsed = elapsedTime.current;

    const tick = (now: number) => {
      elapsedTime.current = startingElapsed + now - startTime;
      setTotalElapsed(elapsedTime.current);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [canAnimate, inView, paused]);

  const elapsed = totalElapsed % CYCLE_MS;
  const txId = 4092 + Math.floor(totalElapsed / CYCLE_MS);

  // Phase windows (ms):
  // 0    - 1100 : AI Coordinator dispatches tx
  // 1100 - 2700 : 2PC Prepare (Coord -> Leaders)
  // 2700 - 4100 : Multi-Paxos Replicate (Leaders -> Followers)
  // 4100 - 5400 : Multi-Paxos Quorum Ack (Followers -> Leaders)
  // 5400 - 6600 : 2PC Vote-Yes (Leaders -> Coord)
  // 6600 - 7800 : 2PC Global Commit (Coord -> Leaders)
  // 7800 - 9000 : AI Eval Sync & Commit Confirm
  const phase =
    elapsed < 1100
      ? { code: "AI_DISPATCH", label: "AI ROUTER · DISPATCH TX" }
      : elapsed < 2700
      ? { code: "2PC_PREPARE", label: "2PC PREPARE → LEADERS" }
      : elapsed < 4100
      ? { code: "PAXOS_PREP", label: "PAXOS REPLICATE" }
      : elapsed < 5400
      ? { code: "PAXOS_ACK", label: "PAXOS QUORUM ACK" }
      : elapsed < 6600
      ? { code: "2PC_VOTE", label: "2PC VOTE-YES → COORD" }
      : elapsed < 7800
      ? { code: "2PC_COMMIT", label: "2PC GLOBAL COMMIT" }
      : { code: "AI_SYNC", label: "COMMITTED · INDEX SYNCED" };

  const packets: Packet[] = [];

  if (elapsed >= 1100 && elapsed < 2700) {
    const t = easeInOut((elapsed - 1100) / 1600);
    SHARDS.forEach((s) => {
      const pt = coordToLeaderPoint(s.leader, t);
      packets.push({ id: `prep-${s.id}`, x: pt.x, y: pt.y, variant: "prepare" });
    });
  } else if (elapsed >= 2700 && elapsed < 4100) {
    const t = easeInOut((elapsed - 2700) / 1400);
    SHARDS.forEach((s) => {
      s.followers.forEach((f) => {
        packets.push({
          id: `pax-out-${f.id}`,
          x: lerp(s.leader.x, f.x, t),
          y: lerp(s.leader.y, f.y, t),
          variant: "paxos",
        });
      });
    });
  } else if (elapsed >= 4100 && elapsed < 5400) {
    const t = easeInOut((elapsed - 4100) / 1300);
    SHARDS.forEach((s) => {
      s.followers.forEach((f) => {
        packets.push({
          id: `pax-in-${f.id}`,
          x: lerp(f.x, s.leader.x, t),
          y: lerp(f.y, s.leader.y, t),
          variant: "paxos",
        });
      });
    });
  } else if (elapsed >= 5400 && elapsed < 6600) {
    const t = easeInOut((elapsed - 5400) / 1200);
    SHARDS.forEach((s) => {
      const pt = coordToLeaderPoint(s.leader, 1 - t);
      packets.push({ id: `vote-${s.id}`, x: pt.x, y: pt.y, variant: "prepare" });
    });
  } else if (elapsed >= 6600 && elapsed < 7800) {
    const t = easeInOut((elapsed - 6600) / 1200);
    SHARDS.forEach((s) => {
      const pt = coordToLeaderPoint(s.leader, t);
      packets.push({ id: `commit-${s.id}`, x: pt.x, y: pt.y, variant: "commit" });
    });
  }

  const coordActive =
    phase.code === "AI_DISPATCH" ||
    phase.code === "2PC_VOTE" ||
    phase.code === "AI_SYNC";
  const leadersActive =
    phase.code === "2PC_PREPARE" ||
    phase.code === "PAXOS_ACK" ||
    phase.code === "2PC_COMMIT" ||
    phase.code === "AI_SYNC";
  const followersActive =
    phase.code === "PAXOS_PREP" ||
    phase.code === "PAXOS_ACK" ||
    phase.code === "AI_SYNC";
  const isCommitted = phase.code === "2PC_COMMIT" || phase.code === "AI_SYNC";

  // Telemetry pulse position along the illustrative waveform (x: 24 -> 436).
  const waveProgress = (elapsed % 3000) / 3000;
  const wavePulseX = 24 + waveProgress * 412;

  return (
    <figure ref={figure} className="w-full rounded-md border border-surface-container bg-raised px-3 pb-3">
      <figcaption className="flex min-h-11 items-center justify-between gap-2 font-mono text-mono-sm text-outline">
        <span className="text-on-surface">Cluster simulation</span>
        <span className="flex items-center gap-1">
          <span className="whitespace-nowrap tabular-nums">TX #{txId}</span>
          <button
            type="button"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-on-surface hover:bg-nested disabled:invisible"
            aria-label={paused ? 'Resume cluster animation' : 'Pause cluster animation'}
            disabled={!canAnimate}
            onClick={() => setPaused(!paused)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              {paused ? <path d="M4 2v10l8-5z" /> : <path d="M3 2h2v10H3zm6 0h2v10H9z" />}
            </svg>
          </button>
        </span>
      </figcaption>

      {/* Main Visualization Canvas */}
      <div className="overflow-hidden rounded-sm border border-surface-container bg-surface">
        <svg
          viewBox="0 0 460 288"
          className="block h-auto w-full select-none"
          role="img"
          aria-label="Illustrative Two-Phase Commit and Multi-Paxos cluster with nine nodes across three shards and an AI router coordinator"
        >
          {/* Subtle Background Grid */}
          <g className="stroke-surface-container" strokeWidth="0.75">
            {[92, 184, 276, 368].map((x) => (
              <line key={`vg-${x}`} x1={x} y1={0} x2={x} y2={288} />
            ))}
            {[76, 154, 232].map((y) => (
              <line key={`hg-${y}`} x1={0} y1={y} x2={460} y2={y} />
            ))}
          </g>

          {/* Corner Crosshairs */}
          <g className="fill-outline-variant font-mono text-[11px]">
            <text x="10" y="18">+</text>
            <text x="442" y="18">+</text>
            <text x="10" y="278">+</text>
            <text x="442" y="278">+</text>
          </g>

          {/* Edges: Coordinator -> Shard Leaders */}
          {SHARDS.map((shard) => {
            const d = `M ${COORD_ANCHOR.x} ${COORD_ANCHOR.y} Q ${COORD_ANCHOR.x} 92 ${shard.leader.x} ${shard.leader.y - 14}`;
            const activeEdge =
              phase.code === "2PC_PREPARE" ||
              phase.code === "2PC_VOTE" ||
              phase.code === "2PC_COMMIT";
            return (
              <path
                key={`edge-coord-${shard.id}`}
                d={d}
                fill="none"
                strokeWidth={activeEdge ? 1.6 : 1.1}
                strokeDasharray={phase.code === "2PC_PREPARE" ? "4 3" : undefined}
                className={
                  isCommitted
                    ? "stroke-on-surface/75 transition-colors duration-300"
                    : activeEdge
                    ? "stroke-accent/80 transition-colors duration-300"
                    : "stroke-outline-variant transition-colors duration-300"
                }
              />
            );
          })}

          {/* AI Router / Coordinator Node */}
          <g>
            <rect
              x={140}
              y={24}
              width={180}
              height={38}
              rx={8}
              strokeWidth={coordActive ? 1.5 : 1}
              className={`transition-colors duration-300 ${
                coordActive
                  ? "fill-raised stroke-accent"
                  : "fill-raised stroke-outline-variant"
              }`}
            />
            <circle
              cx={156}
              cy={43}
              r={3.5}
              className={
                isCommitted
                  ? "fill-on-surface"
                  : coordActive
                  ? "fill-accent"
                  : "fill-outline-variant"
              }
            />
            <text
              x={168}
              y={40}
              className="fill-on-surface font-mono text-[13px] font-semibold tracking-wide"
            >
              AI ROUTER · COORD
            </text>
            <text
              x={168}
              y={53}
              className="fill-outline font-mono text-[11px] tracking-wider"
            >
              RAG / TX ROUTER
            </text>
          </g>

          {/* 3 Shards (9 Nodes Total) */}
          {SHARDS.map((shard) => {
            const [f1, f2] = shard.followers;
            const paxosActive =
              phase.code === "PAXOS_PREP" || phase.code === "PAXOS_ACK";

            return (
              <g key={shard.id}>
                {/* Shard Container */}
                <rect
                  x={shard.box.x}
                  y={shard.box.y}
                  width={shard.box.width}
                  height={shard.box.height}
                  rx={10}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  className={
                    isCommitted
                      ? "fill-on-surface/5 stroke-on-surface/55 transition-colors duration-300"
                      : paxosActive
                      ? "fill-accent/5 stroke-accent/55 transition-colors duration-300"
                      : "fill-raised stroke-outline-variant transition-colors duration-300"
                  }
                />

                {/* Intra-Shard Edges */}
                <line
                  x1={shard.leader.x}
                  y1={shard.leader.y}
                  x2={f1.x}
                  y2={f1.y}
                  strokeWidth={paxosActive ? 1.5 : 1}
                  className={
                    isCommitted
                      ? "stroke-on-surface/65"
                      : paxosActive
                      ? "stroke-accent/75"
                      : "stroke-outline-variant"
                  }
                />
                <line
                  x1={shard.leader.x}
                  y1={shard.leader.y}
                  x2={f2.x}
                  y2={f2.y}
                  strokeWidth={paxosActive ? 1.5 : 1}
                  className={
                    isCommitted
                      ? "stroke-on-surface/65"
                      : paxosActive
                      ? "stroke-accent/75"
                      : "stroke-outline-variant"
                  }
                />
                <line
                  x1={f1.x}
                  y1={f1.y}
                  x2={f2.x}
                  y2={f2.y}
                  strokeWidth={0.9}
                  strokeDasharray="2 3"
                  className="stroke-outline-variant/80"
                />

                {/* Leader Node */}
                <g>
                  <circle
                    cx={shard.leader.x}
                    cy={shard.leader.y}
                    r={14}
                    strokeWidth={leadersActive ? 1.75 : 1.1}
                    className={`transition-colors duration-300 ${
                      isCommitted
                        ? "fill-raised stroke-on-surface"
                        : leadersActive
                        ? "fill-raised stroke-accent"
                        : "fill-raised stroke-outline-variant"
                    }`}
                  />
                  <text
                    x={shard.leader.x}
                    y={shard.leader.y + 3.5}
                    textAnchor="middle"
                    className="fill-on-surface font-mono text-[12px] font-semibold"
                  >
                    {shard.leader.label}
                  </text>
                </g>

                {/* Follower Nodes */}
                {shard.followers.map((node) => (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={11.5}
                      strokeWidth={followersActive ? 1.5 : 1}
                      className={`transition-colors duration-300 ${
                        isCommitted
                          ? "fill-raised stroke-on-surface/80"
                          : followersActive
                          ? "fill-raised stroke-accent/80"
                          : "fill-raised stroke-outline-variant"
                      }`}
                    />
                    <text
                      x={node.x}
                      y={node.y + 3}
                      textAnchor="middle"
                      className="fill-on-surface-variant font-mono text-[12px] font-medium"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}

                {/* Shard Footer Label */}
                <text
                  x={shard.box.x + shard.box.width / 2}
                  y={shard.box.y + shard.box.height - 9}
                  textAnchor="middle"
                  className="fill-outline font-mono text-[12px] tracking-widest"
                >
                  {shard.name}
                </text>
              </g>
            );
          })}

          {/* Animated Moving Communication Signals */}
          {packets.map((pkt) => {
            const fillClass =
              pkt.variant === "commit"
                ? "fill-on-surface"
                : "fill-accent";
            const haloClass =
              pkt.variant === "commit"
                ? "fill-on-surface/20"
                : "fill-accent/25";
            return (
              <g key={pkt.id}>
                <circle cx={pkt.x} cy={pkt.y} r={7} className={haloClass} />
                <circle cx={pkt.x} cy={pkt.y} r={3.2} className={fillClass} />
              </g>
            );
          })}

          {/* Bottom AI Eval & Consensus Telemetry Strip */}
          <g>
            <path
              d="M 24 268 L 116 268 L 126 258 L 136 277 L 146 260 L 156 268 L 288 268 L 296 262 L 304 273 L 312 268 L 436 268"
              fill="none"
              strokeWidth="1.25"
              className={
                isCommitted
                  ? "stroke-on-surface/75 transition-colors duration-300"
                  : "stroke-accent/75 transition-colors duration-300"
              }
            />
            {/* Moving scan pulse along the telemetry line */}
            <circle
              cx={wavePulseX}
              cy={268}
              r={2.8}
              className={
                isCommitted
                  ? "fill-on-surface"
                  : "fill-accent"
              }
            />
          </g>
        </svg>
      </div>

      <div className="mt-gutter-sm grid gap-x-gutter-sm gap-y-1 font-mono text-mono-sm text-outline sm:grid-cols-[1fr_auto]">
        <span data-cluster-phase={phase.code} className="text-on-surface">{phase.label}</span>
        <span>3 shards · 9 nodes</span>
      </div>
    </figure>
  );
}
