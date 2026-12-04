import type { CSSProperties } from "react";
import { SceneLink } from "./Scene";
import type { NavItem } from "../../lib/content";

type Tone = "lit" | "dark" | "red";

const SHAPES: [number, number, number][][] = [
  [[112, 150, 58], [172, 112, 70], [246, 118, 64], [300, 152, 54], [205, 166, 66], [140, 172, 48], [268, 172, 50]],
  [[96, 158, 50], [150, 120, 62], [214, 100, 72], [282, 126, 62], [318, 160, 44], [190, 168, 64], [250, 170, 56]],
  [[120, 142, 56], [184, 108, 66], [250, 126, 66], [304, 160, 50], [160, 172, 60], [232, 174, 60]],
];

/** One hidden SVG holds the shared filter + gradients every cloud references. */
export function CloudDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="rr-puff" filterUnits="userSpaceOnUse" x="-30" y="-30" width="460" height="300">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.036" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
        <radialGradient id="rr-c-lit" gradientUnits="userSpaceOnUse" cx="165" cy="85" r="220">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eef4ff" />
          <stop offset="1" stopColor="#b7cdf5" />
        </radialGradient>
        <radialGradient id="rr-c-red" gradientUnits="userSpaceOnUse" cx="165" cy="85" r="220">
          <stop offset="0" stopColor="#ff7a88" />
          <stop offset="0.55" stopColor="#ff3b4f" />
          <stop offset="1" stopColor="#d41f35" />
        </radialGradient>
        <radialGradient id="rr-c-dark" gradientUnits="userSpaceOnUse" cx="165" cy="85" r="230">
          <stop offset="0" stopColor="#2f4fa6" />
          <stop offset="0.6" stopColor="#16296e" />
          <stop offset="1" stopColor="#081438" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function CloudShape({ variant = 0, tone = "lit" }: { variant?: number; tone?: Tone }) {
  const s = SHAPES[variant % SHAPES.length];
  const fill = tone === "dark" ? "url(#rr-c-dark)" : tone === "red" ? "url(#rr-c-red)" : "url(#rr-c-lit)";
  const shade = tone === "dark" ? "#040a22" : "#6f86bd";
  const line = tone === "dark" ? "#4a68c4" : tone === "red" ? "#f7a9c1" : "#c9dbff";
  return (
    <svg viewBox="0 0 400 240" aria-hidden="true" focusable="false">
      <g filter="url(#rr-puff)">
        <g fill={shade} opacity={tone === "dark" ? 0.9 : 0.5} transform="translate(0 9)">
          {s.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
          <rect x="84" y="150" width="236" height="52" rx="26" />
        </g>
        <g fill={line}>
          {s.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r + 5} />
          ))}
          <rect x="79" y="145" width="246" height="62" rx="31" />
        </g>
        <g fill={fill}>
          {s.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
          <rect x="84" y="150" width="236" height="52" rx="26" />
        </g>
      </g>
      {tone !== "dark" ? (
        <g aria-hidden="true">
          <path className="star star-a" transform="translate(364 40) scale(2)" d="M0 -11 Q1.6 -1.6 11 0 Q1.6 1.6 0 11 Q-1.6 1.6 -11 0 Q-1.6 -1.6 0 -11z" fill="#ffe27a" stroke="#fff6c9" strokeWidth="0.8" />
          <path className="star star-b" transform="translate(34 56) scale(1.4)" d="M0 -11 Q1.6 -1.6 11 0 Q1.6 1.6 0 11 Q-1.6 1.6 -11 0 Q-1.6 -1.6 0 -11z" fill="#ffe27a" stroke="#fff6c9" strokeWidth="0.8" />
        </g>
      ) : null}
    </svg>
  );
}

export type CloudPos = { l: string; t: string; z: number; dur: number; del: number };

export function NavCloud({ item, index, pos }: { item: NavItem; index: number; pos: CloudPos }) {
  const style = {
    "--l": pos.l,
    "--t": pos.t,
    "--z": pos.z,
    "--dur": pos.dur + "s",
    "--del": pos.del + "s",
  } as CSSProperties;
  return (
    <li className="cloud-pos" style={style}>
      <div className="cloud-par">
        <div className="cloud-drift">
          <SceneLink
            to={item.to}
            label={"SCENE 0" + (index + 1) + " · " + item.label.toUpperCase()}
            className="cloud-link"
            aria-label={item.label + ": " + item.sub}
          >
            <Satellites index={index} />
            <CloudShape variant={index} />
            <span className="cloud-label">
              <b>
                {item.lines.map((ln, i) => (
                  <span key={i}>{ln}</span>
                ))}
              </b>
              <small>{item.sub}</small>
            </span>
          </SceneLink>
        </div>
      </div>
    </li>
  );
}

export function MiniCloud({ item, index, current }: { item: NavItem; index: number; current: boolean }) {
  return (
    <SceneLink
      to={item.to}
      label={"SCENE 0" + (index + 1) + " · " + item.label.toUpperCase()}
      className="mini"
      aria-current={current ? "page" : undefined}
      aria-label={item.label}
    >
      <CloudShape variant={index} tone={current ? "red" : "lit"} />
      <span className="cloud-label">
        <b>
          {item.lines.map((ln, i) => (
            <span key={i}>{ln}</span>
          ))}
        </b>
      </span>
    </SceneLink>
  );
}

export function AmbientCloud({ variant, x, y, dur, del }: { variant: number; x: string; y: string; dur: number; del: number }) {
  const style = { "--x": x, "--y": y, "--dur": dur + "s", "--del": del + "s" } as CSSProperties;
  return (
    <div className="amb" style={style} aria-hidden="true">
      <CloudShape variant={variant} tone="dark" />
    </div>
  );
}

type PuffTone = "white" | "pink" | "blue";

export function Puff({ tone = "white" }: { tone?: PuffTone; face?: boolean }) {
  const c =
    tone === "pink"
      ? { hi: "#ffe3e6", mid: "#ff9aa5", lo: "#d9485a" }
      : tone === "blue"
        ? { hi: "#eef4ff", mid: "#b4ccf6", lo: "#6f93d6" }
        : { hi: "#ffffff", mid: "#e6eefc", lo: "#9db5e0" };
  const id = "pf-" + tone;
  return (
    <svg viewBox="0 0 150 90" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id} cx="38%" cy="22%" r="85%">
          <stop offset="0" stopColor={c.hi} />
          <stop offset="0.55" stopColor={c.mid} />
          <stop offset="1" stopColor={c.lo} />
        </radialGradient>
        <filter id={id + "-b"} x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <g fill={"url(#" + id + ")"} filter={"url(#" + id + "-b)"}>
        <circle cx="30" cy="60" r="17" />
        <circle cx="52" cy="44" r="24" />
        <circle cx="80" cy="36" r="27" />
        <circle cx="106" cy="48" r="22" />
        <circle cx="123" cy="62" r="15" />
        <ellipse cx="76" cy="66" rx="60" ry="15" />
      </g>
    </svg>
  );
}

export function Sparkle({ color = "#fff6c9" }: { color?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" aria-hidden="true" focusable="false">
      <path d="M0 -11 Q1.6 -1.6 11 0 Q1.6 1.6 0 11 Q-1.6 1.6 -11 0 Q-1.6 -1.6 0 -11z" fill={color} />
    </svg>
  );
}

const SATS: { tone: PuffTone; face: boolean; w: string; l: string; t: string; d: string }[][] = [
  [
    { tone: "pink", face: false, w: "27%", l: "-12%", t: "-14%", d: "-1s" },
    { tone: "blue", face: false, w: "21%", l: "88%", t: "6%", d: "-3s" },
    { tone: "white", face: false, w: "17%", l: "80%", t: "88%", d: "-2s" },
  ],
  [
    { tone: "blue", face: false, w: "24%", l: "84%", t: "-10%", d: "-2s" },
    { tone: "white", face: false, w: "19%", l: "-10%", t: "70%", d: "-4s" },
    { tone: "pink", face: false, w: "16%", l: "70%", t: "92%", d: "-1s" },
  ],
  [
    { tone: "white", face: false, w: "22%", l: "-9%", t: "-6%", d: "-3s" },
    { tone: "pink", face: false, w: "25%", l: "86%", t: "56%", d: "-1s" },
    { tone: "blue", face: false, w: "16%", l: "10%", t: "92%", d: "-2s" },
  ],
];

function Satellites({ index }: { index: number }) {
  const list = SATS[index % SATS.length];
  return (
    <span className="sats" aria-hidden="true">
      {list.map((p, i) => (
        <span
          key={i}
          className={"sat s" + (i + 1)}
          style={{ "--w": p.w, "--sl": p.l, "--st": p.t, "--sd": p.d } as CSSProperties}
        >
          <Puff tone={p.tone} face={p.face} />
        </span>
      ))}
      <span className="sat star a" style={{ "--w": "9%", "--sl": "-4%", "--st": "38%", "--sd": "-1s" } as CSSProperties}>
        <Sparkle />
      </span>
      <span className="sat star b" style={{ "--w": "7%", "--sl": "98%", "--st": "40%", "--sd": "-2s" } as CSSProperties}>
        <Sparkle color="#ffd0d5" />
      </span>
    </span>
  );
}
