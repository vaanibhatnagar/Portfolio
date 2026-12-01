import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ABOUT, CASES, HI, HOME, PROJECTS, SECTIONS, WORK, type Page, type Spread } from './content';
import { PageContent, Sketch, Tape } from './components/Blocks';
import { fmt } from './lib/format';
import { ease, lerp, seg, useReducedMotion, useRoute, useScrollY, useViewport, type Route } from './lib/hooks';

/* The whole site is one 1440×900 scene, scaled to fit the window.
 * A "world" layer (desk, mug, journal) sits under a camera; the name in the corner sits above it. */
const STAGE_W = 1440;
const STAGE_H = 900;
const BOOK = { x: 96, y: 70, w: 1248, h: 792, rot: -2.5 };
const SETTLED = { s: 0.9, fx: 720, fy: 407 };

function cameraFor(s: number, fx: number, fy: number) {
  return `translate(${STAGE_W / 2 - fx * s}px, ${STAGE_H / 2 - fy * s}px) scale(${s})`;
}
/** book-local point → world point (the book is rotated around its top-left corner) */
function bookToWorld(lx: number, ly: number) {
  const a = (-BOOK.rot * Math.PI) / 180;
  return [BOOK.x + lx * Math.cos(a) + ly * Math.sin(a), BOOK.y - lx * Math.sin(a) + ly * Math.cos(a)];
}

/* ------------------------------------------------------------------ pages */

function LeftPage({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={'page left ' + className}>{children}</section>;
}
function RightPage({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={'page right ' + className}>{children}</section>;
}
function SpreadView({ spread }: { spread: Spread }) {
  return (
    <>
      <LeftPage><PageContent page={spread.L} /></LeftPage>
      <RightPage><PageContent page={spread.R} /></RightPage>
    </>
  );
}

/* ------------------------------------------------------------------ home */

function useNameWriting(reduced: boolean) {
  const [w, setW] = useState(reduced ? 1 : 0);
  const [penOut, setPenOut] = useState(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) { setW(1); setPenOut(1); return; }
    let raf = 0;
    const t0 = performance.now() + 500; // a beat before the pen starts
    const tick = (now: number) => {
      const t = (now - t0) / 1700;
      setW(Math.max(0, Math.min(1, t)));
      setPenOut(Math.max(0, Math.min(1, (t - 1) / 0.35)));
      if (t < 1.4) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);
  return { w, penOut };
}

function HomeSpread({ p, w, onNameWidth }: { p: number; w: number; onNameWidth: (n: number) => void }) {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  useLayoutEffect(() => {
    const el = nameRef.current;
    if (!el) return;
    // shrink the name if a font ever renders it wider than the page (508px of writing room)
    const fit = () => {
      el.style.fontSize = '';
      if (el.offsetWidth > 500) el.style.fontSize = `${(74 * 500) / el.offsetWidth}px`;
      onNameWidth(el.offsetWidth);
    };
    fit();
    document.fonts?.ready.then(fit);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!el.closest('.sticky30') && !el.closest('.home-scrap')) setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('click', onClick); };
  }, []);

  const fade = (a: number, b: number) => ({ opacity: seg(p, a, b) });
  const drop = (i: number) => {
    const s = ease(seg(p, 0.42 + i * 0.08, 0.52 + i * 0.08));
    return s;
  };
  const active = HOME.scraps.find((s) => s.id === open);
  return (
    <>
      <LeftPage>
        <div className="pc home">
          <h1 ref={nameRef} className="handname" style={{ clipPath: `inset(-20px ${100 - w * 100}% -30px -10px)` }}>Vaani Bhatnagar</h1>
          <div className="sub" style={fade(0.08, 0.22)}>{HOME.role}</div>
          <div className="rule" style={fade(0.08, 0.22)} />
          <div className="hw blue kicker" style={fade(0.08, 0.22)}>{HOME.kicker}</div>
          <h2 className="big" style={fade(0.14, 0.3)}>{HOME.question}</h2>
          <p className="body lg" style={fade(0.14, 0.3)}>{HOME.intro}</p>
          <p className="note" style={{ ...fade(0.25, 0.38), ['--r' as string]: '-1.5deg' }}>{HOME.arrow}</p>
        </div>
      </LeftPage>
      <RightPage>
        {HOME.scraps.map((s, i) => {
          const d = drop(i);
          const lifted = open === s.id;
          const dim = open && !lifted;
          return (
            <button key={s.id} type="button" className="scrap home-scrap" aria-expanded={lifted} aria-controls={`st-${s.id}`}
              tabIndex={d > 0.5 ? 0 : -1}
              onClick={(e) => { e.stopPropagation(); setOpen(lifted ? null : s.id); }}
              style={{
                left: s.x, top: s.y, width: s.w, background: s.bg,
                opacity: d * (dim ? 0.35 : 1),
                transform: `translateY(${-(1 - d) * 140 - (lifted ? 16 : 0)}px) rotate(${s.rot + (1 - d) * 12}deg) scale(${1 + (1 - d) * 0.12})`,
                boxShadow: `0 ${12 + (1 - d) * 30 + (lifted ? 20 : 0)}px ${18 + (1 - d) * 30 + (lifted ? 20 : 0)}px -10px rgba(40,40,40,.45)`,
                zIndex: lifted ? 6 : 2,
              }}>
              <Sketch name={s.sketch} h={s.h} />
              <span className="cap"><strong className="nm">{s.name}</strong>{s.cap} {s.capNote && <span className="hwb">{s.capNote}</span>}</span>
              <span style={{ opacity: d > 0.95 ? 1 : 0, transition: 'opacity .2s' }}><Tape color={s.tape} left={s.w / 2 - 48} rot={-s.rot * 1.4} /></span>
            </button>
          );
        })}
        <p className="hint hw" style={fade(0.7, 0.8)}>{HOME.hint}</p>
        {active && (
          <div className="sticky30" id={`st-${active.id}`} role="dialog" aria-label={`${active.name}, the 30-second version`}>
            <button className="x" type="button" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <div className="mono">the 30-second version</div>
            {active.thirty.map(([k, v], i) => <div className="row" key={i}><strong>{k}</strong> {fmt(v)}</div>)}
            <a className="more" href={`#/case/${active.id}`}>read the full story →</a>
          </div>
        )}
      </RightPage>
    </>
  );
}

/* ------------------------------------------------------------------ work */

function OneUp({ pid }: { pid: string }) {
  const p = PROJECTS.find((q) => q.id === pid)!;
  const sec = SECTIONS[p.sec];
  const page: Page = {};
  return (
    <>
      <LeftPage>
        <div className="scrap" style={{ left: 28, top: 44, width: 556, background: '#fff', ['--r' as string]: '-1deg' }}>
          <Sketch name={p.sketch} h={440} />
          <Tape color="pink" left={224} w={110} />
        </div>
        <p className="note abs muted" style={{ left: 48, top: 566, width: 500, ['--r' as string]: '-1deg' }}>[the real screens, photos or sketches go here]</p>
      </LeftPage>
      <RightPage>
        <PageContent page={page} />
        <div className="pc oneup">
          <div className="mono">{sec.name}{p.recreated ? ' · recreated with fictional data' : ''}</div>
          <h2 className="oneup-title">{p.name}</h2>
          <div className="mono">What I made</div>
          <p className="body lg">{fmt(p.desc)}</p>
          {p.id === 'dailylens' && <div className="bignum"><span>~$15M</span><small>efficiency savings to date<br /><em>internal figure</em></small></div>}
          {p.caseId && <a className="readlink" href={`#/case/${p.caseId}`}>Read the case study →</a>}
          <a className="backlink hw" href={`#/work/${sec.id}`}>← back to {sec.name}</a>
        </div>
      </RightPage>
    </>
  );
}

function SectionSpread({ i }: { i: number }) {
  const s = SECTIONS[i];
  const spread = WORK[s.id];
  return (
    <>
      <LeftPage>
        <div className="sechead"><div className="mono">Work · section {i + 1} of 4</div><h1 className="hw sectitle">{s.name}</h1></div>
        <PageContent page={spread.L} />
      </LeftPage>
      <RightPage><PageContent page={spread.R} /></RightPage>
    </>
  );
}

/** Section bookmarks on the right edge. Opening one shows its project cards under it;
 *  sections below it step away, sections above it stay, dimmed. */
function SideNav({ secIdx, pid, open, setOpen }: { secIdx: number; pid?: string; open: number | null; setOpen: (n: number | null) => void }) {
  const tabs = SECTIONS.map((s, i) => ({ s, i })).filter(({ i }) => open == null || i <= open);
  return (
    <nav className="sidenav" aria-label="Work sections">
      {tabs.map(({ s, i }) => {
        const active = open === i;
        const dim = open != null && i < open;
        const current = open == null && secIdx === i;
        return (
          <a key={s.id} href={`#/work/${s.id}`} className="tab"
            aria-expanded={active} aria-current={secIdx === i && !pid ? 'page' : undefined}
            onClick={(e) => {
              if (active) { e.preventDefault(); setOpen(null); window.location.hash = `#/work/${s.id}`; }
              else setOpen(i);
            }}
            style={{
              background: dim ? s.colors.dimBg : s.colors.bg, color: dim ? s.colors.dimFg : s.colors.fg,
              transform: `translateX(${active ? 16 : current ? 8 : 0}px)`,
            }}>
            <span>{s.name}</span>
          </a>
        );
      })}
      {open != null && (
        <div className="cards">
          {PROJECTS.filter((p) => p.sec === open).map((p, j) => {
            const cur = pid === p.id;
            const rot = [-3, 2, -1, 3, -2, 1][j % 6];
            return (
              <a key={p.id} href={`#/work/${SECTIONS[open].id}/${p.id}`} className="card" aria-current={cur ? 'page' : undefined}
                style={{ transform: `translateX(${cur ? 14 : 0}px) rotate(${rot}deg)`, animationDelay: `${j * 40}ms` }}>
                <span className="card-img"><Sketch name={p.sketch} h={60} /></span>
                <span className="card-label hw">{p.label}</span>
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}

/* ------------------------------------------------------------------ case study page turns */

function CaseSpreads({ id, scrollY, vh, reduced }: { id: string; scrollY: number; vh: number; reduced: boolean }) {
  const cs = CASES[id];
  const n = cs.spreads.length;
  const u = scrollY / vh;
  const k = Math.min(n - 1, Math.max(0, Math.floor(u)));
  const f = u - k;
  let t = k < n - 1 ? seg(f, 0.45, 0.95) : 0;
  if (reduced) t = t > 0.5 ? 1 : 0;
  const turning = t > 0 && t < 1;
  const kk = t >= 1 ? k + 1 : k; // fully turned
  const cur = cs.spreads[kk];
  const nxt = cs.spreads[Math.min(n - 1, kk + 1)];
  const te = ease(t);
  return (
    <>
      <LeftPage><PageContent page={cur.L} /></LeftPage>
      <RightPage><PageContent page={turning ? nxt.R : cur.R} /></RightPage>
      {turning && (
        <div className="leaf" style={{ transform: `rotateY(${-180 * te}deg)` }} aria-hidden="true">
          <div className="face front page right" style={{ boxShadow: `inset ${-70 * Math.sin(te * Math.PI)}px 0 60px -20px rgba(60,40,20,.35)` }}>
            <PageContent page={cur.R} />
          </div>
          <div className="face back page left"><PageContent page={nxt.L} /></div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ app */

export default function App() {
  const route = useRoute();
  const scrollY = useScrollY();
  const { w: vw, h: vh } = useViewport();
  const reduced = useReducedMotion();
  const { w: write, penOut } = useNameWriting(reduced);
  const [nameW, setNameW] = useState(480);
  const [open, setOpen] = useState<number | null>(null);

  // scroll back to the top and reset the side nav when the route changes
  const key = JSON.stringify(route);
  useEffect(() => { window.scrollTo(0, 0); }, [route.view, route.view === 'case' ? route.id : '']);
  useEffect(() => {
    if (route.view === 'work' && route.pid) setOpen(SECTIONS.findIndex((s) => s.id === route.sec));
    if (route.view !== 'work') setOpen(null);
  }, [key]);
  useEffect(() => {
    const titles: Record<string, string> = { home: '', work: 'Work · ', about: 'About · ', hi: 'Say hi · ' };
    const t = route.view === 'case' ? `${CASES[route.id]?.title ?? 'Work'} · ` : titles[route.view];
    document.title = `${t}Vaani Bhatnagar, product designer`;
  }, [key]);

  // how tall the page is decides how much there is to scroll through
  const trackVh = route.view === 'home' ? (reduced ? 100 : 340)
    : route.view === 'case' ? (CASES[route.id] ? CASES[route.id].spreads.length * 100 : 100) : 100;
  const p = route.view === 'home' ? (reduced ? 1 : Math.min(1, scrollY / (vh * (trackVh / 100 - 1)))) : 1;

  // camera
  let camera = cameraFor(SETTLED.s, SETTLED.fx, SETTLED.fy);
  let penStyle: React.CSSProperties | null = null;
  if (route.view === 'home') {
    const tipL = [66 + write * nameW, 56 + 58];
    const tip = bookToWorld(tipL[0], tipL[1]);
    const pull = ease(seg(p, 0, 0.35));
    const settle = ease(seg(p, 0.35, 0.42));
    const s = lerp(lerp(2.4, 0.86, pull), SETTLED.s, settle);
    const fx = lerp(tip[0] + 40, SETTLED.fx, pull);
    const fy = lerp(tip[1] - 20, SETTLED.fy, pull);
    camera = cameraFor(s, fx, fy);
    penStyle = { left: tipL[0] + penOut * 320, top: tipL[1] - 8 + penOut * 220, opacity: 1 - penOut };
  }

  const scale = Math.min(vw / STAGE_W, vh / STAGE_H);
  const secIdx = route.view === 'work' ? Math.max(0, SECTIONS.findIndex((s) => s.id === route.sec)) : 0;
  const inWork = route.view === 'work' || route.view === 'case';
  const closeUp = route.view === 'home' && p < 0.3;

  let content: React.ReactNode = null;
  if (route.view === 'home') content = <HomeSpread p={p} w={write} onNameWidth={setNameW} />;
  else if (route.view === 'work') content = route.pid ? <OneUp pid={route.pid} /> : <SectionSpread i={secIdx} />;
  else if (route.view === 'case') content = CASES[route.id] ? <CaseSpreads id={route.id} scrollY={scrollY} vh={vh} reduced={reduced} /> : <SectionSpread i={0} />;
  else if (route.view === 'about') content = <SpreadView spread={ABOUT} />;
  else if (route.view === 'hi') content = <SpreadView spread={HI} />;

  const cs = route.view === 'case' ? CASES[route.id] : null;
  const spreadNo = cs ? Math.min(cs.spreads.length, Math.floor(scrollY / vh + 0.55) + 1) : 0;

  return (
    <>
      <div className="track" style={{ height: `${trackVh}vh` }} />
      <div className="viewport">
        <div className="stage" style={{ transform: `scale(${scale})` }}>
          <div className={'world' + (route.view === 'home' ? '' : ' eased')} style={{ transform: camera }}>
            <img className="desk" src="desk-bg.jpg" alt="" aria-hidden="true" />
            <div className="mug" aria-hidden="true"><div className="coffee" /><div className="handle" /><div className="shine" /></div>
            <div className="book" style={{ left: BOOK.x, top: BOOK.y, width: BOOK.w, height: BOOK.h, transform: `rotate(${BOOK.rot}deg)` }}>
              <nav className="topmarks" aria-label="Main" style={{ opacity: route.view === 'home' ? seg(p, 0.22, 0.34) : 1 }}>
                <a href="#/work" className={'bm bm-work' + (inWork ? ' on' : '')} aria-current={inWork ? 'page' : undefined}>work</a>
                <a href="#/about" className={'bm bm-about' + (route.view === 'about' ? ' on' : '')} aria-current={route.view === 'about' ? 'page' : undefined}>about</a>
                <a href="#/hi" className={'bm bm-hi' + (route.view === 'hi' ? ' on' : '')} aria-current={route.view === 'hi' ? 'page' : undefined}>say hi</a>
              </nav>
              {route.view === 'work' && <SideNav secIdx={secIdx} pid={route.pid} open={open} setOpen={setOpen} />}
              <div className="spread">{content}</div>
              {penStyle && <div className="pen" aria-hidden="true" style={penStyle} />}
            </div>
          </div>

          <a href="#/" className="namehead" style={{ opacity: route.view === 'home' ? seg(p, 0.05, 0.2) : 1 }}>
            <span className="n1">Vaani Bhatnagar</span>
            <span className="n2 mono">Product designer / Field notes</span>
          </a>

          {route.view === 'home' && (
            <>
              <nav className="earlynav hw" aria-label="Main (shortcut)" style={{ opacity: closeUp ? 1 - seg(p, 0.18, 0.3) : 0, pointerEvents: closeUp ? 'auto' : 'none' }}>
                <a href="#/work">work</a><a href="#/about">about</a><a href="#/hi">say hi</a>
              </nav>
              <div className="scrollhint hw" aria-hidden="true" style={{ opacity: write >= 1 ? 1 - seg(p, 0.02, 0.08) : 0 }}>scroll ↓</div>
            </>
          )}

          {cs && (
            <div className="casefoot">
              <a className="hw" href="#/work/featured">← all work</a>
              <span className="mono">spread {spreadNo} of {cs.spreads.length}{spreadNo < cs.spreads.length ? ' · scroll to turn the page' : ''}</span>
              {spreadNo === cs.spreads.length && <a className="hw nextentry" href={`#/case/${cs.next[0]}`}>next entry: {cs.next[1]} →</a>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
