import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BUDGET_BANDS, PROJECT_TYPES, SITE } from '../data/content';
import { asset } from '../lib/assets';
import { fitText } from '../lib/dom';
import { BrandMark } from './BrandMark';
import type { AppRoute } from './Navbar';

interface ContactFooterProps {
  prefillNote?: string;
  onOpenBrandPage: () => void;
  onNavigateRoute: (route: AppRoute) => void;
}

export function ContactFooter({
  prefillNote,
  onOpenBrandPage,
  onNavigateRoute,
}: ContactFooterProps) {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [suburb, setSuburb] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_BANDS[2]);
  const [hasPlans, setHasPlans] = useState<'yes' | 'no'>('yes');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefillNote) {
      setNotes(prefillNote);
      setSubmitted(false);
    }
  }, [prefillNote]);

  useEffect(() => {
    if (!wordmarkRef.current) return;
    return fitText(wordmarkRef.current);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address to send a brief.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="bg-[#111210] text-[#F4F0E8] pt-24 md:pt-32 pb-10 border-t border-white/10"
      aria-labelledby="contact-heading"
    >
      <div className="container-arch">
        {/* Top Consultation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pb-20 md:pb-24 border-b border-white/12">
          {/* Left Studio Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12" data-reveal>
            <div>
              <p className="font-mono-hud text-[#C8A46E] mb-4 flex items-center gap-3">
                <span className="inline-block w-6 h-[1px] bg-[#C8A46E]" aria-hidden="true" />
                Private Consultation
              </p>
              <h2 id="contact-heading" className="display-section text-[#F4F0E8]">
                Have plans ready, or just a <em className="font-editorial text-[#C8A46E]">site</em>?
              </h2>
              <p className="mt-5 text-[1rem] leading-[1.65] text-[#A39D93] max-w-[44ch]">
                Send your drawings through for an itemised quotation that honours your brief — or
                reach out early to explore our collaborative design-and-build pathway alongside
                Melbourne’s finest architects.
              </p>
            </div>

            <div className="space-y-5 pt-6 border-t border-white/12 text-[0.9375rem]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#C8A46E] shrink-0 mt-1" />
                <div>
                  <div className="font-mono-hud text-[#A39D93] mb-1">Richmond Office</div>
                  <div className="text-[#F4F0E8]">{SITE.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#C8A46E] shrink-0 mt-1" />
                <div>
                  <div className="font-mono-hud text-[#A39D93] mb-1">Direct Lines</div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    <a
                      href={SITE.phoneOfficeHref}
                      className="text-[#F4F0E8] hover:text-[#C8A46E] transition-colors"
                    >
                      {SITE.phoneOffice} (Office)
                    </a>
                    <a
                      href={SITE.phoneMobileHref}
                      className="text-[#F4F0E8] hover:text-[#C8A46E] transition-colors"
                    >
                      {SITE.phoneMobile} (Laurie)
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#C8A46E] shrink-0 mt-1" />
                <div>
                  <div className="font-mono-hud text-[#A39D93] mb-1">Email</div>
                  <a
                    href={`mailto:${SITE.emailPrimary}`}
                    className="text-[#F4F0E8] hover:text-[#C8A46E] transition-colors"
                  >
                    {SITE.emailPrimary}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Project Brief Form */}
          <div className="lg:col-span-7" data-reveal style={{ ['--i' as string]: 1 }}>
            <div className="p-7 sm:p-10 rounded-[12px] bg-[#1A1B18] border border-white/10">
              {submitted ? (
                <div className="py-10 space-y-5">
                  <div className="w-11 h-11 rounded-full bg-[#C8A46E]/15 text-[#C8A46E] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-[1.65rem] font-normal tracking-[-0.02em] text-[#F4F0E8]">
                    Project brief captured (Demo Preview)
                  </h3>
                  <p className="text-[0.975rem] leading-[1.6] text-[#A39D93] max-w-[50ch]">
                    Thank you, <span className="text-[#F4F0E8]">{name}</span>. In the live
                    production build, this enquiry for a{' '}
                    <span className="text-[#F4F0E8]">{projectType}</span> ({budget}) would be
                    routed directly to Laurie Anderson and Gerard Tierney at{' '}
                    <span className="text-[#C8A46E]">{SITE.emailEnquiry}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setSuburb('');
                      setNotes('');
                    }}
                    className="btn-pill btn-pill-outline-light"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <span className="font-mono-hud text-[#C8A46E]">Project Enquiry Brief</span>
                    <span className="font-mono-hud text-[#A39D93]">Demo · Front-End Only</span>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-[6px] bg-[#9A7442]/20 border border-[#C8A46E]/40 text-[0.875rem] text-[#F4F0E8]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block font-mono-hud text-[#A39D93] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sarah & James Mitchell"
                        className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] placeholder:text-[#A39D93]/50 focus:border-[#C8A46E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-email"
                        className="block font-mono-hud text-[#A39D93] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com.au"
                        className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] placeholder:text-[#A39D93]/50 focus:border-[#C8A46E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block font-mono-hud text-[#A39D93] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="04XX XXX XXX"
                        className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] placeholder:text-[#A39D93]/50 focus:border-[#C8A46E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-suburb"
                        className="block font-mono-hud text-[#A39D93] mb-2"
                      >
                        Site Suburb
                      </label>
                      <input
                        id="enq-suburb"
                        type="text"
                        value={suburb}
                        onChange={(e) => setSuburb(e.target.value)}
                        placeholder="e.g. Kew, Hawthorn, Flinders"
                        className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] placeholder:text-[#A39D93]/50 focus:border-[#C8A46E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-type"
                        className="block font-mono-hud text-[#A39D93] mb-2"
                      >
                        Project Type
                      </label>
                      <select
                        id="enq-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] focus:border-[#C8A46E] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-budget"
                        className="block font-mono-hud text-[#A39D93] mb-2"
                      >
                        Anticipated Budget
                      </label>
                      <select
                        id="enq-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] focus:border-[#C8A46E] focus:outline-none"
                      >
                        {BUDGET_BANDS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Architectural Plans Toggle */}
                  <div>
                    <span className="block font-mono-hud text-[#A39D93] mb-2.5">
                      Architectural Plans Status
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setHasPlans('yes')}
                        className={`px-4 py-2 rounded-full text-[0.8125rem] border cursor-pointer transition-colors ${
                          hasPlans === 'yes'
                            ? 'bg-[#F4F0E8] text-[#111210] border-[#F4F0E8] font-medium'
                            : 'bg-transparent text-[#A39D93] border-white/15 hover:border-white/40'
                        }`}
                      >
                        Plans ready for tender / pricing
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasPlans('no')}
                        className={`px-4 py-2 rounded-full text-[0.8125rem] border cursor-pointer transition-colors ${
                          hasPlans === 'no'
                            ? 'bg-[#F4F0E8] text-[#111210] border-[#F4F0E8] font-medium'
                            : 'bg-transparent text-[#A39D93] border-white/15 hover:border-white/40'
                        }`}
                      >
                        Early stage / design &amp; build advice
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-notes"
                      className="block font-mono-hud text-[#A39D93] mb-2"
                    >
                      Project Overview
                    </label>
                    <textarea
                      id="enq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your architectural firm (if engaged), desired timeframe, or site details..."
                      className="w-full rounded-[6px] bg-[#111210] border border-white/15 px-3.5 py-3 text-[0.9375rem] text-[#F4F0E8] placeholder:text-[#A39D93]/50 focus:border-[#C8A46E] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="text-[0.8125rem] text-[#A39D93]">
                      Laurie or Gerard typically responds within 1 business day.
                    </span>
                    <button type="submit" className="btn-pill btn-pill-light shrink-0">
                      Send project brief
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Utility Metadata Bar */}
        <div className="py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-[0.8125rem] text-[#A39D93]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2.5 text-[#F4F0E8]">
              <BrandMark className="h-4 w-auto" />
              <span>© {new Date().getFullYear()} {SITE.legalName}</span>
            </span>
            <span className="font-mono-hud">{SITE.registrations}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigateRoute('services')}
              className="hover:text-[#F4F0E8] transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute('testimonials')}
              className="hover:text-[#F4F0E8] transition-colors cursor-pointer"
            >
              Testimonials
            </button>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F4F0E8] transition-colors"
            >
              Instagram <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F4F0E8] transition-colors"
            >
              Facebook <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F4F0E8] transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onOpenBrandPage}
              className="text-[#C8A46E] hover:underline cursor-pointer"
            >
              Brand Standard (/brand)
            </button>
            <a
              href={asset('/brand.md')}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F4F0E8] transition-colors font-mono text-[0.75rem]"
            >
              /brand.md
            </a>
          </div>
        </div>

        {/* Measured Edge-to-Edge Wordmark (Scrolltide patterns/type.md) */}
        <div className="pt-4 border-t border-white/10 overflow-hidden" aria-hidden="true">
          <div
            ref={wordmarkRef}
            className="wordmark-fit text-[#F4F0E8]/92 uppercase"
          >
            ANDERSON HOMES
          </div>
        </div>
      </div>
    </footer>
  );
}
