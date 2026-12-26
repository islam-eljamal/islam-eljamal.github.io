import type { Metadata } from 'next';
import Motion from '@/components/Motion';
import { PrivacyCase } from '@/components/Projects';

const title = 'Privacy Lens · What else are you sharing?';
const description = 'Try the ferry pass and portrait examples from my iPhone privacy project. See which details the app can check and which decisions still need you.';
const url = '/privacy-lens/';
const image = '/media/projects/privacy-lens-preview.jpg';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: {
    type: 'article', url, title, description, siteName: 'Islam El Jamal',
    images: [{ url: image, width: 1200, height: 630, alt: 'A fictional ferry pass with the QR code and email covered. The passenger’s name is still visible.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function PrivacyLens() {
  return (
    <div className="wrap pb-14">
      <Motion />
      <header className="flex items-center justify-between gap-4 py-6">
        <a href="/" className="flex items-center gap-3 text-[15px] font-medium">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-ink text-[13px] font-semibold text-bg">IE</span>
          Islam El Jamal
        </a>
        <a href="/#projects" className="link-draw py-2 text-sm text-muted hover:text-ink">All projects ↗</a>
      </header>
      <main id="main">
        <PrivacyCase detail />
        <section className="grid gap-8 border-t border-line py-14 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <h2 data-reveal="heading" className="h2 max-w-[14ch]">
            A test that <span className="serif text-accent">changed the app.</span>
          </h2>
          <div data-reveal="rise">
            <p className="project-body">I wanted a simple guarantee. If two pictures differ only under a solid cover, the exported copies should be identical. The first time we tried shrinking them, they came out different.</p>
            <p className="project-body">Resizing had blended colors across the edge of the cover. Privacy Lens now covers the area before shrinking the picture, then draws the cover again at the final size. The two test files came out identical, byte for byte.</p>
            <p className="project-body">That test checks a boundary I chose. It can’t decide whether a person should see my name or recognize the coastline. That’s why there’s a final review.</p>
          </div>
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
        <a className="btn btn-primary" href="/#projects">Explore my projects ↗</a>
        <a className="link-draw text-muted" href="/#contact">Contact me</a>
      </footer>
    </div>
  );
}
