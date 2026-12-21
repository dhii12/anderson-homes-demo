import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE, TESTIMONIALS } from '../data/content';
import { asset } from '../lib/assets';

interface TestimonialsPageProps {
  onBackHome: () => void;
  onEnquire: () => void;
}

const TESTIMONIAL_MEDIA: Record<string, string> = {
  'peter-camilla': '/media/flinders-fed-02.jpg',
  'nat-mcdonald': '/media/glen-iris-01.jpg',
  'meredith-craig': '/media/hawthorn-01.jpg',
  georgia: '/media/flinders-custom-01.jpg',
  'di-campbell': '/media/toorak-01.jpg',
};

const REPUTATION_PILLARS = [
  {
    code: '01',
    title: 'Cost Clarity Before Work Starts',
    body: 'Every potential cost variation is raised and discussed prior to work commencing — giving clients full control over scope and budget decisions.',
  },
  {
    code: '02',
    title: 'Weekly Prepared Walkthroughs',
    body: 'Structured weekly on-site meetings with Laurie, Gerard, and your architect keep schedules tight and eliminate build anxiety.',
  },
  {
    code: '03',
    title: 'Respectful, Polite Master Trades',
    body: 'Clients repeatedly highlight tidy work sites, punctual crews, and long-standing craftspeople who treat every residence with pride.',
  },
];

export function TestimonialsPage({ onBackHome, onEnquire }: TestimonialsPageProps) {
  const lead = TESTIMONIALS[0];
  const rest = TESTIMONIALS.slice(1);

  return (
    <main className="min-h-screen bg-[#F2EEE6] text-[#171614] pt-[112px] pb-24">
      <div className="container-arch space-y-20">
        {/* Page Masthead */}
        <div className="pb-14 border-b border-[#171614]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-mono-hud text-[#9A7442] hover:text-[#171614] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Overview
            </button>
            <h1 className="display-hero text-[#171614]">
              A reputation earned on <em className="font-editorial text-[#9A7442]">every</em>{' '}
              handover.
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-[1rem] leading-[1.65] text-[#5C5851]">
              Over 100 bespoke Melbourne and Mornington Peninsula homes built primarily through
              client referrals and repeat architect collaborations.
            </p>
            <div className="font-mono-hud text-[#9A7442]">
              VERIFIED CLIENT PERSPECTIVES · VICTORIA
            </div>
          </div>
        </div>

        {/* Featured Lead Story on Obsidian Ink */}
        <section
          aria-label="Featured client perspective"
          className="rounded-[12px] overflow-hidden bg-[#111210] text-[#F4F0E8] grid grid-cols-1 lg:grid-cols-12 border border-white/10"
        >
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
            <img
              src={asset(TESTIMONIAL_MEDIA[lead.id])}
              alt={`${lead.project} in ${lead.location}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#111210]/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute bottom-4 left-4 font-mono-hud px-2.5 py-1 rounded-[4px] bg-[#111210]/82 text-[#F4F0E8] backdrop-blur-sm">
              {lead.location}
            </span>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 md:p-14 flex flex-col justify-between gap-8">
            <div>
              <div className="font-mono-hud text-[#C8A46E] mb-4">Featured Client Story</div>
              <div className="font-editorial text-[3.5rem] leading-none text-[#C8A46E] mb-3 select-none">
                “
              </div>
              <blockquote className="m-0">
                <p className="text-[1.2rem] sm:text-[1.35rem] leading-[1.52] text-[#F4F0E8] font-normal">
                  {lead.quote}
                </p>
              </blockquote>
            </div>

            <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[1.05rem] font-medium text-[#F4F0E8]">{lead.author}</div>
                <div className="text-[0.875rem] text-[#A39D93]">{lead.project}</div>
              </div>
              <div className="font-mono-hud text-[#C8A46E]">
                HIA Bathroom of the Year 2020 Residence
              </div>
            </div>
          </div>
        </section>

        {/* Three Consistent Client Themes */}
        <section aria-labelledby="themes-heading" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <h2 id="themes-heading" className="sr-only">
            What clients consistently highlight
          </h2>
          {REPUTATION_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="p-7 rounded-[10px] bg-[#E7E1D5]/75 border border-[#171614]/10 space-y-3"
            >
              <div className="flex items-center justify-between font-mono-hud text-[#9A7442]">
                <span>PILLAR {pillar.code}</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-[1.2rem] font-medium tracking-[-0.02em] text-[#171614]">
                {pillar.title}
              </h3>
              <p className="text-[0.925rem] leading-[1.6] text-[#3F3C37]">{pillar.body}</p>
            </div>
          ))}
        </section>

        {/* Full Client Stories Grid */}
        <section aria-labelledby="all-stories-heading" className="space-y-8">
          <div className="pb-6 border-b border-[#171614]/12">
            <p className="font-mono-hud text-[#9A7442] mb-2">Client Archive</p>
            <h2 id="all-stories-heading" className="text-[1.9rem] font-normal tracking-[-0.025em]">
              More stories from Melbourne &amp; the Peninsula
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {rest.map((item) => (
              <article
                key={item.id}
                className="rounded-[10px] overflow-hidden bg-[#FAF8F4] border border-[#171614]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#E7E1D5]">
                    <img
                      src={asset(TESTIMONIAL_MEDIA[item.id] || '/media/toorak-01.jpg')}
                      alt={`${item.project} — ${item.location}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="font-editorial text-[2.75rem] leading-none text-[#9A7442] mb-2 select-none">
                      “
                    </div>
                    <blockquote className="m-0 text-[1.03rem] leading-[1.62] text-[#171614]">
                      {item.quote}
                    </blockquote>
                  </div>
                </div>

                <footer className="px-7 sm:px-8 py-5 border-t border-[#171614]/10 flex flex-wrap items-center justify-between gap-2 bg-[#F2EEE6]/55">
                  <div>
                    <div className="font-medium text-[0.95rem] text-[#171614]">{item.author}</div>
                    <div className="text-[0.8125rem] text-[#5C5851]">{item.project}</div>
                  </div>
                  <span className="font-mono-hud text-[#9A7442]">{item.location}</span>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Consultation Callout */}
        <section className="rounded-[12px] bg-[#111210] text-[#F4F0E8] p-8 sm:p-12 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[54ch]">
            <p className="font-mono-hud text-[#C8A46E]">Start Your Own Build</p>
            <h2 className="display-section text-[#F4F0E8]">
              Experience a <em className="font-editorial text-[#C8A46E]">calm</em>, transparent
              build.
            </h2>
            <p className="text-[0.975rem] leading-[1.6] text-[#A39D93]">
              Speak directly with Laurie Anderson about your upcoming residence or architectural
              renovation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <button type="button" onClick={onEnquire} className="btn-pill btn-pill-light">
              <span>Arrange a consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a href={SITE.phoneOfficeHref} className="btn-pill btn-pill-outline-light">
              Call {SITE.phoneOffice}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
