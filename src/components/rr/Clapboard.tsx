import { Bulbs } from "./Page";

const STICK = ["#2f9e4f", "#f1cf3a", "#2f84e8", "#e5483b", "#e9edf6", "#a8adba", "#6c707c", "#42454f"];

function Stick({ top }: { top?: boolean }) {
  return (
    <svg className={"stick" + (top ? " stick-top" : "")} viewBox="0 0 1000 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <rect width="1000" height="56" rx="8" fill="#0b0d14" />
      {STICK.map((c, i) => (
        <polygon key={i} points={`${70 + i * 118},56 ${106 + i * 118},0 ${160 + i * 118},0 ${124 + i * 118},56`} fill={c} />
      ))}
      <circle cx="30" cy="16" r="7" fill="#8d93a3" />
      <circle cx="30" cy="42" r="7" fill="#8d93a3" />
    </svg>
  );
}

/** Marquee-lit film clapboard. The top clapper swings open and claps shut. */
export function ClapHero() {
  return (
    <div className="clap-hero rise">
      <div className="marquee big clapm">
        <Bulbs />
        <div className="clap">
          <div className="sticks">
            <Stick top />
            <Stick />
          </div>
          <div className="clap-body">
            <h1 className="clap-title">Filmmaking</h1>
            <div className="clap-dir">
              <b>Director:</b>
              <span>Ryann Reich</span>
            </div>
            <p className="clap-tag">Loving the art behind the camera: Pre, Production, and Post</p>
            <div className="clap-cells">
              <div>
                <b>Scene</b>
                <span>14</span>
              </div>
              <div>
                <b>Take</b>
                <span>7</span>
              </div>
            </div>
          </div>
        </div>
        <Bulbs />
      </div>
    </div>
  );
}

const RIB = "M -60 96 C 200 20, 420 190, 640 100 S 1000 10, 1260 104";

function Ribbon({ layer }: { layer: "back" | "front" }) {
  const id = "rib-clip-" + layer;
  return (
    <svg className={"ribbon " + layer} viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}>{layer === "front" ? <rect x="700" y="0" width="500" height="300" /> : <rect x="0" y="0" width="700" height="300" />}</clipPath>
      </defs>
      <g clipPath={`url(#${id})`} fill="none">
        <path className="rib-edge" d={RIB} vectorEffect="non-scaling-stroke" />
        <path className="rib-hole" d={RIB} vectorEffect="non-scaling-stroke" />
        <path className="rib-frame" d={RIB} vectorEffect="non-scaling-stroke" />
        <path className="rib-div" d={RIB} vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

/** A film roll that weaves behind the heading and in front of the photo frames. */
export function FilmRoll() {
  return (
    <>
      <Ribbon layer="back" />
      <Ribbon layer="front" />
    </>
  );
}
