import { useState, type CSSProperties, type ReactNode } from "react";
import { PH, type PhotoKey } from "../../lib/photos";
import { SceneLink } from "./Scene";
import { MiniCloud } from "./Cloud";
import { NAV, toEmbed } from "../../lib/content";

export const rise = (i: number) => ({ "--i": i }) as CSSProperties;

export function CloudDock({ current }: { current: number }) {
  return (
    <nav className="dock" aria-label="Pages">
      <ul>
        {NAV.map((item, i) => (
          <li key={item.to}>
            <MiniCloud item={item} index={i} current={i === current} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Page({
  n,
  kicker,
  title,
  lede,
  hero,
  keepAnton,
  pageClass,
  children,
}: {
  n: number;
  kicker: string;
  title: ReactNode;
  lede?: string;
  hero?: ReactNode;
  keepAnton?: boolean;
  pageClass?: string;
  children: ReactNode;
}) {
  return (
    <div className={"page" + (keepAnton ? " keep-anton" : "") + (pageClass ? " " + pageClass : "")}>
      <header className="page-top">
        <SceneLink to="/" label={"SCENE 00 · OPENING CREDITS"} className="brand">
          Ryann Reich
        </SceneLink>
        <span className="mono">
          Scene {String(n).padStart(2, "0")} {"·"} {kicker}
        </span>
      </header>
      <main id="main" className="page-main">
        {hero ? (
          hero
        ) : (
          <h1 className="page-title rise">{title}</h1>
        )}
        {!hero && lede ? (
          <p className="lede rise" style={rise(1)}>
            {lede}
          </p>
        ) : null}
        {children}
      </main>
      <CloudDock current={n - 1} />
      <footer className="foot">{"©"} 2026 Ryann Reich {"·"} Baltimore, Maryland</footer>
    </div>
  );
}

export function Bulbs() {
  const bulbs = Array.from({ length: 22 }, (_, k) => k);
  return (
    <div className="bulbs" aria-hidden="true">
      {bulbs.map((k) => (
        <i key={k} style={{ "--k": k } as CSSProperties} />
      ))}
    </div>
  );
}

export function Marquee({ lines, big, headingFirst }: { lines: string[]; big?: boolean; headingFirst?: boolean }) {
  return (
    <div className={"marquee rise" + (big ? " big" : "")} style={rise(big ? 0 : 2)}>
      <Bulbs />
      <div className="marquee-board">
        {lines.map((l, i) => (headingFirst && i === 0 ? <h1 key={l}>{l}</h1> : <p key={l}>{l}</p>))}
      </div>
      <Bulbs />
    </div>
  );
}

export function VideoSlot({ url, label }: { url: string; label: string }) {
  const [on, setOn] = useState(false);
  const src = url ? toEmbed(url) : null;
  if (!src) {
    return (
      <div className="vslot">
        <div>
          <span className="play" aria-hidden="true" />
          <p className="mono">{label}</p>
          <p className="vsoon">Coming soon</p>
        </div>
      </div>
    );
  }
  return (
    <div className="vslot">
      {on ? (
        <iframe
          src={src + (src.includes("?") ? "&" : "?") + "autoplay=1"}
          title={label}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={"Play " + label}>
          <span className="play" aria-hidden="true" />
          <span className="mono">{label}</span>
        </button>
      )}
    </div>
  );
}

export function Figure({
  src,
  alt,
  w,
  h,
  caption,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  caption?: string;
}) {
  return (
    <figure style={{ "--ar": (w / h).toFixed(3) } as CSSProperties}>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function PFig({ k, alt, caption }: { k: PhotoKey; alt: string; caption?: string }) {
  const p = PH[k];
  return <Figure src={p.src} alt={alt} w={p.w} h={p.h} caption={caption} />;
}

export function Photo({ k, alt, caption, className }: { k: PhotoKey; alt: string; caption?: string; className?: string }) {
  const p = PH[k];
  return (
    <figure className={"photo" + (className ? " " + className : "")} style={{ margin: 0 }}>
      <img src={p.src} alt={alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
