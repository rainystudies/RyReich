import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useRouter } from "@tanstack/react-router";

type Ctx = { go: (to: string, label: string) => void };
const SceneCtx = createContext<Ctx>({ go: () => {} });

export function SceneProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const [label, setLabel] = useState("");
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const go = useCallback(
    (to: string, lbl: string) => {
      if (busy.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nav = () =>
        Promise.resolve(router.navigate({ to } as never))
          .catch(() => undefined)
          .then(() => window.scrollTo(0, 0));
      if (reduce) {
        void nav();
        return;
      }
      busy.current = true;
      setLabel(lbl);
      setPhase("in");
      timers.current.push(
        window.setTimeout(() => {
          void nav().then(() => {
            setPhase("out");
            timers.current.push(
              window.setTimeout(() => {
                setPhase("idle");
                busy.current = false;
              }, 600),
            );
          });
        }, 520),
      );
    },
    [router],
  );

  return (
    <SceneCtx.Provider value={{ go }}>
      {children}
      <div className={"cut cut-" + phase} aria-hidden="true">
        <div className="cut-bar cut-top" />
        <div className="cut-bar cut-bot" />
        <div className="cut-slate">
          <span>{label}</span>
        </div>
      </div>
    </SceneCtx.Provider>
  );
}

type LinkProps = { to: string; label: string; children: ReactNode } & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>;

export function SceneLink({ to, label, children, onClick, ...rest }: LinkProps) {
  const { go } = useContext(SceneCtx);
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to, label);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
