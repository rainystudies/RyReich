import { useRef, useState, type CSSProperties } from "react";
import { PH, type PhotoKey } from "../../lib/photos";

export type GItem = { k: PhotoKey; alt: string; pos?: string; cap?: string };

/** A tidy grid of cropped photo frames. Click or tap one to see it full size. */
export function Gallery({
  items,
  cols = 4,
  ratio = "16 / 10",
  className = "",
}: {
  items: GItem[];
  cols?: number;
  ratio?: string;
  className?: string;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState<GItem | null>(null);
  const open = (it: GItem) => {
    setCur(it);
    dlg.current?.showModal();
  };
  return (
    <>
      <div className={"gal " + className} style={{ "--cols": cols, "--ratio": ratio } as CSSProperties}>
        {items.map((it) => (
          <button type="button" className="tile" key={it.k} onClick={() => open(it)} aria-label={"Enlarge photo: " + it.alt}>
            <img
              src={PH[it.k].src}
              alt={it.alt}
              width={PH[it.k].w}
              height={PH[it.k].h}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: it.pos ?? "50% 40%" }}
            />
            {it.cap ? <span className="tcap">{it.cap}</span> : null}
          </button>
        ))}
      </div>
      <dialog
        ref={dlg}
        className="lightbox"
        onClose={() => setCur(null)}
        onClick={(e) => {
          if (e.target === dlg.current) dlg.current?.close();
        }}
      >
        {cur ? <img src={PH[cur.k].src} alt={cur.alt} /> : null}
        <button type="button" className="lb-x" onClick={() => dlg.current?.close()} aria-label="Close photo">
          Close
        </button>
      </dialog>
    </>
  );
}
