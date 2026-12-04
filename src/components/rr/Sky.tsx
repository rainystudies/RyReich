import { useEffect, useRef } from "react";

const VERT = "attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }";

const FRAG = `
precision mediump float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uFlash; uniform float uOct; uniform float uDay;
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
  vec2 u=f*f*(3.-2.*f);
  return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
}
float fbm(vec2 p){
  float v=0.; float a=.5; mat2 r=mat2(.8,-.6,.6,.8);
  for(int i=0;i<6;i++){ if(float(i)>=uOct) break; v+=a*noise(p); p=r*p*2.02+vec2(1.7,9.2); a*=.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x/uRes.y;
  vec2 q = vec2(uv.x*asp, uv.y);
  float t = uTime*.012;
  vec2 m = (uMouse-.5)*vec2(.10,.06);
  vec2 p1 = q*1.5 + vec2(t,0.) + m;
  vec2 p2 = q*2.6 + vec2(t*1.8,t*.2) + m*2.2 + 7.;
  float d1 = fbm(p1 + fbm(p1*1.3 + t));
  float d2 = fbm(p2);
  float dens = smoothstep(.42,.86,d1*.75 + d2*.35);
  vec2 L = vec2(-.06,.09);
  float d1l = fbm((p1+L) + fbm((p1+L)*1.3 + t));
  float lit = clamp((d1 - d1l)*5. + .5, 0., 1.);
  vec3 skyTop = mix(vec3(.008,.02,.075), vec3(.72,.84,.96), uDay);
  vec3 skyMid = mix(vec3(.05,.13,.36), vec3(.86,.91,.96), uDay);
  vec3 skyLow = mix(vec3(.17,.36,.70), vec3(.98,.94,.85), uDay);
  vec3 sky = mix(skyLow, skyMid, smoothstep(.1,.65,uv.y));
  sky = mix(sky, skyTop, smoothstep(.55,1.,uv.y));
  sky += vec3(.06,.12,.26)*smoothstep(.5,0.,uv.y)*.5*(1.-uDay);
  vec3 cDark = mix(vec3(.02,.04,.13), vec3(.52,.54,.63), uDay);
  vec3 cLight = mix(vec3(.62,.76,.98), vec3(.99,.87,.90), uDay);
  vec3 cloud = mix(cDark, cLight, lit*lit);
  cloud *= mix(1.0, mix(.55,.85,uDay), smoothstep(.3,1.,uv.y));
  vec3 col = mix(sky, cloud, dens*.82);
  float flashMask = smoothstep(.2,.9,d1)*.6+.4;
  col += vec3(.8,.9,1.)*uFlash*flashMask*.5;
  float v = smoothstep(1.15,.35,length((uv-.5)*vec2(1.0,1.1)));
  col *= mix(mix(.6,.94,uDay),1.,v);
  gl_FragColor = vec4(col,1.);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

type Drop = { x: number; y: number; z: number };
type Ripple = { x: number; y: number; t: number; s: number };
type Spark = { x: number; y: number; vx: number; vy: number; t: number };

export function Sky() {
  const glRef = useRef<HTMLCanvasElement>(null);
  const rainRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const glCanvas = glRef.current;
    const rain = rainRef.current;
    if (!glCanvas || !rain) return;
    const ctx = rain.getContext("2d");
    if (!ctx) return;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const gl = glCanvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    let prog: WebGLProgram | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uFlash: WebGLUniformLocation | null = null;
    let uOct: WebGLUniformLocation | null = null;
    let uDay: WebGLUniformLocation | null = null;
    let dayT = root.dataset.rrTheme === "day" ? 1 : 0;
    if (gl) {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (vs && fs) {
        const pr = gl.createProgram();
        if (pr) {
          gl.attachShader(pr, vs);
          gl.attachShader(pr, fs);
          gl.linkProgram(pr);
          if (gl.getProgramParameter(pr, gl.LINK_STATUS)) prog = pr;
        }
      }
      if (prog) {
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        uRes = gl.getUniformLocation(prog, "uRes");
        uTime = gl.getUniformLocation(prog, "uTime");
        uMouse = gl.getUniformLocation(prog, "uMouse");
        uFlash = gl.getUniformLocation(prog, "uFlash");
        uOct = gl.getUniformLocation(prog, "uOct");
        uDay = gl.getUniformLocation(prog, "uDay");
      }
    }

    let W = 0;
    let H = 0;
    let dpr = 1;
    let drops: Drop[] = [];
    const ripples: Ripple[] = [];
    const sparks: Spark[] = [];
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let px = -999;
    let py = -999;
    let last = 0;
    let simT = 0;
    let raf = 0;
    let puddleAt = 0;
    let flashAt = -1e9;
    let nextFlash = performance.now() + 7000 + Math.random() * 6000;

    const initDrops = () => {
      const n = Math.round(Math.min(220, Math.max(60, (W * H) / 9500)));
      drops = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.25 + Math.random() * 0.75 }));
    };

    const flashValue = (now: number) => {
      const ft = now - flashAt;
      if (ft < 0) return 0;
      if (ft < 70) return 1;
      if (ft < 130) return 0.12;
      if (ft < 220) return 0.8;
      return ft < 1800 ? 0.8 * Math.exp(-(ft - 220) / 260) : 0;
    };

    const draw = (now: number, still: boolean) => {
      const dt = still ? 0 : Math.min(0.1, (now - last) / 1000);
      last = now;
      simT += dt;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (!still) {
        root.style.setProperty("--mx", ((mouse.x - 0.5) * 2).toFixed(3));
        root.style.setProperty("--my", ((0.5 - mouse.y) * 2).toFixed(3));
      }
      const dayTarget = root.dataset.rrTheme === "day" ? 1 : 0;
      dayT = still ? dayTarget : dayT + (dayTarget - dayT) * 0.07;
      if (Math.abs(dayTarget - dayT) < 0.004) dayT = dayTarget;
      if (!reduce && dayT < 0.5 && now > nextFlash) {
        flashAt = now;
        nextFlash = now + 9000 + Math.random() * 14000;
      }
      if (gl && prog) {
        gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
        gl.uniform1f(uTime, still ? 40 : simT);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform1f(uFlash, reduce ? 0 : flashValue(now) * (1 - dayT));
        gl.uniform1f(uDay, dayT);
        gl.uniform1f(uOct, W < 800 ? 4 : 5);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (still) return;

      const wind = (mouse.x - 0.5) * 160 + 70;
      ctx.lineCap = "round";
      const nDrops = Math.round(drops.length * (1 - 0.62 * dayT));
      for (let di = 0; di < nDrops; di++) {
        const d = drops[di];
        const sp = (520 + d.z * 880) * (1 - 0.25 * dayT);
        d.y += sp * dt;
        d.x += wind * d.z * dt;
        if (d.y > H + 30) {
          d.y = -30 - Math.random() * 60;
          d.x = Math.random() * W;
        }
        if (d.x > W + 40) d.x = -40;
        if (d.x < -40) d.x = W + 40;
        const dx = d.x - px;
        const dy = d.y - py;
        const d2 = dx * dx + dy * dy;
        let ox = 0;
        if (d2 < 14400) ox = (dx > 0 ? 1 : -1) * (1 - Math.sqrt(d2) / 120) * 26 * d.z;
        const len = 10 + d.z * 26;
        const sx = ((wind * d.z) / sp) * len;
        ctx.strokeStyle = (dayT > 0.5 ? "rgba(88,106,150," : "rgba(205,225,255,") + (0.07 + d.z * 0.26).toFixed(3) + ")";
        ctx.lineWidth = (0.5 + d.z * 1.1) * (1 - 0.35 * dayT);
        ctx.beginPath();
        ctx.moveTo(d.x + ox, d.y);
        ctx.lineTo(d.x + ox - sx, d.y - len);
        ctx.stroke();
      }

      if (now > puddleAt) {
        puddleAt = now + 140 + dayT * 260;
        ripples.push({ x: Math.random() * W, y: H - 6 - Math.random() * H * 0.08, t: now, s: 0.4 });
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const k = (now - r.t) / 1100;
        if (k > 1) {
          ripples.splice(i, 1);
          continue;
        }
        for (let j = 0; j < 2; j++) {
          const kk = k - j * 0.18;
          if (kk <= 0) continue;
          const rad = (8 + kk * 70) * r.s;
          ctx.strokeStyle = (dayT > 0.5 ? "rgba(88,106,150," : "rgba(220,236,255,") + ((1 - kk) * 0.5 * (r.s < 1 ? 0.7 : 1)).toFixed(3) + ")";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, rad, rad * 0.38, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const age = (now - s.t) / 1000;
        if (age > 0.7) {
          sparks.splice(i, 1);
          continue;
        }
        s.vy += 900 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.fillStyle = (dayT > 0.5 ? "rgba(88,106,150," : "rgba(220,236,255,") + (1 - age / 0.7).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 32) return;
      draw(now, false);
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const scale = W < 800 ? 0.4 : 0.55;
      glCanvas.width = Math.max(2, Math.round(W * scale));
      glCanvas.height = Math.max(2, Math.round(H * scale));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      rain.width = Math.round(W * dpr);
      rain.height = Math.round(H * dpr);
      if (gl && prog) gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      initDrops();
      if (reduce) draw(performance.now(), true);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / W;
      mouse.ty = 1 - e.clientY / H;
      px = e.clientX;
      py = e.clientY;
    };
    const onLeave = () => {
      px = -999;
      py = -999;
    };
    const onDown = (e: PointerEvent) => {
      const now = performance.now();
      ripples.push({ x: e.clientX, y: e.clientY, t: now, s: 1 });
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const v = 120 + Math.random() * 220;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: now });
      }
    };

    const onTheme = () => {
      if (reduce) draw(performance.now(), true);
    };
    window.addEventListener("rr-theme-change", onTheme);
    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("rr-theme-change", onTheme);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="rr-sky" aria-hidden="true">
      <canvas ref={glRef} />
      <canvas ref={rainRef} />
      <div className="rr-vignette" />
    </div>
  );
}
