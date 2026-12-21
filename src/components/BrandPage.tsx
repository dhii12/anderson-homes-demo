import { ArrowLeft, Check, ExternalLink } from 'lucide-react';
import { AUDIT_IMPROVEMENTS, SITE } from '../data/content';
import { asset } from '../lib/assets';
import { BrandMark } from './BrandMark';

interface BrandPageProps {
  onBack: () => void;
}

const SWATCHES = [
  { name: 'Limestone Paper', token: '--ground-paper', hex: '#F2EEE6', role: 'Primary page ground', darkText: true },
  { name: 'Warm Stone', token: '--surface-stone', hex: '#E7E1D5', role: 'Honours ledger & secondary band', darkText: true },
  { name: 'Gallery Ivory', token: '--surface-card', hex: '#FAF8F4', role: 'Elevated cards & case study drawer', darkText: true },
  { name: 'Obsidian Ink', token: '--ground-ink', hex: '#111210', role: 'Pinned scroll stages & closing monolith', darkText: false },
  { name: 'Charcoal Panel', token: '--surface-ink', hex: '#1A1B18', role: 'Dark elevated surfaces & form fields', darkText: false },
  { name: 'Burnished Bronze', token: '--accent', hex: '#9A7442', role: 'Sole accent on light grounds', darkText: false },
  { name: 'Patinated Brass', token: '--accent-light', hex: '#C8A46E', role: 'Sole accent on dark ink stages', darkText: true },
  { name: 'Architectural Ink', token: '--ink', hex: '#171614', role: 'Primary typography on paper', darkText: false },
];

export function BrandPage({ onBack }: BrandPageProps) {
  return (
    <main className="min-h-screen bg-[#F2EEE6] text-[#171614] pt-[112px] pb-24">
      <div className="container-arch space-y-20">
        {/* Header */}
        <div className="pb-12 border-b border-[#171614]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-mono-hud text-[#9A7442] hover:text-[#171614] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Interactive Website Demo
            </button>
            <h1 className="display-section text-[#171614]">
              Anderson Homes <em className="font-editorial text-[#9A7442]">Brand</em> Standard
            </h1>
            <p className="max-w-[60ch] text-[1.03rem] text-[#5C5851] leading-relaxed">
              Live visual specification and redesign rationale accompanying the overhaul demo for{' '}
              {SITE.legalName}. Machine-readable markdown is published at{' '}
              <a
                href={asset('/brand.md')}
                target="_blank"
                rel="noreferrer"
                className="underline text-[#171614] inline-flex items-center gap-1"
              >
                /brand.md <ExternalLink className="w-3 h-3" />
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-[10px] bg-[#111210] text-[#F4F0E8] shrink-0">
            <BrandMark className="h-8 w-auto" />
            <div>
              <div className="text-[0.875rem] font-medium tracking-[0.18em] uppercase">
                Anderson Homes
              </div>
              <div className="font-mono-hud text-[#C8A46E] mt-1">{SITE.registrations}</div>
            </div>
          </div>
        </div>

        {/* Before vs. After Audit Summary (Great talking points for the client call) */}
        <section aria-labelledby="audit-heading" className="space-y-6">
          <div>
            <p className="font-mono-hud text-[#9A7442] mb-2">01 · Pitch &amp; Site Audit Summary</p>
            <h2 id="audit-heading" className="text-[1.85rem] font-normal tracking-[-0.025em]">
              Key upgrades from the current Squarespace site
            </h2>
          </div>

          <div className="rounded-[10px] overflow-hidden border border-[#171614]/12 bg-[#FAF8F4] divide-y divide-[#171614]/10">
            {AUDIT_IMPROVEMENTS.map((row) => (
              <div
                key={row.issue}
                className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-5">
                  <div className="font-mono-hud text-[#5C5851] mb-1">Current Site</div>
                  <div className="text-[0.95rem] text-[#3F3C37]">{row.issue}</div>
                </div>
                <div className="md:col-span-7 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#9A7442]/15 text-[#9A7442] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <div className="font-mono-hud text-[#9A7442] mb-1">Overhaul Demo</div>
                    <div className="text-[0.95rem] font-medium text-[#171614]">
                      {row.resolution}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Color Palette Swatches */}
        <section aria-labelledby="palette-heading" className="space-y-6">
          <div>
            <p className="font-mono-hud text-[#9A7442] mb-2">02 · Color System</p>
            <h2 id="palette-heading" className="text-[1.85rem] font-normal tracking-[-0.025em]">
              Warm limestone, obsidian ink &amp; one bronze accent
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="rounded-[10px] overflow-hidden border border-[#171614]/12 bg-[#FAF8F4]"
              >
                <div
                  className="h-28 p-4 flex flex-col justify-between"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.darkText ? '#171614' : '#F4F0E8',
                  }}
                >
                  <span className="font-mono text-[0.75rem] opacity-80">{swatch.token}</span>
                  <span className="font-mono text-[0.875rem] font-medium">{swatch.hex}</span>
                </div>
                <div className="p-4">
                  <div className="font-medium text-[0.95rem] text-[#171614]">{swatch.name}</div>
                  <div className="text-[0.8125rem] text-[#5C5851] mt-1">{swatch.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Specimen */}
        <section aria-labelledby="type-heading" className="space-y-6">
          <div>
            <p className="font-mono-hud text-[#9A7442] mb-2">03 · Typography</p>
            <h2 id="type-heading" className="text-[1.85rem] font-normal tracking-[-0.025em]">
              Plus Jakarta Sans, Instrument Serif &amp; IBM Plex Mono
            </h2>
          </div>

          <div className="rounded-[10px] border border-[#171614]/12 bg-[#FAF8F4] divide-y divide-[#171614]/10">
            <div className="p-7 space-y-2">
              <div className="font-mono-hud text-[#5C5851]">
                Hero Display · Plus Jakarta Sans 400 + Instrument Serif Italic (One Word)
              </div>
              <div className="display-hero text-[#171614]">
                Architectural homes <em className="font-editorial text-[#9A7442]">crafted</em> to
                endure.
              </div>
            </div>

            <div className="p-7 space-y-2">
              <div className="font-mono-hud text-[#5C5851]">
                Section Heading · clamp(2rem, 4.2vw, 3.65rem) · Tracking -0.03em
              </div>
              <div className="display-section text-[#171614]">
                Four stages, from first <em className="font-editorial text-[#9A7442]">sketch</em> to
                handover.
              </div>
            </div>

            <div className="p-7 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="font-mono-hud text-[#5C5851]">Body · 16px / 1.6 · 56ch Max</div>
                <p className="text-[1rem] leading-[1.6] text-[#3F3C37] max-w-[56ch]">
                  Anderson Homes collaborates early with clients, architects, and consultants to
                  modernise structures and deliver cost efficiencies without ever compromising the
                  architectural vision.
                </p>
              </div>
              <div className="space-y-2">
                <div className="font-mono-hud text-[#5C5851]">
                  Architectural Readout · IBM Plex Mono · +0.14em
                </div>
                <div className="font-mono-hud text-[#171614] space-y-1.5 pt-1">
                  <div>37.8199° S, 145.0018° E · MELBOURNE VIC</div>
                  <div className="text-[#9A7442]">CDBU 50536 · DBU 18312</div>
                  <div>01 / 06 · MONTALTO AVENUE, TOORAK</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Components */}
        <section aria-labelledby="components-heading" className="space-y-6">
          <div>
            <p className="font-mono-hud text-[#9A7442] mb-2">04 · Live Components</p>
            <h2 id="components-heading" className="text-[1.85rem] font-normal tracking-[-0.025em]">
              Restrained interactive controls
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-[10px] bg-[#FAF8F4] border border-[#171614]/12 space-y-5">
              <div className="font-mono-hud text-[#5C5851]">On Limestone Paper</div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={onBack} className="btn-pill btn-pill-dark">
                  Explore residences
                </button>
                <button type="button" onClick={onBack} className="btn-pill btn-pill-outline-dark">
                  Arrange consultation
                </button>
              </div>
            </div>

            <div className="p-8 rounded-[10px] bg-[#111210] text-[#F4F0E8] border border-white/10 space-y-5">
              <div className="font-mono-hud text-[#A39D93]">On Obsidian Ink</div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={onBack} className="btn-pill btn-pill-light">
                  Send project brief
                </button>
                <button type="button" onClick={onBack} className="btn-pill btn-pill-outline-light">
                  View case study
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
