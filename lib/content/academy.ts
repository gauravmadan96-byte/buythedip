/**
 * Buuy The Dip Academy: EDIT THIS FILE with real details.
 *
 * Everything the academy pages show comes from here. Rules:
 *  - Fields left as `null` render as "Ask us", never an invented value.
 *  - Testimonials, photos and videos marked `placeholder: true` render as
 *    clearly labelled empty slots. Replace them with real student words,
 *    real photos and real YouTube links; never invent a testimonial.
 *  - SEBI: no promised returns, profit screenshots or "guaranteed" claims.
 *    Testimonials should describe what a student learned, not money made.
 */

export const mentor = {
  name: 'Ritesh Kumar',
  shortName: 'Ritesh sir',
  role: 'Founder & Mentor',
  // Put the real photo at /public/images/ritesh.jpg (portrait, ≥ 900px tall) and set this path.
  photo: '/images/ritesh.jpg' as string | null,
  credentials: [
    { value: 'NISM XV', label: 'Research Analyst certified' },
    { value: '10+ yrs', label: 'Trading experience' },
    { value: '1000+', label: 'Students trained' },
  ],
  bio: [
    'Ritesh Kumar has spent more than ten years in the stock market, including four years in the brokerage industry. That journey showed him what separates those who last from those who quit: a tested process, respect for risk and discipline.',
    'He founded Buuy The Dip to teach exactly that. A NISM Series XV certified Research Analyst, he has trained 1000+ students, from complete beginners to working professionals and existing traders.',
  ],
  vision: 'Develop exceptional traders and investors who think independently, respect risk and approach markets with discipline.',
  certificates: ['NISM Series XV: Research Analyst'] as string[],
};

export type Program = {
  slug: string;
  name: string;
  tagline: string;
  forWho: string;
  flagship?: boolean;
  duration: string | null;
  mode: string | null; // e.g. 'Offline at our centre + live online sessions'
  batchTimings: string | null;
  language: string | null;
  fee: string | null; // e.g. '₹24,999 (incl. GST)'
  nextBatch: string | null;
  outcomes: string[];
};

export const programs: Program[] = [
  {
    slug: 'trading-investing-programme',
    name: 'Four-Month Trading & Investing Programme',
    tagline: 'The art of trading. The science of investing. Develop the knowledge, skills and discipline to navigate financial markets independently.',
    forWho: 'Beginners, working professionals, business owners, and existing traders and investors who want independent research skills.',
    flagship: true,
    duration: '4 months',
    mode: 'Classroom + practical mentorship',
    batchTimings: null,
    language: null,
    fee: null, // never shown on the website
    nextBatch: null,
    outcomes: [
      'Research businesses, read financial statements and judge valuations',
      'Build and test your own intraday and swing trading rules',
      'Size positions and manage capital, leverage and drawdowns',
      'Recognise behavioural biases and journal every decision',
      'Understand futures, options and the option chain',
      'Leave with a personal trading playbook',
    ],
  },
];

/** Programme at a glance (from the brochure). */
export const programStats = [
  { value: '4', label: 'Months of structured learning' },
  { value: '24', label: 'In-person live classes' },
  { value: '5', label: 'Core curriculum modules' },
  { value: '9–9', label: 'Live Trading Area, AM to PM' },
];

/** The four-month journey: two phases, four months, in order. */
export const journey = {
  start: 'Orientation · Welcome kit · Two books',
  end: 'Final assessment · Certification on qualifying · Continued mentorship',
  phases: [
    {
      name: 'Phase 1: Classroom education',
      months: [
        { n: 1, title: 'Understand', desc: 'Market foundations, risk, psychology and investing.' },
        { n: 2, title: 'Develop', desc: 'Technical analysis, strategies, derivatives and backtesting.' },
      ],
    },
    {
      name: 'Phase 2: Practical mentorship',
      months: [
        { n: 3, title: 'Apply', desc: 'Market observation, simulation, journal and faculty guidance.' },
        { n: 4, title: 'Refine', desc: 'Trade reviews, strategy refinement and your personal playbook.' },
      ],
    },
  ],
};

/** Curriculum tabs: groups of the modules below, in order. */
export const curriculumTracks = [
  { label: 'Foundations & investing', modules: [0, 1] },
  { label: 'Technical analysis', modules: [2] },
  { label: 'Futures & options', modules: [3] },
  { label: 'Advanced analysis', modules: [4] },
];

/** Five core modules, 24 sessions (from the brochure). */
export const modules = [
  {
    title: 'Stock market foundations',
    desc: 'Market mechanics, trading behaviour and the principles of capital protection.',
    topics: ['Comprehending the stock market & dispelling myths', 'The roadmap to becoming a systematic trader', 'Capital & risk management', 'Indian stock market ecosystem & trading terminal', 'Trading psychology & trading styles'],
  },
  {
    title: 'Fundamental analysis & investing',
    desc: 'Research businesses, interpret financial statements and evaluate investment opportunities.',
    topics: ['Foundations of fundamental analysis & investing', 'Qualitative fundamental analysis', 'Quantitative fundamental analysis', 'Stock evaluation, valuation & AI research'],
  },
  {
    title: 'Technical analysis & trading systems',
    desc: 'Market structure, patterns, indicators and building strategies you have tested.',
    topics: ['Technical analysis & market structure', 'Candlestick & chart patterns', 'Technical indicators & confluence', 'Intraday trading & strategy development', 'Swing trading & strategy development', 'Backtesting & forward testing'],
  },
  {
    title: 'Futures & options',
    desc: 'Derivatives from the ground up, with hedging and advanced strategies.',
    topics: ['Introduction to derivatives & futures', 'Options fundamentals & option chain', 'Option Greeks & volatility', 'Option buying & selling', 'Hedging & advanced options strategies'],
  },
  {
    title: 'Advanced market analysis',
    desc: 'Global markets, market cycles and building your complete trading plan.',
    topics: ['Global markets, macroeconomics & economic calendar', 'Market cycle theory & Wyckoff method', 'Advanced market analysis & Elliott Wave', 'Building a complete trading plan', 'Supplementary masterclass: funding & arbitrage concepts'],
  },
];

/** What's included in the program (from the brochure). */
export const highlights = [
  { icon: 'classroom', title: 'Classroom live', desc: '24 in-person live classes over two months, with notes after every class.', points: ['Recording replays for revision', 'Real-time doubt solving'] },
  { icon: 'pulse', title: 'Live Trading Area', desc: 'A dedicated space from 9 AM to 9 PM during your practical phase.', points: ['Market prep, analysis and review', 'No real money needed to practise'] },
  { icon: 'chat', title: 'Lifetime mentorship', desc: 'Doubt-solving, trade reviews and guidance that continue after the course.', points: ['Trading & investing library', 'Special learning events'] },
  { icon: 'journal', title: 'Tools & certification', desc: 'Journal, risk sheet, backtesting workbook, two books and a welcome kit.', points: ['Academy certification on qualifying', 'Merit scholarship for the top student'] },
] as const;

/** Admissions desk details shown in the contact block. */
export const admissions = {
  hours: null as string | null, // e.g. 'Mon–Sat, 10 AM – 7 PM'
  email: null as string | null,
  phone: '+91 87890 80967' as string | null,
};

export const personas: { title: string; desc: string; message: string }[] = [
  { title: 'Never traded before', desc: 'You opened a demat account but don’t know where to start, and you don’t want to learn by losing money.', message: 'Hi, I am a complete beginner and want to learn trading the right way.' },
  { title: 'Trading, but inconsistent', desc: 'You’ve made some trades, but wins and losses feel random. You want a process you can repeat.', message: 'Hi, I already trade but my results are inconsistent. I want to learn a proper process.' },
  { title: 'Working professionals', desc: 'You want to manage your own investments and trade part-time with clear rules, not screen-watching all day.', message: 'Hi, I am a working professional and want to learn part-time trading and investing.' },
  { title: 'Students & graduates', desc: 'You want to understand markets properly early on, and build skills that last a lifetime.', message: 'Hi, I am a student and want to learn the stock market properly.' },
];

/** How we compare with the ways most people try to learn. */
export const comparison = {
  columns: ['Buuy The Dip programme', 'Tip groups / Telegram', 'Self-learning on YouTube'],
  rows: [
    { label: 'Teaches you to analyse on your own', values: [true, false, 'Partly'] },
    { label: 'Structured syllabus in the right order', values: [true, false, false] },
    { label: 'Risk management at the centre', values: [true, false, 'Rarely'] },
    { label: 'Mentor reviews your trades', values: [true, false, false] },
    { label: 'Live-market practice', values: [true, false, false] },
    { label: 'No buy/sell calls or tips', values: [true, false, 'Varies'] },
  ] as { label: string; values: (boolean | string)[] }[],
};

/** Admission process: a real sequence (from the brochure). */
export const admissionSteps = [
  { title: 'Book counselling', desc: 'Book your free counselling session and discuss your goals.' },
  { title: 'Experience two classes', desc: 'Attend two live classes and meet your mentor.' },
  { title: 'Confirm admission', desc: 'Choose to continue and pick your batch.' },
  { title: 'Begin learning', desc: 'Get your welcome kit and join your batch.' },
];

export const philosophy = [
  {
    title: 'Process over predictions',
    desc: 'Nobody knows what the market will do tomorrow. We teach a repeatable process, not forecasts.',
  },
  {
    title: 'Risk first, returns later',
    desc: 'Every trade starts with how much you can lose. Protecting capital is what keeps you in the game.',
  },
  {
    title: 'Independence, not tips',
    desc: 'We never give buy or sell calls. The goal is a student who can analyse and decide without us.',
  },
  {
    title: 'Practice on real markets',
    desc: 'Concepts are learned on live charts and real company numbers, not slides alone.',
  },
  {
    title: 'Discipline is a skill',
    desc: 'Journals, reviews and routines turn good intentions into consistent behaviour.',
  },
];

export const whyUs = [
  { title: 'A mentor, not a video library', desc: 'Ask questions in class and get your own analysis reviewed by Ritesh sir.' },
  { title: 'Structured from day one', desc: 'Six modules in a fixed order, so you always know what to learn next.' },
  { title: 'Classroom and live market', desc: 'Learn at our centre and practise on live charts during market hours.' },
  { title: 'Support after the course', desc: 'Keep using our free analysis tools and stay in touch with your batch.' },
];

export const centre = {
  address: "Lambodra's Hi Street, 5th Floor, Saraidhela Main Road, Dhanbad, Jharkhand 826007 (opposite Govinda Sweets)" as string | null,
  locality: 'Saraidhela, Dhanbad',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Lambodra%27s+Hi+Street+Saraidhela+Dhanbad' as string | null,
  // Put real photos in /public/images/centre/ and list them here.
  photos: [
    { src: null as string | null, alt: 'Classroom at the Buuy The Dip academy', placeholder: true },
    { src: null as string | null, alt: 'Ritesh sir explaining a live chart to a batch', placeholder: true },
    { src: null as string | null, alt: 'Students in the Live Trading Area', placeholder: true },
    { src: null as string | null, alt: 'Batch photo after course completion', placeholder: true },
  ],
};

export type Video = {
  title: string;
  desc?: string;
  /** Instagram reel ID: the part after /reel/ in the link. */
  instagramId?: string | null;
  /** YouTube video ID: the part after v= in the link. */
  youtubeId?: string | null;
  placeholder?: boolean;
};

/** Hero "watch" video. For a silent background video, add the MP4 at /public/videos/hero.mp4 and set `file`. */
export const heroVideo = {
  title: 'Ritesh sir in action',
  instagramId: 'DZKfTNbBqRn' as string | null,
  file: null as string | null, // e.g. '/videos/hero.mp4'
};

export const videos: Video[] = [
  { title: 'Ritesh sir in action', desc: 'A look at how we teach: calm, structured and focused on process.', instagramId: 'DZKfTNbBqRn' },
  { title: 'Student review', desc: 'A student on what changed in their approach to the market after the program.', instagramId: 'DcIlmXchugs' },
];

export type Testimonial = { name: string; city: string; role?: string; quote: string; photo?: string; placeholder?: boolean };

/** Real student testimonials only, with their permission. */
export const testimonials: Testimonial[] = [
  { name: 'Student name', city: 'City', role: 'Batch / profession', quote: 'Your student’s words go here: what they learned and how their approach to the market changed.', placeholder: true },
  { name: 'Student name', city: 'City', role: 'Batch / profession', quote: 'Your student’s words go here: what they learned and how their approach to the market changed.', placeholder: true },
  { name: 'Student name', city: 'City', role: 'Batch / profession', quote: 'Your student’s words go here: what they learned and how their approach to the market changed.', placeholder: true },
];

export const brochure = {
  // Put the real PDF at /public/brochure.pdf and set this to '/brochure.pdf'.
  // Until then, /api/brochure generates one from the details in this file.
  file: null as string | null,
};

export const academyFaqs = [
  { q: 'Do I need prior market knowledge?', a: 'No. We begin with fundamentals and progress to advanced concepts.' },
  { q: 'Is it suitable for working professionals?', a: 'Yes. Choose an available batch; extended practical access in the Live Trading Area offers flexibility.' },
  { q: 'Will I learn both trading and investing?', a: 'Yes: fundamental analysis, technical analysis, intraday, swing and derivatives.' },
  { q: 'Do I need trading capital?', a: 'No. You can learn and practise using simulations. No real-money trading is required.' },
  { q: 'What if I miss a class?', a: 'Notes after every class and scheduled recording replays support revision.' },
  { q: 'Do you give stock tips or buy/sell calls?', a: 'No. No tips, no calls. We teach you to research and decide on your own.' },
  { q: 'Are trading profits guaranteed?', a: 'No. Financial markets involve risk; the programme is educational. Outcomes depend on participation, practice and application.' },
];

/** Program overview cards. */
export const overview = [
  {
    label: 'Learn',
    title: 'Classroom mentorship',
    desc: 'Small-batch classes at our centre where every concept is taught step by step and practised on live charts.',
    points: ['24 live classes, 5 core modules', 'Live-market practice sessions', 'Questions answered in class'],
    art: 'classroom',
  },
  {
    label: 'Practise',
    title: 'Trade reviews with Ritesh sir',
    desc: 'Your journal, entries, exits and position sizes reviewed by a mentor, so mistakes are caught early.',
    points: ['Personal feedback on your trades', 'Weekly review sessions', 'Discipline built through routine'],
    art: 'review',
  },
  {
    label: 'Own it',
    title: 'Your written trading plan',
    desc: 'Leave with rules you wrote and tested yourself: what to trade, when to enter, when to exit, how much to risk.',
    points: ['Back-tested entry and exit rules', 'Position sizing you can repeat', 'A checklist for every trade'],
    art: 'plan',
  },
];

/** The trader's edge: outcomes a student leaves with. */
export const edge = [
  { title: 'Framework-driven decisions', desc: 'Every trade follows your written rules, not a hunch or a forwarded tip.' },
  { title: 'Knowing when to stay out', desc: 'Recognise the setups to skip. Not trading is also a decision.' },
  { title: 'Risk-first planning', desc: 'Your maximum loss is decided before you enter, every time.' },
  { title: 'Reading the market yourself', desc: 'Charts and company numbers make sense without anyone explaining them.' },
  { title: 'A routine that sticks', desc: 'Journaling and reviews turn good habits into consistent behaviour.' },
];
