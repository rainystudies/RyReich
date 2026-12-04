import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { AmbientCloud, NavCloud, Puff, Sparkle, type CloudPos } from "../components/rr/Cloud";
import { rise } from "../components/rr/Page";
import { NAV } from "../lib/content";
import { PH } from "../lib/photos";

export const Route = createFileRoute("/")({
  component: Home,
});

const POS: CloudPos[] = [
  { l: "3%", t: "13%", z: 26, dur: 24, del: -4 },
  { l: "69%", t: "6%", z: 34, dur: 30, del: -12 },
  { l: "0%", t: "57%", z: 40, dur: 27, del: -8 },
  { l: "71%", t: "54%", z: 30, dur: 22, del: -16 },
  { l: "12%", t: "80%", z: 22, dur: 29, del: -2 },
  { l: "69%", t: "81%", z: 36, dur: 25, del: -10 },
];

type Friend = { tone: "white" | "pink" | "blue"; w: string; t: string; dur: string; d: string; dy: string };
const FRIENDS: Friend[] = [
  { tone: "white", w: "14vw", t: "6%", dur: "95s", d: "-10s", dy: "6vh" },
  { tone: "blue", w: "10vw", t: "20%", dur: "70s", d: "-45s", dy: "-5vh" },
  { tone: "pink", w: "11vw", t: "34%", dur: "120s", d: "-80s", dy: "7vh" },
  { tone: "white", w: "8vw", t: "50%", dur: "80s", d: "-20s", dy: "-6vh" },
  { tone: "blue", w: "13vw", t: "64%", dur: "110s", d: "-60s", dy: "5vh" },
  { tone: "pink", w: "9vw", t: "78%", dur: "75s", d: "-35s", dy: "-7vh" },
  { tone: "white", w: "11vw", t: "88%", dur: "130s", d: "-100s", dy: "-4vh" },
  { tone: "blue", w: "9vw", t: "12%", dur: "140s", d: "-120s", dy: "6vh" },
];
const FRONT: Friend[] = [
  { tone: "white", w: "12vw", t: "30%", dur: "85s", d: "-30s", dy: "5vh" },
  { tone: "pink", w: "9vw", t: "62%", dur: "105s", d: "-70s", dy: "-6vh" },
  { tone: "blue", w: "11vw", t: "46%", dur: "125s", d: "-15s", dy: "4vh" },
];
const TWINKLES: [string, string, string][] = [
  ["20%", "30%", "2vw"], ["34%", "52%", "1.4vw"], ["64%", "16%", "1.8vw"], ["80%", "46%", "1.4vw"],
  ["48%", "6%", "1.5vw"], ["8%", "52%", "1.7vw"], ["92%", "20%", "1.3vw"], ["60%", "62%", "1.6vw"], ["28%", "84%", "1.4vw"], ["74%", "88%", "1.8vw"],
];

function Home() {
  return (
    <main id="main" className="home">
      <div className="ambient" aria-hidden="true">
        <AmbientCloud variant={0} x="10%" y="18%" dur={110} del={-30} />
        <AmbientCloud variant={1} x="30%" y="46%" dur={140} del={-90} />
        <AmbientCloud variant={2} x="0%" y="4%" dur={125} del={-60} />
        {FRIENDS.map((f, i) => (
          <span
            key={"f" + i}
            className="friend flow"
            style={{ "--w": f.w, "--st": f.t, "--fd": f.dur, "--sd": f.d, "--dy": f.dy } as CSSProperties}
          >
            <Puff tone={f.tone} />
          </span>
        ))}
        {TWINKLES.map(([l, t, w], i) => (
          <span
            key={"t" + i}
            className="friend twink"
            style={{ "--w": w, "--sl": l, "--st": t, "--sd": -(i * 0.7) + "s" } as CSSProperties}
          >
            <Sparkle color={i % 3 === 0 ? "#ffd6e4" : "#fff6c9"} />
          </span>
        ))}
      </div>
      <div className="ambient front" aria-hidden="true">
        {FRONT.map((f, i) => (
          <span
            key={"fr" + i}
            className="friend flow"
            style={{ "--w": f.w, "--st": f.t, "--fd": f.dur, "--sd": f.d, "--dy": f.dy } as CSSProperties}
          >
            <Puff tone={f.tone} />
          </span>
        ))}
      </div>
      <div className="home-title">
        <p className="mono kicker rise">The portfolio of</p>
        <div className="me-frame rise" style={rise(1)}>
          <img
            className="me"
            src={PH.homePortrait.src}
            width={PH.homePortrait.w}
            height={PH.homePortrait.h}
            alt="Ryann Reich in a black turtleneck against a dark gray wall"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <h1 className="rise" style={rise(2)}>
          Ryann <span>Reich</span>
        </h1>
        <p className="roles mono rise" style={rise(2)}>
          Actor {"·"} Filmmaker {"·"} Editor
        </p>
        <p className="intro rise" style={rise(3)}>
          I work across performance and filmmaking, in front of the camera and behind it. Devised and original
          stories drawn from politics, horror and the weird corners of the internet, built to leave you with
          questions instead of answers.
        </p>
      </div>
      <ul className="home-clouds" aria-label="Site navigation">
        {NAV.map((item, i) => (
          <NavCloud key={item.to} item={item} index={i} pos={POS[i]} />
        ))}
      </ul>
      <p className="mono home-hint">Click a cloud to enter</p>
    </main>
  );
}
