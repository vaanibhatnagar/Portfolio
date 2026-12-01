import React from 'react';
import type { Abs, Block, Page, Tape as TapeColor } from '../content';
import { SKETCHES } from '../sketches';
import { fmt } from '../lib/format';

const TAPES: Record<TapeColor, string> = {
  pink: 'rgba(240,122,174,.55) 0 8px, rgba(255,210,226,.55) 8px 16px',
  green: 'rgba(120,180,140,.55) 0 8px, rgba(210,235,219,.55) 8px 16px',
  blue: 'rgba(157,191,230,.6) 0 8px, rgba(222,234,248,.6) 8px 16px',
  yellow: 'rgba(233,195,90,.5) 0 8px, rgba(255,236,170,.6) 8px 16px',
};

export function Tape({ color, left, rot = 0, w = 96 }: { color: TapeColor; left: number; rot?: number; w?: number }) {
  return <span className="tape" aria-hidden="true" style={{ left, width: w, background: `repeating-linear-gradient(45deg, ${TAPES[color]})`, transform: `rotate(${rot}deg)` }} />;
}

/** A stand-in visual. Swap the sketch for an <img> when the real screen or photo is ready. */
export function Sketch({ name, h, pins }: { name: string; h: number; pins?: boolean }) {
  const pinPos = [[18, 12], [52, 12], [84, 12], [8, 52], [44, 52], [80, 80]];
  return (
    <div className="vis" style={{ height: h }}>
      <div className="vis-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SKETCHES[name] ?? '' }} />
      {pins && pinPos.map(([x, y], i) => <span key={i} className="pin" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%` }}>{i + 1}</span>)}
    </div>
  );
}

function FlowBlock({ b }: { b: Block }) {
  switch (b.t) {
    case 'mono': return <div className="mono">{fmt(b.text)}</div>;
    case 'title': return <h1 className="cs-title">{fmt(b.text)}</h1>;
    case 'hook': return <p className="hook">{fmt(b.text)}</p>;
    case 'body': return <p className={'body' + (b.lg ? ' lg' : '')}>{fmt(b.text)}</p>;
    case 'note': return <p className="note" style={{ ['--r' as string]: `${b.rot ?? -1}deg` }}>{fmt(b.text)}</p>;
    case 'q': return <h2 className="q">{fmt(b.text)}</h2>;
    case 'small': return <p className="small">{fmt(b.text)}</p>;
    case 'todo': return <p className="todo block">[{b.text}]</p>;
    case 'bignum': return <div className="bignum"><span>{b.value}</span><small>{b.label}<br /><em>{b.sub}</em></small></div>;
    case 'card': return (
      <div className="indexcard flowcard">
        <div className="mono">{b.title}</div>
        {b.rows.map(([k, v], i) => <p key={i}><strong>{k}</strong> {fmt(v)}</p>)}
      </div>
    );
    case 'list': {
      const items = b.items.map(([k, v], i) => (
        <li key={i}>{b.kind === 'pins' && <span className="pinno" aria-hidden="true">{(b.start ?? 1) + i}</span>}<strong>{fmt(k)}</strong> {fmt(v)}</li>
      ));
      return b.kind === 'beyond' ? <ul className="beyond">{items}</ul> : <ol className={b.kind} start={b.start}>{items}</ol>;
    }
    case 'nums': return <div className="nums">{b.items.map(([v, t], i) => <div key={i}><span>{v}</span>{fmt(t)}</div>)}</div>;
    case 'link': return <a className="readlink" href={b.to}>{b.text}</a>;
    case 'sketch': return b.note
      ? <div className="rowflex"><div style={{ width: b.w ?? 200, flex: 'none' }}><Sketch name={b.sketch} h={b.h} /></div><p className="note" style={{ ['--r' as string]: '1deg' }}>{fmt(b.note)}</p></div>
      : <Sketch name={b.sketch} h={b.h} />;
    case 'contact': return <ul className="contact">{b.items.map(([k, v], i) => <li key={i}><span className="mono">{k}</span> {fmt(v)}</li>)}</ul>;
  }
}

function AbsBlock({ a }: { a: Abs }) {
  const pos = (extra: React.CSSProperties = {}): React.CSSProperties => ({ left: a.x, top: a.y, width: a.w, ...extra });
  switch (a.t) {
    case 'scrap': {
      const inner = (
        <>
          <Sketch name={a.sketch} h={a.h} pins={a.pins} />
          {a.cap && <span className="cap">{fmt(a.cap)}</span>}
          <Tape color={a.tape} left={Math.max(10, a.w / 2 - 50)} rot={-a.rot * 1.4} w={a.w > 400 ? 110 : 96} />
        </>
      );
      const style = pos({ background: a.bg ?? '#fff', ['--r' as string]: `${a.rot}deg` });
      return a.to ? <a className="scrap" href={a.to} style={style}>{inner}</a> : <div className="scrap" style={style}>{inner}</div>;
    }
    case 'postit': return (
      <div className="postit" style={pos({ background: a.bg ?? '#FFE98A', ['--r' as string]: `${a.rot}deg` })}>
        <div className="pt-h">{a.title}</div><div className="pt-b">{fmt(a.text)}</div>{a.sub && <div className="pt-s">{a.sub}</div>}
      </div>
    );
    case 'note': return a.to
      ? <a className="note abs" href={a.to} style={pos({ ['--r' as string]: `${a.rot}deg` })}>{fmt(a.text)}</a>
      : <p className={'note abs' + (a.muted ? ' muted' : '')} style={pos({ ['--r' as string]: `${a.rot}deg` })}>{fmt(a.text)}</p>;
    case 'card': return (
      <div className="indexcard" style={pos({ ['--r' as string]: `${a.rot}deg` })}>
        <div className="mono">{a.title}</div>
        {a.rows?.map(([k, v], i) => <p key={i}><strong>{k}</strong> {fmt(v)}</p>)}
        {a.ordered && <ol className="small">{a.ordered.map((o, i) => <li key={i}>{fmt(o)}</li>)}</ol>}
      </div>
    );
    case 'log': return (
      <div className="logcard" style={pos({ background: a.bg ?? '#fff', ['--r' as string]: `${a.rot}deg` })}>
        <div className="mono">sprint log · {a.title}</div>
        <p><strong>We tried:</strong> {fmt(a.tried)}</p>
        <p><strong>{a.who}</strong> {fmt(a.said)}</p>
        <p><strong>So we:</strong> {fmt(a.so)}</p>
        <Tape color="blue" left={90} rot={2} />
      </div>
    );
    case 'small': return <p className="small abs" style={pos()}>{fmt(a.text)}</p>;
    case 'routine': return (
      <div className="routine abs" style={pos()}>
        <div className="mono">{a.label}</div>
        <p className="hw">{fmt(a.text)}</p>
      </div>
    );
  }
}

/** One journal page's content: absolutely placed scraps plus a flowing column of text. */
export function PageContent({ page }: { page: Page }) {
  return (
    <>
      {page.abs?.map((a, i) => <AbsBlock key={i} a={a} />)}
      {page.flow && (
        <div className="pc" style={page.flowTop ? { paddingTop: page.flowTop } : undefined}>
          {page.flow.map((b, i) => <FlowBlock key={i} b={b} />)}
        </div>
      )}
    </>
  );
}
