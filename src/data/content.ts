export type ProjectCategory = 'Custom Homes' | 'Renovations & Extensions' | 'Mornington Peninsula';

export interface Project {
  id: string;
  code: string;
  title: string;
  suburb: string;
  region: 'Inner Melbourne' | 'Mornington Peninsula';
  category: ProjectCategory;
  tags: ProjectCategory[];
  architect: string;
  scope: string;
  summary: string;
  highlights: string[];
  award?: string;
  coverImage: string;
  gallery: string[];
  reelFeatured?: boolean;
}

export interface ProcessStage {
  number: string;
  code: string;
  title: string;
  subtitle: string;
  body: string;
  metric: string;
  image: string;
  imageCaption: string;
}

export interface AwardItem {
  year: number;
  status: 'Winner' | 'Finalist' | 'Nominee';
  body: string;
  title: string;
  project?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  project: string;
  location: string;
}

export interface TeamMember {
  name: string;
  role: string;
  tenure: string;
  bio: string;
}

export const SITE = {
  brand: 'Anderson Homes',
  legalName: 'Anderson Homes Pty Ltd',
  registrations: 'CDBU 50536 · DBU 18312',
  coordinates: '37.8199° S, 145.0018° E',
  address: 'Suite 411, 91 Murphy Street, Richmond VIC 3121',
  phoneOffice: '03 9873 4044',
  phoneOfficeHref: 'tel:0398734044',
  phoneMobile: '0418 381 872',
  phoneMobileHref: 'tel:0418381872',
  emailPrimary: 'laurie@andersonhomes.com.au',
  emailEnquiry: 'enquiry@andersonhomes.com.au',
  instagram: 'https://www.instagram.com/andersonhomes_au/',
  facebook: 'https://www.facebook.com/AndersonHomesPtyLtd',
  linkedin: 'https://www.linkedin.com/in/anderson-homes-9a388751/',
};

export const HERO = {
  eyebrow: 'Melbourne & Mornington Peninsula · Est. 25+ Years',
  headlineLead: 'Architectural homes',
  headlineAccent: 'crafted',
  headlineTail: 'to endure.',
  subcopy:
    'Bespoke custom residences and complex heritage renovations delivered alongside Melbourne’s most acclaimed architects and interior designers.',
  primaryCta: 'Explore selected residences',
  secondaryCta: 'Arrange a private consultation',
  heroImage: '/media/cape-schanck-01.jpg',
  heroCaption: 'Cape Schanck Coastal Residence — Mornington Peninsula',
};

export const PHILOSOPHY = {
  eyebrow: 'The Practice',
  headlineLead: 'Precision on site, clarity',
  headlineAccent: 'before',
  headlineTail: 'ground breaks.',
  quote:
    'We have established a reputation for designing, building and renovating beautiful, stylish and functional homes and always exceeding our clients’ expectations.',
  quoteAuthor: 'Laurie Anderson — Managing Director',
  body: [
    'Anderson Homes specialises in the construction of high-end, architecturally unique homes across Melbourne’s inner eastern suburbs and the Mornington Peninsula. With over 25 years in the industry and more than 100 bespoke residences completed, our team is known for disciplined craftsmanship and calm, transparent delivery.',
    'We engage early with clients, architects, and consultants during the planning phase — refining structural complexity and protecting cost efficiencies without ever compromising the architectural vision.',
  ],
  stats: [
    { value: '25+', label: 'Years building in Victoria' },
    { value: '100+', label: 'Bespoke residences delivered' },
    { value: '16+', label: 'HIA & Master Builders honours' },
    { value: '100%', label: 'Pre-agreed variation transparency' },
  ],
  architects: [
    'Robert Simeoni',
    'Stephan Kosa Architects',
    'Stephen Akehurst & Associates',
    'Peter Barton Architects',
    'Paul Delany Architects',
    'tenfiftyfive Architecture',
    'level-ak / Nadine Samaha',
  ],
  serviceAreas: {
    melbourne: ['Kew', 'Toorak', 'Hawthorn', 'Camberwell', 'Glen Iris', 'Armadale', 'Canterbury', 'St Kilda'],
    peninsula: ['Flinders', 'Cape Schanck', 'Portsea', 'Sorrento', 'McCrae', 'Mornington'],
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'kew-residence',
    code: '01',
    title: 'Hillcrest Residence',
    suburb: 'Kew',
    region: 'Inner Melbourne',
    category: 'Custom Homes',
    tags: ['Custom Homes'],
    architect: 'Custom Architectural Specification',
    scope: 'Three-Level Luxury Custom Residence',
    summary:
      'A landmark three-level slate-roofed residence integrating a concealed lift-up driveway to a six-car basement turntable garage, internal lift, six-metre entry gallery, and an award-winning New York marble kitchen.',
    highlights: [
      'New York marble kitchen fitted with Wolf, Sub-Zero & Gaggenau',
      'Lift-up driveway to 6+ car subterranean garage with turntable',
      'Indoor cinema, bar, golf simulator, gym, sauna & underwater pool window',
      'Self-cleaning heated lap pool and integrated spa',
    ],
    award: 'Winner — 2017 Master Builders Best Kitchen Over $40k & HIA Finalist Custom Home $2M+',
    coverImage: '/media/kew-hero.jpg',
    gallery: ['/media/kew-hero.jpg', '/media/kew-02.jpg', '/media/kew-03.jpg', '/media/kew-04.jpg'],
    reelFeatured: true,
  },
  {
    id: 'flinders-federation',
    code: '02',
    title: 'Meakins Road Farmhouse',
    suburb: 'Flinders',
    region: 'Mornington Peninsula',
    category: 'Mornington Peninsula',
    tags: ['Renovations & Extensions', 'Mornington Peninsula'],
    architect: 'Robert Simeoni',
    scope: 'Five-Acre Federation Transformation & Wing Addition',
    summary:
      'An exacting architectural transformation of a five-acre Federation farmhouse on the Mornington Peninsula — adding a north-west kitchen and living pavilion, private library, and roof-space master suite overlooking the Southern Ocean.',
    highlights: [
      'Collaboration with Robert Simeoni across five coastal acres',
      'New north-west pavilion framing rural pastures and Southern Ocean views',
      'Roof-space master retreat, private library & five bedrooms',
      'Winner of HIA Eastern Victoria Bathroom of the Year 2020',
    ],
    award: 'Winner — 2020 HIA Bathroom of the Year & Renovated Bathroom',
    coverImage: '/media/flinders-fed-02.jpg',
    gallery: ['/media/flinders-fed-02.jpg', '/media/flinders-fed-01.jpg', '/media/flinders-fed-03.jpg'],
    reelFeatured: true,
  },
  {
    id: 'cape-schanck-coastal',
    code: '03',
    title: 'Gunnamatta Ridge House',
    suburb: 'Cape Schanck',
    region: 'Mornington Peninsula',
    category: 'Mornington Peninsula',
    tags: ['Renovations & Extensions', 'Mornington Peninsula'],
    architect: 'Coastal Architectural Renovation',
    scope: 'Elevated Peninsula Residence & Resort Pool',
    summary:
      'Perched high above Gunnamatta Beach, transforming a 1980s coastal residence with expansive floor-to-ceiling glazing framing Arthurs Seat and Port Phillip Bay, anchored by a Pepperino Grigio stone kitchen and wrap-around timber deck.',
    highlights: [
      'Uninterrupted views across Arthurs Seat and Port Phillip Bay',
      'Pepperino Grigio natural stone kitchen and bespoke joinery',
      'Wrap-around hardwood entertainment deck and resort-style pool',
      'Marine-grade external detailing engineered for Bass Strait exposure',
    ],
    coverImage: '/media/cape-schanck-01.jpg',
    gallery: ['/media/cape-schanck-01.jpg', '/media/cape-schanck-02.jpg', '/media/cape-schanck-03.jpg'],
    reelFeatured: true,
  },
  {
    id: 'toorak-restoration',
    code: '04',
    title: 'Montalto Avenue Residence',
    suburb: 'Toorak',
    region: 'Inner Melbourne',
    category: 'Renovations & Extensions',
    tags: ['Renovations & Extensions'],
    architect: 'Stephen Akehurst & Associates',
    scope: '1920s Heritage Restoration & Luxury Interior',
    summary:
      'A meticulous restoration of a 1920s residence moments from Toorak Village, pairing faithful period facade craftsmanship with imported European finishes and seamless one-touch home automation.',
    highlights: [
      'Faithful 1920s exterior period detailing and stonework',
      'Imported designer stone, bespoke cabinetry, and tailored lighting',
      'Extreme Sound & Vision one-touch whole-home automation',
      'Delivered in close partnership with Stephen Akehurst & Associates',
    ],
    coverImage: '/media/toorak-01.jpg',
    gallery: ['/media/toorak-01.jpg', '/media/toorak-02.jpg', '/media/toorak-03.jpg'],
    reelFeatured: true,
  },
  {
    id: 'glen-iris-custom',
    code: '05',
    title: 'Audrey Crescent Residence',
    suburb: 'Glen Iris',
    region: 'Inner Melbourne',
    category: 'Custom Homes',
    tags: ['Custom Homes'],
    architect: 'Stephan Kosa Architects',
    scope: 'Light-Filled Bespoke Family Residence',
    summary:
      'An award-calibre, light-filled bespoke custom home shaped from early planning through completion in close three-way collaboration between client, architect, and Anderson Homes.',
    highlights: [
      'Early pre-construction collaboration with Stephan Kosa Architects',
      'Clean contemporary elevation with balanced indoor-outdoor living',
      'Delivered on schedule with zero-friction weekly client walkthroughs',
      'Custom architectural glazing and natural timber warmth throughout',
    ],
    coverImage: '/media/glen-iris-01.jpg',
    gallery: ['/media/glen-iris-01.jpg', '/media/glen-iris-02.jpg', '/media/glen-iris-03.jpg'],
    reelFeatured: true,
  },
  {
    id: 'hawthorn-grace-park',
    code: '06',
    title: 'Grace Park Heritage Residence',
    suburb: 'Hawthorn',
    region: 'Inner Melbourne',
    category: 'Renovations & Extensions',
    tags: ['Renovations & Extensions'],
    architect: 'Peter Barton Architects',
    scope: 'Victorian Heritage Overlay Renovation & Extension',
    summary:
      'Behind a protected Victorian facade in Hawthorn’s Grace Park Estate, the residence expands outwards and upwards into a sun-drenched, north-facing contemporary family pavilion.',
    highlights: [
      'Sensitive navigation of strict Hawthorn heritage overlay guidelines',
      'Seamless architectural transition from Victorian front rooms to modern wing',
      'North-facing living pavilion opening directly onto landscaped courtyard',
      '2020 HIA-CSR Finalist — Renovation/Addition & New Kitchen',
    ],
    award: 'Finalist — 2020 HIA-CSR Victorian Renovation & Kitchen Awards',
    coverImage: '/media/hawthorn-01.jpg',
    gallery: ['/media/hawthorn-01.jpg', '/media/hawthorn-02.jpg'],
    reelFeatured: true,
  },
  {
    id: 'flinders-beach-house',
    code: '07',
    title: 'St Anns Road Beach House',
    suburb: 'Flinders',
    region: 'Mornington Peninsula',
    category: 'Mornington Peninsula',
    tags: ['Custom Homes', 'Mornington Peninsula'],
    architect: 'Anderson Homes Design & Build',
    scope: 'Bespoke Coastal Residence',
    summary:
      'Designed and built by Anderson Homes in the heart of Flinders, bringing together Italian porcelain tiles, suspended sculptural fireplaces, operable alfresco roofs, and coastal gardens.',
    highlights: [
      'Complete organic design-and-build delivery by Anderson Homes',
      'Suspended sculptural fireplace and Italian stone finishes',
      'Operable louvered outdoor entertaining pavilion',
      'Tailored coastal landscaping designed for year-round retreats',
    ],
    coverImage: '/media/flinders-custom-01.jpg',
    gallery: ['/media/flinders-custom-01.jpg', '/media/flinders-custom-02.jpg', '/media/flinders-custom-03.jpg'],
  },
  {
    id: 'berwick-estate',
    code: '08',
    title: 'Beaumont Estate Residence',
    suburb: 'Berwick',
    region: 'Inner Melbourne',
    category: 'Custom Homes',
    tags: ['Custom Homes'],
    architect: 'Stephan Kosa Architects',
    scope: '750m² Multi-Level Estate Residence',
    summary:
      'An expansive 750m² multi-level residence constructed in under twelve months, uniting soaring cathedral ceilings, private parents’ and children’s wings, and a poolside entertainment pavilion.',
    highlights: [
      '750m² architectural footprint delivered in under 12 months',
      'Cathedral ceilings with zoned parents’ and children’s wings',
      'Poolside wet bar, outbuildings, and extensive estate landscaping',
      'Integrated $100k+ lighting, climate, and AV automation suite',
    ],
    award: 'Finalist — 2015 HIA Victoria New Kitchen Awards',
    coverImage: '/media/berwick-01.jpg',
    gallery: ['/media/berwick-01.jpg', '/media/berwick-02.jpg'],
  },
  {
    id: 'stkilda-townhouse',
    code: '09',
    title: 'Loch Street Townhouse',
    suburb: 'St Kilda',
    region: 'Inner Melbourne',
    category: 'Renovations & Extensions',
    tags: ['Renovations & Extensions'],
    architect: 'Paul Delany Architects',
    scope: '1890s Residence Two-Level Rear Transformation',
    summary:
      'Retaining only the original front two rooms of an 1890s St Kilda townhouse, a bold two-level zinc-clad rear addition introduces a subterranean cellar, lap pool, terrace, and bespoke butler’s pantry.',
    highlights: [
      'Architectural zinc cladding paired with custom aluminium screening',
      'Subterranean wine cellar and architect-designed kitchen & pantry',
      'Compact inner-urban site engineering with integrated pool & terrace',
      'Precision heritage retention at the streetscape',
    ],
    coverImage: '/media/stkilda-01.jpg',
    gallery: ['/media/stkilda-01.jpg', '/media/stkilda-02.jpg'],
  },
  {
    id: 'camberwell-bungalow',
    code: '10',
    title: 'Camberwell Split-Level Residence',
    suburb: 'Camberwell',
    region: 'Inner Melbourne',
    category: 'Custom Homes',
    tags: ['Custom Homes'],
    architect: 'Stephan Kosa Architects',
    scope: 'Contemporary Californian Bungalow Rebuild',
    summary:
      'A turnkey knock-down rebuild on a dual-sloping Camberwell block, resolving site topography through engineered retaining walls, split-level living zones, and a pool-overlooking architectural picture window.',
    highlights: [
      'Split-level ground plane tailored to a dual-sloping Camberwell block',
      'Engineered oak timber flooring and architectural steel framing',
      'Frameless feature glazing connecting living spaces to the pool',
      'Turnkey knock-down rebuild managed end to end',
    ],
    coverImage: '/media/camberwell-01.jpg',
    gallery: ['/media/camberwell-01.jpg'],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    code: 'PHASE 01 · PRE-CONSTRUCTION',
    title: 'Early Collaboration & Feasibility',
    subtitle: 'Bring us in with your architect — or before you have plans.',
    body: 'Whether you arrive with completed architectural drawings or an early vision for your site, we work alongside you and your architect during planning to resolve structural complexity, site slope, heritage overlays, and buildability from day one.',
    metric: 'Value engineering without visual compromise',
    image: '/media/kew-02.jpg',
    imageCaption: 'Hillcrest Residence, Kew — Engineered lift-up driveway & 6-car subterranean basement',
  },
  {
    number: '02',
    code: 'PHASE 02 · COSTING & CONTRACT',
    title: 'Transparent Itemised Quotation',
    subtitle: 'Clarity on every dollar before a single trade steps on site.',
    body: 'Led by senior estimator Gerard Tierney with 30+ years in the craft, every quotation is detailed line by line to match your brief. Any potential cost variation is always discussed and approved prior to work commencing.',
    metric: 'Zero surprise variations',
    image: '/media/cape-schanck-02.jpg',
    imageCaption: 'Gunnamatta Ridge, Cape Schanck — Marine-grade architectural cladding & stone plinth',
  },
  {
    number: '03',
    code: 'PHASE 03 · MASTER CONSTRUCTION',
    title: 'Weekly Site Walkthroughs & Craft',
    subtitle: 'Direct access to Laurie Anderson and our senior site leadership.',
    body: 'Our long-standing tradespeople are respected across Melbourne for clean sites, quiet professionalism, and obsessive detailing. Weekly scheduled progress meetings with you and your architect keep momentum sharp and timelines honoured.',
    metric: 'Weekly client & architect site reviews',
    image: '/media/kew-04.jpg',
    imageCaption: 'Hillcrest Residence, Kew — Double-height herringbone oak foyer & custom joinery',
  },
  {
    number: '04',
    code: 'PHASE 04 · HANDOVER & BEYOND',
    title: 'Delivered On Time, Built for Decades',
    subtitle: 'A home that still feels brand new years after move-in.',
    body: 'From intricate marble joinery to coastal marine-grade facades, we hand over your home thoroughly commissioned, on schedule, and supported by a family-led Melbourne builder whose name stands on every build.',
    metric: 'Registered CDBU 50536 · DBU 18312',
    image: '/media/flinders-fed-03.jpg',
    imageCaption: 'Meakins Road, Flinders — Five-acre Federation transformation with Robert Simeoni',
  },
];

export const AWARDS: AwardItem[] = [
  {
    year: 2021,
    status: 'Winner',
    body: 'HIA Victoria',
    title: 'New Kitchen $50,001 – $80,000',
  },
  {
    year: 2021,
    status: 'Finalist',
    body: 'HIA Victoria',
    title: 'Victorian Renovation / Addition Project $2.5M – $5M',
  },
  {
    year: 2021,
    status: 'Nominee',
    body: 'Master Builders Victoria',
    title: 'Excellence in Housing Awards',
  },
  {
    year: 2020,
    status: 'Winner',
    body: 'HIA Eastern Victoria',
    title: 'Bathroom of the Year',
    project: 'Flinders Federation Residence',
  },
  {
    year: 2020,
    status: 'Winner',
    body: 'HIA Victoria',
    title: 'Renovation / Addition Project $1M – $1.5M',
  },
  {
    year: 2020,
    status: 'Winner',
    body: 'HIA Eastern Victoria',
    title: 'Renovated Bathroom $30,000 – $50,000',
    project: 'Flinders Federation Residence',
  },
  {
    year: 2020,
    status: 'Finalist',
    body: 'HIA-CSR Victoria',
    title: 'Renovation / Addition & New Kitchen Awards',
    project: 'Hawthorn Residence',
  },
  {
    year: 2019,
    status: 'Winner',
    body: 'Master Builders Australia',
    title: 'National Best Renovation & Addition $750k – $1M',
  },
  {
    year: 2019,
    status: 'Winner',
    body: 'Master Builders Victoria',
    title: 'Best Renovation & Addition $750k – $1M',
  },
  {
    year: 2019,
    status: 'Winner',
    body: 'Master Builders Victoria',
    title: 'Young Master Builder of the Year',
  },
  {
    year: 2017,
    status: 'Winner',
    body: 'Master Builders Victoria',
    title: 'Best Kitchen Over $40,000',
    project: 'Kew Residence',
  },
  {
    year: 2017,
    status: 'Winner',
    body: 'Master Builders Victoria',
    title: 'Best Kitchen Under $40,000',
    project: 'Hawthorn Residence',
  },
  {
    year: 2017,
    status: 'Finalist',
    body: 'HIA Victoria',
    title: 'Custom Built Home Over $2 Million',
    project: 'Kew Residence',
  },
  {
    year: 2017,
    status: 'Finalist',
    body: 'HIA Victoria',
    title: 'Renovation & Addition Project $1M – $1.5M',
    project: 'Canterbury Residence',
  },
  {
    year: 2015,
    status: 'Finalist',
    body: 'HIA Victoria',
    title: 'New Kitchen $30,001 – $50,000',
    project: 'Berwick Residence',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'peter-camilla',
    quote:
      'Laurie and his team brought us a significant amount of confidence from day one when they worked with us and the architect to ensure we were getting maximum value for money. His team always turned up on time and ready to go, and their combination of speed and high attention to detail was above and beyond our expectations. Any potential cost overruns were discussed with us prior to any work beginning.',
    author: 'Peter & Camilla',
    project: 'Federation Farmhouse Transformation',
    location: 'Flinders, Mornington Peninsula',
  },
  {
    id: 'nat-mcdonald',
    quote:
      'Right from the beginning we felt comfortable that Laurie Anderson and his team understood our brief. Together with Stephan Kosa Architects they nurtured our ideas and collaborated to build our dream home. Their professionalism and communication skills were outstanding, and having the project completed right on schedule was an added thrill.',
    author: 'Nat McDonald',
    project: 'Bespoke Custom Residence',
    location: 'Glen Iris, Melbourne',
  },
  {
    id: 'meredith-craig',
    quote:
      'Laurie and Gerard from Anderson Homes were fantastic to deal with. Our renovation was completed on time and to a high standard. We met on a weekly basis, they always came well prepared, and we always felt we as a client were front of mind.',
    author: 'Meredith & Craig Kelly',
    project: 'Architectural Extension',
    location: 'Hawthorn, Melbourne',
  },
  {
    id: 'georgia',
    quote:
      'From the day we met the team to the planning of the project they worked closely with us to ensure we were delighted with the build of our brand new beach house. The finished product is absolutely stunning — Laurie and his team had a meticulous eye for detail and no stone was left unturned.',
    author: 'Georgia',
    project: 'Coastal Beach House',
    location: 'Mornington Peninsula',
  },
  {
    id: 'di-campbell',
    quote:
      'Anderson Homes completed our renovation nearly three years ago and it is still as new as ever. They were highly professional, their work was exceptional, and their communication with both us and our architect was seamless.',
    author: 'Di Cambell',
    project: 'Architectural Renovation',
    location: 'Inner East Melbourne',
  },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Laurie Anderson',
    role: 'Managing Director',
    tenure: '30+ Years in Construction',
    bio: 'From subcontract carpentry and commercial construction leadership to guiding over 100 bespoke Melbourne and Peninsula homes, Laurie remains personally hands-on with every client and architect.',
  },
  {
    name: 'Gerard Tierney',
    role: 'Estimator & Contract Administrator',
    tenure: '30+ Years · 10+ with Anderson Homes',
    bio: 'A carpenter and joiner by trade who translates intricate architectural drawings into transparent, itemised build budgets and reliable schedules.',
  },
  {
    name: 'Steve James',
    role: 'Senior Site Foreman',
    tenure: '30+ Years Site Leadership',
    bio: 'A fully qualified builder with three decades running complex residential sites and his own building practice, overseeing daily craft quality and trade coordination.',
  },
  {
    name: 'Liz Bartlett',
    role: 'Office & Finance Manager',
    tenure: '25+ Years Alongside Laurie',
    bio: 'Anchoring project administration, transparent progress claims, and seamless day-to-day operations across every active build.',
  },
  {
    name: 'Charlie Anderson',
    role: 'Carpentry Apprentice',
    tenure: 'Next Generation Craft',
    bio: 'Following in his father’s footsteps full-time since 2019 (Certificate III in Carpentry, Box Hill Institute), continuing Anderson Homes’ family tradition on site.',
  },
];

export const BUDGET_BANDS = [
  '$350k – $550k',
  '$550k – $950k',
  '$950k – $1.5M',
  '$1.5M – $3M',
  '$3M+',
];

export const PROJECT_TYPES = [
  'Custom New Build',
  'Heritage Renovation & Extension',
  'Mornington Peninsula Residence',
  'Knock Down & Rebuild',
  'Pre-Construction Consultation',
];

export const AUDIT_IMPROVEMENTS = [
  {
    issue: 'Animated low-res GIF hero with no editorial headline',
    resolution: 'Full-bleed high-resolution architectural aperture stage with Lenis smooth scroll choreography',
  },
  {
    issue: 'Header navigation wraps onto two rows and collides with dropdowns',
    resolution: 'Single-row architectural header with clean spacing, live phone pill, and responsive mobile drawer',
  },
  {
    issue: 'Broken awards carousel with empty white boxes & unedited Squarespace placeholders',
    resolution: 'Crisp chronological Honours Ledger (2015–2021) with interactive filter and zero broken widgets',
  },
  {
    issue: 'Conflicting duplicate homepages (/ vs /homepage) & misrouted CTAs',
    resolution: 'Unified narrative flow from signature reel → filterable archive → interactive case study monographs → enquiry',
  },
  {
    issue: 'Corporate royal blue + all-Poppins template aesthetic',
    resolution: 'Warm limestone paper (#F2EEE6), deep charcoal ink (#111210), burnished bronze (#9A7442), and Instrument Serif + Plus Jakarta Sans + IBM Plex Mono',
  },
];
