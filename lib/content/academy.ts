/**
 * Buy The Dip Academy: EDIT THIS FILE with real details.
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
  name: 'Ritesh Agarwal',
  shortName: 'Ritesh sir',
  role: 'Founder & Head Mentor',
  // Put the real photo at /public/images/ritesh.jpg (portrait, ≥ 900px tall) and set this path.
  photo: '/images/ritesh.jpg' as string | null,
  credentials: [
    { value: 'NISM', label: 'Certified mentor' },
    { value: '10+ yrs', label: 'Active trading experience' },
    { value: '1000s', label: 'Students trained' },
  ],
  bio: [
    'Ritesh Agarwal has spent more than ten years trading the Indian markets. Over that time he has seen what separates the few who last from the many who quit: not a secret indicator, but a process they follow every single day.',
    'He started Buy The Dip to teach that process. As a NISM-certified mentor he has trained thousands of students, from first-time demat account holders to working professionals who wanted to stop guessing and start trading with a plan.',
  ],
  // Optional: real certificate references to display, e.g. 'NISM Series VIII'. Only real ones.
  certificates: [] as string[],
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
    slug: 'trading-mentorship-program',
    name: 'Trading & Investing Mentorship Program',
    tagline: 'From your first chart to a written trading plan you can follow on your own.',
    forWho: 'Beginners and part-time traders who want a structured path and a mentor to check their work.',
    flagship: true,
    duration: null,
    mode: null,
    batchTimings: null,
    language: null,
    fee: null,
    nextBatch: null,
    outcomes: [
      'Read price action and charts without depending on anyone’s calls',
      'Analyse a company’s business and numbers before you invest',
      'Size every position and place stop-losses before you enter',
      'Build, test and follow your own written trading plan',
      'Keep a trade journal and review it with your mentor',
      'Handle fear, greed and losing streaks with a routine',
    ],
  },
];

/** The learning journey: a real sequence, students move through it in order. */
/** Curriculum tabs: groups of the modules below, in order. */
export const curriculumTracks = [
  { label: 'Foundations', modules: [0] },
  { label: 'Analysis', modules: [1, 2] },
  { label: 'Risk & systems', modules: [3, 4] },
  { label: 'Mentorship', modules: [5] },
];

export const modules = [
  {
    title: 'Market foundations',
    desc: 'How exchanges, brokers, order types and market hours work. Equity, F&O and the risks of each, explained plainly.',
    topics: ['How NSE and BSE work', 'Demat, trading account and brokers', 'Order types: market, limit, stop-loss', 'Equity, futures and options: what each risks', 'Market hours, circuits and settlement'],
  },
  {
    title: 'Price action & technical analysis',
    desc: 'Candlesticks, trend, support and resistance, volume, moving averages, RSI and MACD, practised on live charts.',
    topics: ['Reading candlesticks and chart patterns', 'Trend, support and resistance', 'Volume and price action', 'Moving averages, RSI, MACD, Bollinger Bands', 'Multiple-timeframe analysis'],
  },
  {
    title: 'Fundamental analysis',
    desc: 'Reading financial statements, growth and debt, valuation ratios, and judging whether a business is worth owning.',
    topics: ['Profit & loss, balance sheet, cash flow', 'Growth, margins and debt', 'P/E, P/B, ROE and ROCE', 'Reading annual reports and results', 'Building a long-term watchlist'],
  },
  {
    title: 'Risk management',
    desc: 'Position sizing, stop-losses, risk-reward and capital protection. The module most traders skip and later regret.',
    topics: ['How much to risk per trade', 'Position sizing and stop-loss placement', 'Risk-reward and win rate', 'Drawdowns and capital protection', 'Avoiding over-trading and leverage traps'],
  },
  {
    title: 'Your trading system',
    desc: 'Turn what you have learned into written rules for entry, exit and sizing, then test them before risking money.',
    topics: ['Writing entry and exit rules', 'Back-testing and paper trading', 'Choosing your style: intraday, swing or positional', 'Trade checklists', 'Reviewing and improving the system'],
  },
  {
    title: 'Psychology & live mentorship',
    desc: 'Journaling, review sessions and live-market practice with Ritesh sir until following your plan becomes habit.',
    topics: ['Fear, greed and revenge trading', 'Keeping a trade journal', 'Weekly reviews with your mentor', 'Live-market practice sessions', 'Building a daily routine'],
  },
];

/** What's included in the program. Only list what is true. */
export const highlights = [
  { icon: 'classroom', title: 'Classroom sessions', desc: 'Learn face to face at our centre, in small batches.', points: ['Concepts explained step by step', 'Ask questions as they come up'] },
  { icon: 'pulse', title: 'Live-market practice', desc: 'Apply every concept on live charts during market hours.', points: ['Real charts, real company numbers', 'No simulated textbook examples'] },
  { icon: 'chat', title: 'Doubt support', desc: 'Reach Ritesh sir and the team when you get stuck.', points: ['Clear doubts between classes', 'Guidance on your own analysis'] },
  { icon: 'journal', title: 'Trade journal reviews', desc: 'Your trades and plan reviewed by a mentor.', points: ['Spot mistakes before they repeat', 'Build discipline through review'] },
] as const;

/** Admissions desk details shown in the contact block. Fill in when known. */
export const admissions = {
  hours: null as string | null, // e.g. 'Mon–Sat, 10 AM – 7 PM'
  email: null as string | null,
  phone: null as string | null,
};

export const personas: { title: string; desc: string; message: string }[] = [
  { title: 'Never traded before', desc: 'You opened a demat account but don’t know where to start, and you don’t want to learn by losing money.', message: 'Hi, I am a complete beginner and want to learn trading the right way.' },
  { title: 'Trading, but inconsistent', desc: 'You’ve made some trades, but wins and losses feel random. You want a process you can repeat.', message: 'Hi, I already trade but my results are inconsistent. I want to learn a proper process.' },
  { title: 'Working professionals', desc: 'You want to manage your own investments and trade part-time with clear rules, not screen-watching all day.', message: 'Hi, I am a working professional and want to learn part-time trading and investing.' },
  { title: 'Students & graduates', desc: 'You want to understand markets properly early on, and build skills that last a lifetime.', message: 'Hi, I am a student and want to learn the stock market properly.' },
];

/** How we compare with the ways most people try to learn. */
export const comparison = {
  columns: ['Buy The Dip mentorship', 'Tip groups / Telegram', 'Self-learning on YouTube'],
  rows: [
    { label: 'Teaches you to analyse on your own', values: [true, false, 'Partly'] },
    { label: 'Structured syllabus in the right order', values: [true, false, false] },
    { label: 'Risk management at the centre', values: [true, false, 'Rarely'] },
    { label: 'Mentor reviews your trades', values: [true, false, false] },
    { label: 'Live-market practice', values: [true, false, false] },
    { label: 'No buy/sell calls or tips', values: [true, false, 'Varies'] },
  ] as { label: string; values: (boolean | string)[] }[],
};

/** Admission process: a real sequence. */
export const admissionSteps = [
  { title: 'Book a free demo', desc: 'Fill the short form or message us on WhatsApp.' },
  { title: 'Attend the demo class', desc: 'Meet Ritesh sir, see how a class works and ask your questions.' },
  { title: 'Choose your batch', desc: 'Pick a batch timing that fits your schedule and complete enrolment.' },
  { title: 'Start learning', desc: 'Get your schedule, set up your charts and begin Module 1.' },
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
  // Real address once confirmed, e.g. 'Office 12, XYZ Tower, Andheri East, Mumbai 400069'
  address: null as string | null,
  mapUrl: null as string | null, // Google Maps share link
  // Put real photos in /public/images/centre/ and list them here.
  photos: [
    { src: null as string | null, alt: 'Classroom at the Buy The Dip centre', placeholder: true },
    { src: null as string | null, alt: 'Ritesh sir explaining a live chart to a batch', placeholder: true },
    { src: null as string | null, alt: 'Students practising on trading screens', placeholder: true },
    { src: null as string | null, alt: 'Batch photo after course completion', placeholder: true },
    { src: null as string | null, alt: 'Reception and learning area', placeholder: true },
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
  {
    q: 'I have never traded. Can I join?',
    a: 'Yes. The program starts from market basics and assumes no prior knowledge. Many of our students opened their demat account just before joining.',
  },
  {
    q: 'Do you give stock tips or buy/sell calls?',
    a: 'No. We teach you how to analyse and plan your own trades. We never give tips or calls, during or after the course.',
  },
  {
    q: 'Will I become profitable after the course?',
    a: 'Nobody can honestly promise that. Trading involves real risk of loss. What we promise is a structured process, practice and mentorship that help you work towards consistency with discipline.',
  },
  {
    q: 'Is the course offline or online?',
    a: 'Classes are held at our centre, with live-market practice sessions. Ask us on WhatsApp for current batch options and timings.',
  },
  {
    q: 'Can I attend a demo class before enrolling?',
    a: 'Yes. Book a free demo class with the form on this page and our team will share the next available slot.',
  },
  {
    q: 'What do I need to bring?',
    a: 'A laptop or smartphone with a charting app is enough. We will help you set up everything else in the first session.',
  },
];

/** Program overview cards. */
export const overview = [
  {
    label: 'Learn',
    title: 'Classroom mentorship',
    desc: 'Small-batch classes at our centre where every concept is taught step by step and practised on live charts.',
    points: ['Structured six-module syllabus', 'Live-market practice sessions', 'Questions answered in class'],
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
