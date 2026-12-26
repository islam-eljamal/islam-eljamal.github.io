'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import WalletCase from './WalletCase';
import './projects.css';

const projects = [
  { id: 'privacy-lens', title: 'Privacy Lens', duration: '0:52' },
  { id: 'project-intelligence', title: 'Project Intelligence', duration: '0:38' },
  { id: 'personal-wallet', title: 'Personal Wallet', duration: '0:18' },
];

function Demo({ project }: { project: (typeof projects)[number] }) {
  const modal = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const path = '/media/projects/' + project.id;
  const show = () => {
    modal.current?.showModal();
    window.__lenis?.stop();
    video.current?.play().catch(() => {}); // Native controls remain available if playback needs another tap.
  };

  return (
    <>
      <button type="button" onClick={show} className="btn btn-primary" aria-label={'Watch ' + project.title + ' demo, ' + project.duration}>
        <svg width="13" height="14" viewBox="0 0 13 14" fill="currentColor" aria-hidden><path d="M1 1 12 7 1 13z" /></svg>
        Watch demo <span className="font-mono text-[12px] opacity-70">{project.duration}</span>
      </button>
      <dialog
        ref={modal}
        aria-label={project.title + ' demo'}
        className="project-modal"
        onClick={(e) => { if (e.target === e.currentTarget) modal.current?.close(); }}
        onClose={() => {
          video.current?.pause();
          window.__lenis?.start();
        }}
      >
        <div className="flex items-center justify-between gap-4 pb-3 pl-1">
          <span className="font-medium">{project.title}</span>
          <button className="grid size-11 place-items-center rounded-full border border-line hover:bg-ink/10" type="button" aria-label="Close demo" onClick={() => modal.current?.close()}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
        <video ref={video} controls playsInline muted preload="none" poster={path + '.webp'} src={path + '.mp4'}
          aria-label={project.title + ' walkthrough'} className="mx-auto max-h-[74dvh] max-w-full rounded-xl">
          <track kind="captions" label="English" srcLang="en" src={path + '.vtt'} default={project.id === 'privacy-lens'} />
        </video>
      </dialog>
    </>
  );
}

function Switch({ choices, label, active, onSelect }: {
  choices: string[]; label: string; active: number; onSelect: (index: number) => void;
}) {
  return (
    <div className="project-switch" role="group" aria-label={label}>
      <span aria-hidden style={{ width: 100 / choices.length + '%', transform: 'translateX(' + active * 100 + '%)' }} />
      {choices.map((choice, i) => (
        <button key={choice} type="button" aria-pressed={i === active} onClick={() => onSelect(i)}>{choice}</button>
      ))}
    </div>
  );
}

const samples = [
  { image: 'coast', label: 'Portrait', alt: 'Fictional coastal portrait of two people', result: 'The copy hides one face and removes location tags. The coastline is still recognizable.' },
  { image: 'ticket', label: 'Ferry pass', alt: 'Fictional ferry pass from Napoli to Capri', result: 'The copy covers the email and QR code. The passenger’s name and route are still visible.' },
];

function PhotoReview({ initialScene }: { initialScene: number }) {
  const [scene, setScene] = useState(initialScene);
  const sample = samples[scene];
  const slider = useRef<HTMLInputElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  // Animate the same native range used for dragging, tapping and keyboard control.
  useEffect(() => {
    const range = slider.current!;
    const panel = frame.current!;
    const sync = () => {
      panel.style.setProperty('--split', range.value + '%');
      range.setAttribute('aria-valuetext', range.value + '% original, ' + (100 - range.valueAsNumber) + '% edited copy');
    };
    range.value = scene === 0 ? '42' : '12';
    sync();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      const tween = gsap.from(range, {
        value: 96, duration: 1.65, ease: 'expo.inOut', onUpdate: sync,
        scrollTrigger: { trigger: panel, start: 'top 78%', once: true },
      });
      const stop = () => { tween.kill(); };
      range.addEventListener('pointerdown', stop);
      range.addEventListener('keydown', stop);
      return () => {
        range.removeEventListener('pointerdown', stop);
        range.removeEventListener('keydown', stop);
      };
    });
    range.addEventListener('input', sync);
    return () => { ctx.revert(); range.removeEventListener('input', sync); };
  }, [scene]);

  return (
    <figure className="project-visual">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow">Compare</span>
        <Switch choices={samples.map((s) => s.label)} label="Fictional example" active={scene} onSelect={setScene} />
      </div>
      <div ref={frame} className="lens-view">
        <div key={sample.image} className="lens-pictures">
          {['', '-copy'].map((suffix) => (
            <img key={suffix} src={'/media/projects/' + sample.image + suffix + '.webp'} alt={suffix ? '' : sample.alt}
              loading="lazy" draggable={false} className={suffix ? 'lens-copy' : ''} />
          ))}
        </div>
        <span className="lens-label left-3">Before</span>
        <span className="lens-label right-3">After</span>
        <span className="lens-divider" aria-hidden>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="m9 7-5 5 5 5m6-10 5 5-5 5" stroke="currentColor" strokeWidth="1.7" /></svg>
        </span>
        <input ref={slider} type="range" min="0" max="100" defaultValue="42" aria-label="Compare original and edited images" aria-describedby="lens-result" />
      </div>
      <figcaption id="lens-result" className="project-note" aria-live="polite">{sample.result}</figcaption>
    </figure>
  );
}

// From the project's simulated seven-project staffing study. Costs include delay fees.
const plans = [
  { label: 'Keep owners', cost: 228317, atlas: 30, grove: 13, note: 'Keeping the same people pushes Atlas seven days past its deadline and adds $4,200 in late fees.' },
  { label: 'Reassign', cost: 224541, atlas: 22, grove: 18, note: 'Reassigning seven tasks saves a projected $3,776, but uses all five days of Grove’s buffer.' },
  { label: 'Keep buffer', cost: 225141, atlas: 22, grove: 13, note: 'Spending $600 more than the reassignment plan keeps Atlas on time and restores Grove’s five-day buffer.' },
];

function Delivery({ title, month, finish, due }: { title: string; month: string; finish: number; due: number }) {
  // Both timelines span the same 14-day window relative to the deadline.
  const diff = finish - due;
  const color = diff > 0 ? 'var(--color-accent)' : diff === 0 ? 'var(--color-ink)' : '#85dec0';
  return (
    <div>
      <div className="flex justify-between gap-2 text-[15px] font-medium">
        <span>{title}</span>
        <span className="tabular-nums">{month} {finish}</span>
      </div>
      <div className="plan-track" aria-hidden>
        <span style={{ width: (diff + 7) * 100 / 14 + '%', background: color }} />
      </div>
      <div className="flex justify-between gap-2 font-mono text-[12px] text-muted">
        <span>Due {month} {due}</span>
        <span style={{ color }}>{diff === 0 ? 'On deadline' : diff > 0 ? diff + ' days late' : -diff + (diff === -1 ? ' day early' : ' days early')}</span>
      </div>
    </div>
  );
}

function Staffing() {
  const [index, setIndex] = useState(1);
  const plan = plans[index];
  return (
    <figure className="project-visual">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow">Compare plans</span>
        <span className="font-mono text-[12px] text-muted">Simulated data</span>
      </div>
      <div className="my-6">
        <Switch choices={plans.map(p => p.label)} label="Staffing plan" active={index} onSelect={setIndex} />
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="text-sm text-muted">Forecast including late fees</div>
        <div key={plan.cost} className="plan-amount">${plan.cost.toLocaleString('en-US')}</div>
        <div className="mt-7 grid gap-6">
          <Delivery title="Atlas ERP" month="Oct" finish={plan.atlas} due={23} />
          <Delivery title="Grove" month="Nov" finish={plan.grove} due={18} />
        </div>
        <p className="project-note mt-6 border-t border-line pt-5">{plan.note}</p>
      </div>
    </figure>
  );
}

export function PrivacyCase({ detail = false }: { detail?: boolean }) {
  const Title = detail ? 'h1' : 'h3';
  return (
    <article id="privacy-lens" className="project-row">
      <div>
        <span className="eyebrow">{detail ? 'iPhone app / Case study' : '01 / iPhone app'}</span>
        <Title data-reveal="heading" className="project-title">Privacy Lens</Title>
        <div data-reveal="rise">
          <p className="project-hook">{detail ? 'Would you share this ferry pass?' : 'What else am I sharing with this photo?'}</p>
          <p className="project-body">{detail ? 'I covered the QR code and email address. The passenger’s name is still on the ticket. Privacy Lens lets you review what people can see in a picture and what they can learn from hidden file details like GPS coordinates.' : 'A photo can reveal where it was taken even when there’s no address in sight. Privacy Lens lets you remove GPS tags and cover faces, text or codes on your iPhone. It reopens the copy to check your edits.'}</p>
          <p className="project-body">I defined the privacy rules and used AI to build and test the app in the iPhone simulator. Drag the divider to see what each fictional example still reveals.</p>
          <div className="flex flex-wrap gap-2">{['SwiftUI', 'Apple Vision', 'ImageIO'].map(t => <span className="chip" key={t}>{t}</span>)}</div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Demo project={projects[0]} />
            {!detail && <a href="/privacy-lens/" className="link-draw py-2 text-[15px]">Case study <span aria-hidden className="ml-1 text-accent">↗</span></a>}
          </div>
        </div>
      </div>
      <div data-reveal="rise" data-delay="0.1"><PhotoReview initialScene={detail ? 1 : 0} /></div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap mt-24 md:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <h2 data-reveal="heading" className="h2">Selected <span className="serif text-accent">projects.</span></h2>
        <nav aria-label="Project shortcuts" className="flex flex-wrap gap-x-6 gap-y-2">
          {projects.map((p, i) => (
            <a key={p.id} className="link-draw py-2 text-sm text-muted hover:text-ink" href={'#' + p.id}>
              <span aria-hidden className="mr-2 font-mono text-xs text-accent">0{i + 1}</span>{p.title}
            </a>
          ))}
        </nav>
      </div>
      <PrivacyCase />

      <article id="project-intelligence" className="project-row">
        <div className="lg:order-2">
          <span className="eyebrow">02 / Project planning</span>
          <h3 data-reveal="heading" className="project-title">Project Intelligence</h3>
          <div data-reveal="rise">
            <p className="project-hook">How can a team be 35% booked while one tester has a 15-hour day?</p>
            <p className="project-body">Two projects booked the same tester for Monday. I designed a workflow that traces the conflict back to both tasks and built it with Codex. The app imports Excel or CSV files and compares schedules across teams.</p>
            <p className="project-body">Try three staffing plans from my seven-project simulation. Would you spend $600 to give another team five days of breathing room?</p>
            <div className="flex flex-wrap gap-2">{['React', 'TypeScript', 'FastAPI', 'OR-Tools'].map(t => <span className="chip" key={t}>{t}</span>)}</div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Demo project={projects[1]} />
              <a href="https://www.linkedin.com/feed/update/urn:li:activity:7537815999971024896/" target="_blank" rel="noopener noreferrer" className="link-draw py-2 text-[15px]">
                LinkedIn post <span aria-hidden className="ml-1 text-accent">↗</span>
              </a>
            </div>
          </div>
        </div>
        <div data-reveal="rise" data-delay="0.1"><Staffing /></div>
      </article>
      <WalletCase />
    </section>
  );
}
