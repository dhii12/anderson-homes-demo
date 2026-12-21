import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { PHILOSOPHY, SITE } from '../data/content';
import { asset } from '../lib/assets';

interface ServicesPageProps {
  onBackHome: () => void;
  onEnquireService: (serviceName: string) => void;
}

const SERVICES = [
  {
    code: '01',
    title: 'Custom New Homes',
    eyebrow: 'Bespoke Architectural Builds',
    suburbs: 'Kew · Glen Iris · Camberwell · Berwick · Toorak',
    summary:
      'One-of-a-kind luxury residences constructed from the ground up alongside Melbourne’s most acclaimed architects and interior designers. We thrive on challenging sloping sites, subterranean basements, and intricate architectural detailing.',
    deliverables: [
      'Complex multi-level structures, lift-up driveways & subterranean garages',
      'Architectural glazing, natural stone joinery & imported European finishes',
      'Integrated home automation, cinema rooms, pools & outdoor pavilions',
      'Turnkey knock-down rebuild management from demolition through landscaping',
    ],
    image: '/media/kew-02.jpg',
    imageAlt: 'Hillcrest Residence in Kew featuring a three-level slate roof and hydraulic subterranean driveway',
    featuredProject: 'Hillcrest Residence, Kew — 2017 Master Builders Best Kitchen Over $40k & HIA Finalist',
  },
  {
    code: '02',
    title: 'Heritage Renovations & Extensions',
    eyebrow: 'Period Restorations & Contemporary Additions',
    suburbs: 'Toorak · Hawthorn · Armadale · Canterbury · St Kilda',
    summary:
      'Sensitive restoration of 1890s Victorian and 1920s period homes paired seamlessly with light-filled contemporary rear extensions. Our trades are deeply experienced in navigating strict inner-Melbourne heritage overlays.',
    deliverables: [
      'Faithful Victorian, Edwardian & 1920s exterior restoration and stonework',
      'Structural steel rear pavilions, zinc cladding & north-facing living additions',
      'Award-winning architectural kitchens, butler’s pantries & luxury bathrooms',
      'Clean, respectful inner-urban site management protecting neighbouring properties',
    ],
    image: '/media/toorak-01.jpg',
    imageAlt: 'Restored 1920s heritage residence in Toorak built with Stephen Akehurst & Associates',
    featuredProject: 'Montalto Avenue, Toorak & Grace Park Estate, Hawthorn',
  },
  {
    code: '03',
    title: 'Mornington Peninsula & Coastal Homes',
    eyebrow: 'Beach Houses & Rural Acreage',
    suburbs: 'Flinders · Cape Schanck · Portsea · Sorrento · McCrae',
    summary:
      'From five-acre Federation farmhouse transformations to elevated coastal retreats overlooking Bass Strait and Port Phillip Bay. Laurie Anderson’s deep personal ties to Flinders bring genuine local knowledge and trusted Peninsula trades.',
    deliverables: [
      'Marine-grade architectural facades engineered for coastal wind and salt exposure',
      'Expansive acreage transformations, farmhouses & modern black-steel pavilions',
      'Resort-style heated pools, operable alfresco roofs & wrap-around decks',
      'Dedicated local Peninsula supervision without sacrificing Melbourne-calibre finish',
    ],
    image: '/media/cape-schanck-01.jpg',
    imageAlt: 'Cape Schanck coastal renovation with resort pool overlooking Port Phillip Bay',
    featuredProject: 'Meakins Road, Flinders (2020 HIA Bathroom of the Year) & Gunnamatta Ridge, Cape Schanck',
  },
  {
    code: '04',
    title: 'Pre-Construction & Design-and-Build',
    eyebrow: 'Early Feasibility & Transparent Tendering',
    suburbs: 'Inner Melbourne & Mornington Peninsula',
    summary:
      'Already have architectural plans ready for pricing? Send them through for a transparent, itemised tender. Still shaping your brief without plans? Engage us early to collaborate with your architect — or through our organic design-and-build pathway.',
    deliverables: [
      'Early buildability advice, site slope analysis & heritage overlay planning',
      'Value engineering during design to protect your budget without losing visual intent',
      'Line-by-line itemised quotations led by senior estimator Gerard Tierney',
      'Open-book communication where every variation is agreed prior to work commencing',
    ],
    image: '/media/flinders-custom-02.jpg',
    imageAlt: 'St Anns Road Beach House in Flinders designed and built by Anderson Homes',
    featuredProject: 'St Anns Road Beach House, Flinders — Full Design & Build Delivery',
  },
];

export function ServicesPage({ onBackHome, onEnquireService }: ServicesPageProps) {
  return (
    <main className="min-h-screen bg-[#F2EEE6] text-[#171614] pt-[112px] pb-24">
      <div className="container-arch">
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
              Bespoke builds &amp; <em className="font-editorial text-[#9A7442]">architectural</em>{' '}
              transformations.
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <p className="text-[1rem] leading-[1.65] text-[#5C5851]">
              Over 25 years delivering complex custom homes, heritage restorations, and coastal
              estates across Victoria.
            </p>
            <div className="font-mono-hud text-[#171614]">{SITE.registrations}</div>
          </div>
        </div>

        {/* Four Detailed Service Monographs */}
        <div className="divide-y divide-[#171614]/12">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <section
                key={service.code}
                className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                aria-labelledby={`service-${service.code}`}
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
                  data-reveal
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#E7E1D5]">
                    <img
                      src={asset(service.image)}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <span className="absolute top-4 left-4 font-mono-hud px-2.5 py-1 rounded-[4px] bg-[#111210]/82 text-[#F4F0E8] backdrop-blur-sm">
                      SERVICE {service.code}
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-[0.75rem] text-[#5C5851]">
                    Featured: {service.featuredProject}
                  </p>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-1' : ''}`}
                  data-reveal
                  style={{ ['--i' as string]: 1 }}
                >
                  <div>
                    <p className="font-mono-hud text-[#9A7442] mb-2.5">{service.eyebrow}</p>
                    <h2
                      id={`service-${service.code}`}
                      className="text-[2rem] md:text-[2.5rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#171614]"
                    >
                      {service.title}
                    </h2>
                    <div className="mt-3 flex items-center gap-2 font-mono-hud text-[#5C5851]">
                      <MapPin className="w-3.5 h-3.5 text-[#9A7442] shrink-0" />
                      <span>{service.suburbs}</span>
                    </div>
                  </div>

                  <p className="text-[1rem] leading-[1.65] text-[#3F3C37] max-w-[54ch]">
                    {service.summary}
                  </p>

                  <ul className="space-y-2.5 pt-2 border-t border-[#171614]/10">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.9375rem] text-[#171614] leading-snug"
                      >
                        <Check className="w-4 h-4 text-[#9A7442] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.title)}
                      className="btn-pill btn-pill-dark"
                    >
                      <span>Discuss {service.title.toLowerCase()}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Architect Collaboration & Closing Consultation Banner */}
        <section className="mt-8 rounded-[12px] bg-[#111210] text-[#F4F0E8] p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-hud text-[#C8A46E]">For Homeowners &amp; Architects</p>
            <h2 className="display-section text-[#F4F0E8]">
              Ready to price your plans, or <em className="font-editorial text-[#C8A46E]">explore</em>{' '}
              your site?
            </h2>
            <p className="text-[1rem] leading-[1.6] text-[#A39D93] max-w-[52ch]">
              We build regularly with {PHILOSOPHY.architects.slice(0, 4).join(', ')} and Melbourne’s
              finest residential practices. Reach out directly to speak with Laurie Anderson or
              Gerard Tierney.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
            <button
              type="button"
              onClick={() => onEnquireService('Private Consultation')}
              className="btn-pill btn-pill-light"
            >
              <span>Arrange a private consultation</span>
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
