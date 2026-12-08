/**
 * SAMPLE Trading Academy — Physical Classroom Programmes, Membership Plans,
 * Batch Schedules & Facilities Data (Editable Institute Placeholders)
 */

export const CATEGORIES = [
  'All Programmes',
  'Stock Market Fundamentals',
  'Technical Analysis Fundamentals',
  'Candlestick Concepts',
  'Chart Patterns',
  'Market Structure',
  'Fundamental Analysis',
  'Risk Management',
  'Trading Psychology'
];

export function renderCourseThumbnailSVG(theme = 'technical') {
  const accent = 'var(--svg-accent)';
  const navy = 'var(--svg-navy)';
  const border = 'var(--svg-border)';
  const canvas = 'var(--svg-bg)';
  const card = 'var(--svg-card)';
  const mutedBar = 'var(--svg-bar-muted)';
  const mutedText = 'var(--svg-muted)';
  const svgs = {
    fundamentals: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stock market fundamentals diagram">
        <rect width="480" height="270" fill="${canvas}"/>
        <g stroke="${border}" stroke-width="1">
          <line x1="0" y1="68" x2="480" y2="68"/><line x1="0" y1="135" x2="480" y2="135"/><line x1="0" y1="202" x2="480" y2="202"/>
          <line x1="120" y1="0" x2="120" y2="270"/><line x1="240" y1="0" x2="240" y2="270"/><line x1="360" y1="0" x2="360" y2="270"/>
        </g>
        <rect x="64" y="138" width="44" height="82" rx="4" fill="${card}" stroke="${border}" stroke-width="1.5"/>
        <rect x="134" y="112" width="44" height="108" rx="4" fill="${mutedBar}" stroke="${border}"/>
        <rect x="204" y="90" width="44" height="130" rx="4" fill="${navy}" fill-opacity="0.18" stroke="${navy}" stroke-opacity="0.35"/>
        <rect x="274" y="68" width="44" height="152" rx="4" fill="${navy}" fill-opacity="0.78"/>
        <rect x="344" y="50" width="44" height="170" rx="4" fill="${accent}"/>
        <path d="M86 118 L156 94 L226 74 L296 54 L366 36" fill="none" stroke="${navy}" stroke-width="2.5"/>
        <circle cx="366" cy="36" r="5" fill="${accent}" stroke="${card}" stroke-width="2"/>
      </svg>`,
    technical: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Technical analysis concepts chart">
        <rect width="480" height="270" fill="${canvas}"/>
        <g stroke="${border}" stroke-width="1">
          <line x1="0" y1="54" x2="480" y2="54"/><line x1="0" y1="108" x2="480" y2="108"/><line x1="0" y1="162" x2="480" y2="162"/><line x1="0" y1="216" x2="480" y2="216"/>
        </g>
        <path d="M24 202 Q 130 176 230 132 T 456 68" fill="none" stroke="${navy}" stroke-opacity="0.4" stroke-width="1.8" stroke-dasharray="5 4"/>
        <path d="M24 218 Q 145 190 255 144 T 456 88" fill="none" stroke="${accent}" stroke-width="2.2"/>
        <g stroke-width="2">
          <line x1="74" y1="145" x2="74" y2="205" stroke="${accent}"/><rect x="66" y="158" width="16" height="32" rx="2" fill="${accent}"/>
          <line x1="122" y1="132" x2="122" y2="188" stroke="${navy}"/><rect x="114" y="142" width="16" height="28" rx="2" fill="${navy}"/>
          <line x1="170" y1="120" x2="170" y2="176" stroke="${accent}"/><rect x="162" y="130" width="16" height="32" rx="2" fill="${accent}"/>
          <line x1="218" y1="104" x2="218" y2="162" stroke="${accent}"/><rect x="210" y="114" width="16" height="30" rx="2" fill="${accent}"/>
          <line x1="266" y1="108" x2="266" y2="154" stroke="${navy}"/><rect x="258" y="116" width="16" height="24" rx="2" fill="${navy}"/>
          <line x1="314" y1="84" x2="314" y2="140" stroke="${accent}"/><rect x="306" y="94" width="16" height="32" rx="2" fill="${accent}"/>
          <line x1="362" y1="68" x2="362" y2="122" stroke="${accent}"/><rect x="354" y="78" width="16" height="28" rx="2" fill="${accent}"/>
          <line x1="410" y1="52" x2="410" y2="108" stroke="${accent}"/><rect x="402" y="62" width="16" height="32" rx="2" fill="${accent}"/>
        </g>
      </svg>`,
    candlestick: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Candlestick anatomy illustration">
        <rect width="480" height="270" fill="${canvas}"/>
        <rect x="48" y="34" width="384" height="202" rx="8" fill="${card}" stroke="${border}"/>
        <line x1="160" y1="58" x2="160" y2="210" stroke="${accent}" stroke-width="3"/>
        <rect x="142" y="92" width="36" height="78" rx="3" fill="${accent}"/>
        <line x1="312" y1="66" x2="312" y2="212" stroke="${navy}" stroke-width="3"/>
        <rect x="294" y="102" width="36" height="72" rx="3" fill="${navy}"/>
        <line x1="184" y1="92" x2="245" y2="92" stroke="${border}" stroke-dasharray="4 3"/>
        <text x="196" y="86" fill="${mutedText}" font-family="Inter,sans-serif" font-size="11">OHLC Structure</text>
      </svg>`,
    patterns: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chart pattern geometry">
        <rect width="480" height="270" fill="${canvas}"/>
        <line x1="56" y1="78" x2="424" y2="112" stroke="${navy}" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="5 4"/>
        <line x1="56" y1="202" x2="424" y2="140" stroke="${accent}" stroke-width="1.8" stroke-dasharray="5 4"/>
        <polyline points="68,190 128,88 184,174 246,102 302,158 358,112 420,76" fill="none" stroke="${navy}" stroke-width="2.4"/>
        <circle cx="358" cy="112" r="5" fill="${accent}"/>
      </svg>`,
    structure: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Market structure levels">
        <rect width="480" height="270" fill="${canvas}"/>
        <rect x="34" y="58" width="412" height="24" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-opacity="0.4" stroke-dasharray="4 4"/>
        <rect x="34" y="184" width="412" height="26" fill="${navy}" fill-opacity="0.06" stroke="${border}" stroke-dasharray="4 4"/>
        <polyline points="46,196 110,148 152,172 220,96 272,134 348,68 426,104" fill="none" stroke="${navy}" stroke-width="2.4"/>
        <circle cx="220" cy="96" r="5" fill="${accent}"/>
        <circle cx="348" cy="68" r="5" fill="${accent}"/>
      </svg>`,
    fundamental: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fundamental financial statement ratios">
        <rect width="480" height="270" fill="${canvas}"/>
        <rect x="44" y="42" width="392" height="186" rx="10" fill="${card}" stroke="${border}"/>
        <line x1="68" y1="88" x2="210" y2="88" stroke="${navy}" stroke-width="3"/>
        <rect x="68" y="106" width="142" height="10" rx="3" fill="${mutedBar}"/>
        <rect x="68" y="128" width="184" height="10" rx="3" fill="${mutedBar}"/>
        <rect x="68" y="150" width="120" height="10" rx="3" fill="${mutedBar}"/>
        <rect x="68" y="172" width="166" height="10" rx="3" fill="${mutedBar}"/>
        <circle cx="350" cy="136" r="50" fill="none" stroke="${border}" stroke-width="14"/>
        <circle cx="350" cy="136" r="50" fill="none" stroke="${accent}" stroke-width="14" stroke-dasharray="205 330" transform="rotate(-90 350 136)"/>
      </svg>`,
    risk: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Risk management shield">
        <rect width="480" height="270" fill="${canvas}"/>
        <path d="M240 42 L322 76 V136 C322 184 286 218 240 232 C194 218 158 184 158 136 V76 Z" fill="${card}" stroke="${navy}" stroke-width="2.5"/>
        <path d="M204 138 L228 162 L278 110" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    psychology: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structured decision discipline">
        <rect width="480" height="270" fill="${canvas}"/>
        <circle cx="240" cy="135" r="76" fill="${card}" stroke="${border}" stroke-width="2"/>
        <circle cx="240" cy="135" r="46" fill="none" stroke="${navy}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="130" y1="135" x2="350" y2="135" stroke="${border}" stroke-width="1.5"/>
        <line x1="240" y1="45" x2="240" y2="225" stroke="${border}" stroke-width="1.5"/>
        <circle cx="240" cy="135" r="7" fill="${accent}"/>
      </svg>`
  };
  return svgs[theme] || svgs.technical;
}

export function renderFacilitySVG(theme = 'classroom') {
  const accent = 'var(--svg-accent)';
  const navy = 'var(--svg-navy)';
  const border = 'var(--svg-border)';
  const canvas = 'var(--svg-bg)';
  const card = 'var(--svg-card)';
  const svgs = {
    classroom: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classroom training studio illustration">
        <rect width="480" height="270" fill="${canvas}"/>
        <rect x="64" y="38" width="352" height="128" rx="8" fill="${card}" stroke="${border}" stroke-width="2"/>
        <polyline points="96,132 152,108 194,120 264,74 322,94 384,62" fill="none" stroke="${accent}" stroke-width="3"/>
        <rect x="74" y="186" width="94" height="44" rx="6" fill="${card}" stroke="${border}"/>
        <rect x="193" y="186" width="94" height="44" rx="6" fill="${card}" stroke="${border}"/>
        <rect x="312" y="186" width="94" height="44" rx="6" fill="${card}" stroke="${border}"/>
        <circle cx="121" cy="208" r="7" fill="${navy}" fill-opacity="0.35"/>
        <circle cx="240" cy="208" r="7" fill="${accent}"/>
        <circle cx="359" cy="208" r="7" fill="${navy}" fill-opacity="0.35"/>
      </svg>`,
    chartlab: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chart practice lab workstations">
        <rect width="480" height="270" fill="${canvas}"/>
        <rect x="44" y="54" width="182" height="132" rx="8" fill="${card}" stroke="${border}" stroke-width="2"/>
        <rect x="254" y="54" width="182" height="132" rx="8" fill="${card}" stroke="${border}" stroke-width="2"/>
        <polyline points="64,148 98,118 134,132 172,88 206,102" fill="none" stroke="${accent}" stroke-width="2.5"/>
        <rect x="278" y="88" width="18" height="62" rx="2" fill="${navy}" fill-opacity="0.3"/>
        <rect x="308" y="106" width="18" height="44" rx="2" fill="${accent}"/>
        <rect x="338" y="78" width="18" height="72" rx="2" fill="${accent}"/>
        <rect x="368" y="96" width="18" height="54" rx="2" fill="${navy}" fill-opacity="0.3"/>
        <rect x="115" y="196" width="40" height="10" rx="3" fill="${border}"/>
        <rect x="325" y="196" width="40" height="10" rx="3" fill="${border}"/>
      </svg>`,
    mentorship: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="In-person mentorship desk">
        <rect width="480" height="270" fill="${canvas}"/>
        <circle cx="176" cy="112" r="34" fill="${card}" stroke="${navy}" stroke-width="2.2"/>
        <circle cx="304" cy="112" r="34" fill="${card}" stroke="${accent}" stroke-width="2.2"/>
        <path d="M116 212 C116 174 236 174 236 212" fill="none" stroke="${navy}" stroke-width="2.2"/>
        <path d="M244 212 C244 174 364 174 364 212" fill="none" stroke="${accent}" stroke-width="2.2"/>
        <line x1="216" y1="112" x2="264" y2="112" stroke="${border}" stroke-width="2" stroke-dasharray="4 4"/>
      </svg>`,
    library: `
      <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reference library and study lounge">
        <rect width="480" height="270" fill="${canvas}"/>
        <rect x="76" y="48" width="328" height="174" rx="8" fill="${card}" stroke="${border}" stroke-width="2"/>
        <rect x="108" y="76" width="32" height="114" rx="3" fill="${navy}" fill-opacity="0.22"/>
        <rect x="148" y="64" width="36" height="126" rx="3" fill="${accent}"/>
        <rect x="192" y="84" width="28" height="106" rx="3" fill="${navy}" fill-opacity="0.14"/>
        <rect x="248" y="88" width="124" height="12" rx="3" fill="${border}"/>
        <rect x="248" y="114" width="98" height="12" rx="3" fill="${border}"/>
        <rect x="248" y="140" width="112" height="12" rx="3" fill="${border}"/>
      </svg>`
  };
  return svgs[theme] || svgs.classroom;
}

export const COURSES = [
  {
    id: 'prg-01',
    slug: 'stock-market-fundamentals-india',
    title: 'Stock Market Fundamentals & Capital Market Literacy',
    shortDesc:
      'In-person classroom programme covering equity exchanges, order books, indices, settlement cycles, and market participants.',
    intro:
      'Designed for adult beginners seeking a clear, instructor-led grounding in financial market mechanics inside a collaborative classroom environment.',
    category: 'Stock Market Fundamentals',
    level: 'Beginner',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Classroom Sessions & Guided Drills',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'fundamentals',
    prerequisites: 'No prior finance background required. Open to adult learners aged 18+.',
    instructor: {
      name: 'Institute Faculty — Market Foundations',
      role: 'In-Person Classroom Instructor',
      bio: 'Verified faculty profile, academic background, and session schedule are shared during your campus visit.'
    },
    objectives: [
      'Understand primary and secondary capital markets and the role of stock exchanges',
      'Distinguish market, limit, and stop-trigger order types inside an electronic order book',
      'Interpret market capitalization, free-float index construction, and corporate actions',
      'Develop a risk-aware approach to financial literacy through guided classroom exercises'
    ],
    chapters: [
      {
        title: 'Module 1: Introduction to Financial Markets',
        lessons: [
          { title: 'How Capital Markets Connect Savers and Businesses', format: 'Classroom Lecture' },
          { title: 'Exchanges, Clearing Corporations & Depositories', format: 'Classroom Lecture' },
          { title: 'Understanding Indices and Sector Benchmarks', format: 'Guided Workshop' }
        ]
      },
      {
        title: 'Module 2: Market Fundamentals & Execution',
        lessons: [
          { title: 'Bid-Ask Spreads, Depth & Order Types Explained', format: 'Live Chart Lab' },
          { title: 'T+1 Settlement, Corporate Actions & Dividends', format: 'Classroom Lecture' }
        ]
      },
      {
        title: 'Module 3: Risk Awareness',
        lessons: [
          { title: 'Understanding Capital Risk and Diversification Basics', format: 'Classroom Discussion' },
          { title: 'Avoiding Speculative Myths and Unverified Claims', format: 'Case Review' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Are classes conducted physically at the institute?',
        a: 'Yes. All sessions take place in person at our campus classroom with direct faculty interaction.'
      },
      {
        q: 'Does this programme provide stock tips or buy/sell calls?',
        a: 'No. All training is strictly educational and informational.'
      }
    ]
  },
  {
    id: 'prg-02',
    slug: 'technical-analysis-fundamentals',
    title: 'Technical Analysis Fundamentals & Chart Literacy',
    shortDesc:
      'Classroom workshops on reading price charts, trend identification, moving averages, volume context, and indicator limitations.',
    intro:
      'A methodical classroom introduction to reading historical price and volume data objectively alongside an instructor.',
    category: 'Technical Analysis Fundamentals',
    level: 'Beginner',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Classroom Sessions & Chart Lab',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'technical',
    prerequisites: 'Basic familiarity with stock quotes and equity markets.',
    instructor: {
      name: 'Institute Faculty — Technical Studies',
      role: 'In-Person Charting Instructor',
      bio: 'Verified faculty profile and classroom credentials are provided at the institute desk.'
    },
    objectives: [
      'Read OHLC bar and candlestick charts across daily and weekly timeframes',
      'Identify primary, secondary, and sideways trend conditions',
      'Understand moving averages, RSI, and volume confirmation conceptually',
      'Practice structured chart markups during supervised lab sessions'
    ],
    chapters: [
      {
        title: 'Module 1: Introduction to Charting',
        lessons: [
          { title: 'Price Discovery, Timeframes & Log vs. Linear Scales', format: 'Classroom Lecture' },
          { title: 'Dow Theory Foundations & Trend Classification', format: 'Classroom Lecture' }
        ]
      },
      {
        title: 'Module 2: Technical Indicators & Volume',
        lessons: [
          { title: 'Simple vs. Exponential Moving Averages', format: 'Live Chart Lab' },
          { title: 'Volume Interpretation and Momentum Oscillators', format: 'Live Chart Lab' }
        ]
      },
      {
        title: 'Module 3: Chart Review & Risk Awareness',
        lessons: [
          { title: 'Support, Resistance & False Breakout Mechanics', format: 'Case Workshop' },
          { title: 'Documenting Chart Studies Without Hindsight Bias', format: 'Classroom Practice' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Do I need to bring my own laptop to the classroom?',
        a: 'Practice workstation details and bring-your-own-device guidance are shared during admission onboarding.'
      }
    ]
  },
  {
    id: 'prg-03',
    slug: 'candlestick-concepts-price-reading',
    title: 'Candlestick Concepts & Multi-Session Context',
    shortDesc:
      'Hands-on classroom analysis of single and multi-candle formations as reflections of buyer-seller equilibrium.',
    intro:
      'Learn what open, high, low, and close relationships communicate within broader trend and support-resistance context.',
    category: 'Candlestick Concepts',
    level: 'Beginner',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Interactive Classroom Sessions',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'candlestick',
    prerequisites: 'Basic understanding of price charts.',
    instructor: {
      name: 'Institute Faculty — Price Literacy',
      role: 'In-Person Curriculum Instructor',
      bio: 'Verified trainer profile available upon institute enquiry.'
    },
    objectives: [
      'Interpret candle body size, upper/lower wicks, and closing position',
      'Evaluate engulfing, doji, and hammer structures within market context',
      'Avoid memorizing isolated patterns without volume or location awareness'
    ],
    chapters: [
      {
        title: 'Module 1: Anatomy of a Candlestick',
        lessons: [
          { title: 'OHLC Relationships and Range Expansion', format: 'Classroom Lecture' },
          { title: 'Rejection Wicks and Indecision Sessions', format: 'Chart Lab' }
        ]
      },
      {
        title: 'Module 2: Context-Driven Pattern Study',
        lessons: [
          { title: 'Multi-Candle Reversal vs. Continuation Context', format: 'Group Review' },
          { title: 'Risk Invalidation Levels on Candlestick Setups', format: 'Workshop' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Are candlestick patterns taught in isolation?',
        a: 'No. Faculty emphasize trend context, structural location, and risk rules in every session.'
      }
    ]
  },
  {
    id: 'prg-04',
    slug: 'classical-chart-patterns-study',
    title: 'Chart Patterns: Consolidation, Continuation & Reversals',
    shortDesc:
      'Examine triangles, flags, channels, double tops/bottoms, and breakout verification through guided classroom case studies.',
    intro:
      'Go beyond textbook shapes to understand why consolidations form, how volatility contracts, and why failed patterns occur.',
    category: 'Chart Patterns',
    level: 'Intermediate',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Classroom & Case Lab Sessions',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'patterns',
    prerequisites: 'Completion of Technical Analysis Fundamentals or equivalent chart literacy.',
    instructor: {
      name: 'Institute Faculty — Technical Studies',
      role: 'In-Person Charting Instructor',
      bio: 'Verified trainer profile available upon institute enquiry.'
    },
    objectives: [
      'Classify bilateral, continuation, and reversal chart structures',
      'Analyze volume contraction during consolidations and expansion on resolution',
      'Define clear invalidation thresholds when patterns fail'
    ],
    chapters: [
      {
        title: 'Module 1: Consolidation & Continuation',
        lessons: [
          { title: 'Volatility Compression & Range Boundaries', format: 'Classroom Lecture' },
          { title: 'Symmetrical, Ascending & Descending Triangles', format: 'Chart Lab' }
        ]
      },
      {
        title: 'Module 2: Reversal Structures & Risk Awareness',
        lessons: [
          { title: 'Head-and-Shoulders & Double Top/Bottom Context', format: 'Case Study' },
          { title: 'Managing Failed Breakouts with Defined Risk', format: 'Group Workshop' }
        ]
      }
    ],
    faqs: [
      {
        q: 'What chart timeframes are studied in class?',
        a: 'Exercises focus primarily on daily and weekly historical charts to keep study structured and clear.'
      }
    ]
  },
  {
    id: 'prg-05',
    slug: 'market-structure-multi-timeframe',
    title: 'Market Structure & Multi-Timeframe Context',
    shortDesc:
      'In-person training on swing highs/lows, trend transitions, support-resistance zones, and top-down chart alignment.',
    intro:
      'Develop a clean framework for mapping price structure objectively in supervised classroom workshops.',
    category: 'Market Structure',
    level: 'Intermediate',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Classroom & Practice Workshops',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'structure',
    prerequisites: 'Familiarity with candlesticks and basic trend concepts.',
    instructor: {
      name: 'Institute Faculty — Market Structure',
      role: 'In-Person Technical Instructor',
      bio: 'Verified trainer profile available upon institute enquiry.'
    },
    objectives: [
      'Map objective swing highs and lows to define structural trend direction',
      'Identify structural shifts and range-to-trend transitions',
      'Align higher-timeframe context with lower-timeframe observation'
    ],
    chapters: [
      {
        title: 'Module 1: Structural Mapping Foundations',
        lessons: [
          { title: 'Higher Highs, Higher Lows & Structural Integrity', format: 'Classroom Lecture' },
          { title: 'Support Zones vs. Single-Line Fallacies', format: 'Chart Lab' }
        ]
      },
      {
        title: 'Module 2: Multi-Timeframe Alignment',
        lessons: [
          { title: 'Top-Down Chart Review Workflow', format: 'Practice Drill' },
          { title: 'Structural Invalidation & Risk Boundaries', format: 'Mentorship Review' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Is this suitable for absolute beginners?',
        a: 'This is an Intermediate track; beginners start with the Beginner Membership Programme.'
      }
    ]
  },
  {
    id: 'prg-06',
    slug: 'fundamental-analysis-financial-statements',
    title: 'Fundamental Analysis & Financial Statement Literacy',
    shortDesc:
      'Classroom analysis of income statements, balance sheets, cash flow statements, return ratios, and business quality metrics.',
    intro:
      'Build analytical discipline to read listed company annual reports, cash conversion metrics, and valuation ratios.',
    category: 'Fundamental Analysis',
    level: 'Intermediate',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Classroom Case Seminars',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'fundamental',
    prerequisites: 'Completion of Stock Market Fundamentals or basic accounting familiarity.',
    instructor: {
      name: 'Institute Faculty — Corporate Analysis',
      role: 'In-Person Valuation Instructor',
      bio: 'Verified trainer profile available upon institute enquiry.'
    },
    objectives: [
      'Interpret Balance Sheet, Profit & Loss, and Cash Flow Statements together',
      'Compute ROE, ROCE, debt-to-equity, and working capital turnover',
      'Identify accounting red flags and understand P/E, P/B, and EV/EBITDA context'
    ],
    chapters: [
      {
        title: 'Module 1: Annual Reports & Cash Flows',
        lessons: [
          { title: 'Reading an Annual Report: MD&A and Auditor Notes', format: 'Classroom Seminar' },
          { title: 'Operating Cash Flow vs. Reported Net Profit', format: 'Case Workshop' }
        ]
      },
      {
        title: 'Module 2: Financial Ratios & Valuation Context',
        lessons: [
          { title: 'Capital Efficiency: ROE, ROCE & Debt Coverage', format: 'Spreadsheet Lab' },
          { title: 'Margin of Safety & Valuation Multiples', format: 'Group Review' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Do you recommend specific stocks during fundamental classes?',
        a: 'No. Historical corporate reports are analyzed purely for educational literacy.'
      }
    ]
  },
  {
    id: 'prg-07',
    slug: 'risk-management-position-sizing',
    title: 'Risk Management, Drawdowns & Position Sizing',
    shortDesc:
      'Classroom training on capital preservation math, risk-per-idea sizing, drawdown recovery asymmetry, and correlation limits.',
    intro:
      'Core in-person curriculum explaining why quantitative risk awareness determines long-term discipline.',
    category: 'Risk Management',
    level: 'Beginner',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Classroom Quantitative Labs',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'risk',
    prerequisites: 'Open to all adult learners aged 18+.',
    instructor: {
      name: 'Institute Faculty — Risk Education',
      role: 'In-Person Risk Instructor',
      bio: 'Verified trainer profile available upon institute enquiry.'
    },
    objectives: [
      'Calculate drawdown recovery mathematics and why large losses compound asymmetrically',
      'Apply fixed-percentage and volatility-adjusted position sizing formulas',
      'Understand expectancy, win-rate vs. payoff tradeoffs, and correlation limits'
    ],
    chapters: [
      {
        title: 'Module 1: Risk Awareness & Drawdown Math',
        lessons: [
          { title: 'Why Preserving Capital Comes Before Growth', format: 'Classroom Lecture' },
          { title: 'Expectancy & Risk-Reward Ratios Explained', format: 'Quantitative Drill' }
        ]
      },
      {
        title: 'Module 2: Position Sizing Frameworks',
        lessons: [
          { title: 'Fixed-Fractional Sizing & Stop Distance Math', format: 'Spreadsheet Lab' },
          { title: 'Portfolio Concentration & Correlation Risk', format: 'Group Discussion' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Can beginners attend Risk Management early?',
        a: 'Yes. Risk awareness is built into every beginner batch from week one.'
      }
    ]
  },
  {
    id: 'prg-08',
    slug: 'trading-psychology-behavioral-discipline',
    title: 'Trading Psychology & Behavioral Finance',
    shortDesc:
      'Interactive classroom workshops examining cognitive biases, decision checklists, and structured journaling under uncertainty.',
    intro:
      'Understand how human psychology responds to uncertainty and build disciplined review habits with peer and mentor feedback.',
    category: 'Trading Psychology',
    level: 'Beginner',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Interactive Seminars',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'psychology',
    prerequisites: 'Open to all adult learners aged 18+.',
    instructor: {
      name: 'Institute Faculty — Behavioral Studies',
      role: 'In-Person Process Educator',
      bio: 'Verified trainer profile available upon institute enquiry.'
    },
    objectives: [
      'Recognize loss aversion, confirmation bias, recency bias, and overconfidence',
      'Separate process quality from short-term outcome randomness',
      'Build an objective learning journal and pre-decision checklist'
    ],
    chapters: [
      {
        title: 'Module 1: Cognitive Biases in Financial Decisions',
        lessons: [
          { title: 'Prospect Theory, Loss Aversion & Uncertainty', format: 'Seminar' },
          { title: 'FOMO, Overtrading & Anchoring Traps', format: 'Case Discussion' }
        ]
      },
      {
        title: 'Module 2: Process & Journaling Systems',
        lessons: [
          { title: 'Outcome Bias vs. Process Evaluation', format: 'Classroom Review' },
          { title: 'Designing a Structured Review Routine', format: 'Mentor Session' }
        ]
      }
    ],
    faqs: [
      {
        q: 'How are behavioral concepts practiced in person?',
        a: 'Through structured scenario discussions, review journals, and faculty feedback.'
      }
    ]
  },
  {
    id: 'prg-09',
    slug: 'integrated-market-synthesis-lab',
    title: 'Integrated Technical & Fundamental Synthesis',
    shortDesc:
      'Advanced small-group classroom seminar uniting corporate financial quality with multi-timeframe market structure analysis.',
    intro:
      'Built for adult learners who have completed foundational and intermediate tracks and want structured synthesis inside a faculty-led seminar.',
    category: 'Market Structure',
    level: 'Advanced',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Small-Cohort Seminar & Lab',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'structure',
    prerequisites: 'Completion of Intermediate Programme or demonstrated proficiency in chart structure and financial statements.',
    instructor: {
      name: 'Institute Faculty — Senior Synthesis',
      role: 'In-Person Seminar Mentor',
      bio: 'Verified faculty profile and seminar schedule are shared during campus admission counselling.'
    },
    objectives: [
      'Combine balance-sheet quality checks with weekly structural context',
      'Compare sector breadth and liquidity cycles across historical market regimes',
      'Document structured research checklists without hindsight or outcome bias'
    ],
    chapters: [
      {
        title: 'Module 1: Cross-Discipline Synthesis',
        lessons: [
          { title: 'Aligning Business Fundamentals with Structural Context', format: 'Small-Group Seminar' },
          { title: 'Sector Rotation & Liquidity Regime Case Studies', format: 'Case Workshop' }
        ]
      },
      {
        title: 'Module 2: Structured Research Checklists',
        lessons: [
          { title: 'Pre-Session Hypothesis Documentation', format: 'Chart Lab' },
          { title: 'Peer & Faculty Critique Workshop', format: 'Mentor Review' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Does completing the Advanced track guarantee trading profits?',
        a: 'No. Completing any programme builds structured educational literacy and risk discipline—it never implies or guarantees financial success.'
      }
    ]
  },
  {
    id: 'prg-10',
    slug: 'portfolio-risk-architecture-lab',
    title: 'Portfolio Risk Architecture & Decision Discipline',
    shortDesc:
      'Advanced quantitative classroom lab on drawdown budgeting, exposure caps, correlation stress testing, and review governance.',
    intro:
      'An in-depth classroom workshop examining how disciplined capital preservation frameworks function under uncertain market conditions.',
    category: 'Risk Management',
    level: 'Advanced',
    duration: 'Duration Confirmed on Batch Schedule',
    sessionsLabel: 'Quantitative Lab & Mentor Review',
    feeLabel: 'Fee Available on Enquiry',
    thumbTheme: 'risk',
    prerequisites: 'Completion of Risk Management & Intermediate Programme.',
    instructor: {
      name: 'Institute Faculty — Risk Architecture',
      role: 'In-Person Quantitative Instructor',
      bio: 'Verified faculty profile and lab schedule are provided at the institute admissions desk.'
    },
    objectives: [
      'Design rule-based exposure caps and portfolio drawdown budgets',
      'Analyze correlation clustering during volatile historical episodes',
      'Establish repeatable post-session review and journaling governance'
    ],
    chapters: [
      {
        title: 'Module 1: Drawdown & Exposure Governance',
        lessons: [
          { title: 'Heat-Cap Frameworks & Volatility Scaling', format: 'Quantitative Lab' },
          { title: 'Stress-Testing Concentrated Exposures', format: 'Case Simulation' }
        ]
      },
      {
        title: 'Module 2: Behavioral Governance',
        lessons: [
          { title: 'Eliminating Emotional Overrides via Checklists', format: 'Seminar' },
          { title: 'Faculty-Guided Journal Audit', format: 'Mentor Review' }
        ]
      }
    ],
    faqs: [
      {
        q: 'Is this taught online or in person?',
        a: 'Strictly in person inside our physical campus lab with small-cohort faculty feedback.'
      }
    ]
  }
];

/**
 * Editable Membership Plans (Physical Institute Model — Gym-Style Membership)
 * Replace duration, session frequency, timings, and fee placeholders with verified institute terms.
 */
export const MEMBERSHIP_PLANS = [
  {
    id: 'plan-beginner',
    name: 'Beginner Programme',
    subtitle: 'Foundational Classroom Membership',
    featured: false,
    duration: 'Duration: Confirmed per Batch (Editable)',
    topics: 'Stock Market Fundamentals, Technical Basics, Candlestick Concepts & Risk Awareness',
    sessionFrequency: 'Flexible Weekday or Weekend Classroom Sessions',
    batchTimings: 'Morning / Evening / Weekend Batch Options',
    fee: 'Fee on Institute Enquiry (INR)',
    included: [
      'In-person classroom lectures & guided chart labs',
      'Printed study workbooks & concept checklists',
      'Access to institute practice lab during study hours',
      'Faculty Q&A and doubt-clearing support'
    ]
  },
  {
    id: 'plan-intermediate',
    name: 'Intermediate Programme',
    subtitle: 'Applied Analysis & Structure Membership',
    featured: true,
    duration: 'Duration: Confirmed per Batch (Editable)',
    topics: 'Chart Patterns, Market Structure, Fundamental Analysis & Position Sizing',
    sessionFrequency: 'Structured Weekly Classroom & Case-Study Labs',
    batchTimings: 'Morning / Evening / Weekend Batch Options',
    fee: 'Fee on Institute Enquiry (INR)',
    included: [
      'All Beginner classroom privileges & study lounge access',
      'Multi-timeframe chart markup workshops with faculty',
      'Financial statement & valuation seminar sessions',
      'One-on-one structured journal & portfolio review'
    ]
  },
  {
    id: 'plan-advanced',
    name: 'Advanced Programme',
    subtitle: 'Comprehensive Mentorship Membership',
    featured: false,
    duration: 'Duration: Confirmed per Batch (Editable)',
    topics: 'Integrated Technical + Fundamental Synthesis, Risk Architecture & Behavioral Discipline',
    sessionFrequency: 'Intensive Small-Group Mentorship & Lab Access',
    batchTimings: 'Custom & Small-Batch Timings Confirmed at Campus',
    fee: 'Fee on Institute Enquiry (INR)',
    included: [
      'Full access to classroom modules & guided chart labs',
      'Extended practice lab access and reference library',
      'Small-cohort faculty case discussions',
      'Priority batch flexibility & ongoing mentor check-ins'
    ]
  }
];

export const BATCH_SCHEDULES = [
  {
    batch: 'Weekday Morning Batch',
    days: 'Monday – Friday (Schedule Configurable)',
    timing: 'Morning Session Timings Confirmed at Admission',
    programmes: 'Beginner & Intermediate Programmes',
    mode: 'In-Person Classroom'
  },
  {
    batch: 'Weekday Evening Batch',
    days: 'Monday – Friday (Schedule Configurable)',
    timing: 'Evening Session Timings for Working Professionals',
    programmes: 'Beginner, Intermediate & Risk Modules',
    mode: 'In-Person Classroom'
  },
  {
    batch: 'Weekend Intensive Batch',
    days: 'Saturday & Sunday',
    timing: 'Extended Weekend Workshop Timings',
    programmes: 'All Classroom Training Programmes',
    mode: 'In-Person Classroom & Lab'
  }
];

export const FACILITIES = [
  {
    title: 'Classroom Training Studio',
    desc: 'Purpose-built instructional room with large projection displays for clear group analysis and interactive Q&A.',
    theme: 'classroom',
    image: './anime-campus-studio.jpg'
  },
  {
    title: 'Chart Practice Lab',
    desc: 'Dedicated workstation space where students practice chart markups, ratio checks, and risk calculations.',
    theme: 'chartlab',
    image: './anime-campus-lab.jpg'
  },
  {
    title: 'Faculty Doubt-Clearing Desk',
    desc: 'Scheduled one-on-one in-person support for reviewing study notes, concepts, and homework drills.',
    theme: 'mentorship',
    image: './anime-campus-desk.jpg'
  },
  {
    title: 'Reference Library & Study Zone',
    desc: 'Quiet campus corner stocked with financial literacy resources, annual report binders, and study checklists.',
    theme: 'library',
    image: './anime-campus-library.jpg'
  }
];

export const VOYAGE_CHAPTERS = [
  {
    num: '01',
    tag: 'The First Horizon',
    title: 'Charting the Fundamentals Before Setting Sail',
    body: 'Every confident market scholar begins by learning how capital markets, order books, and price discovery actually operate—replacing guesswork and online noise with clear classroom foundations.'
  },
  {
    num: '02',
    tag: 'The Crew & Sensei',
    title: 'Learning Live Beside Faculty & Peer Cohorts',
    body: 'Instead of watching isolated pre-recorded clips alone, students gather in our physical studio for whiteboard breakdowns, open Q&A, and guided chart markups alongside experienced educators.'
  },
  {
    num: '03',
    tag: 'The Risk Compass',
    title: 'Capital Awareness & Discipline Over Hype',
    body: 'Just as a navigator respects shifting tides, every batch puts risk math, drawdown limits, and behavioral checklists ahead of speculation—never promising shortcuts or guaranteed returns.'
  },
  {
    num: '04',
    tag: 'Campus Harbor',
    title: 'Visit the Institute, Inspect Labs & Enroll in Person',
    body: 'Submit an admission enquiry, speak with our academic desk, tour the classroom studio and practice workstations in person, and complete your membership registration directly on campus.'
  }
];

export const PROGRESSION_TIERS = [
  {
    level: 'Beginner',
    rank: 'Tier I · Initiate Scroll',
    title: 'Beginner Training Path',
    element: 'Wind & Jade Foundations',
    image: './anime-track-beginner.jpg',
    summary:
      'Master equity exchange mechanics, candlestick anatomy, basic trend reading, and foundational capital risk awareness in guided classroom sessions.',
    focus: 'Market Literacy · OHLC Reading · Risk Math',
    tone: 'emerald'
  },
  {
    level: 'Intermediate',
    rank: 'Tier II · Tactician Scroll',
    title: 'Intermediate Training Path',
    element: 'Amber Tactical Structure',
    image: './anime-track-intermediate.jpg',
    summary:
      'Advance into multi-timeframe market structure, classical chart consolidations, corporate financial statements, and structured position sizing.',
    focus: 'Chart Patterns · Statements · Position Sizing',
    tone: 'amber'
  },
  {
    level: 'Advanced',
    rank: 'Tier III · Mastery Scroll',
    title: 'Advanced Training Path',
    element: 'Violet Synthesis Aura',
    image: './anime-track-advanced.jpg',
    summary:
      'Unite technical structure with fundamental quality in small-cohort faculty seminars, drawdown governance labs, and structured decision audits.',
    focus: 'Synthesis · Drawdown Architecture · Governance',
    tone: 'violet'
  }
];

export const ARENA_CONCEPTS = [
  {
    id: 'momentum',
    label: 'Concept 01 · Trend Alignment',
    title: 'Momentum & Moving Average Aura',
    desc: 'Observe how price structure interacts with a rising exponential average ribbon during calm directional trends versus pullbacks.',
    badge: 'Educational Chart Concept',
    metricA: 'Concept: Trend Context',
    metricB: 'Focus: Structure + EMA',
    metricC: 'Mode: Classroom Lab Visual'
  },
  {
    id: 'breakout',
    label: 'Concept 02 · Volatility Compression',
    title: 'Consolidation & Breakout Energy',
    desc: 'See how narrowing price ranges build structural tension before resolving—and why invalidation levels matter when breakouts fail.',
    badge: 'Pattern Mechanics',
    metricA: 'Concept: Range Contraction',
    metricB: 'Focus: Volume & Invalidation',
    metricC: 'Mode: Case Study Illustration'
  },
  {
    id: 'shield',
    label: 'Concept 03 · Capital Preservation',
    title: 'Risk Shield & Drawdown Guard',
    desc: 'Visualize why controlled per-idea risk limits keep equity drawdowns shallow compared to oversized, unhedged exposure.',
    badge: 'Risk Awareness First',
    metricA: 'Concept: Asymmetric Math',
    metricB: 'Focus: Position Sizing',
    metricC: 'Mode: Quantitative Drill'
  }
];

export const TESTIMONIALS = [
  {
    id: 'tst-01',
    name: 'Classroom Participant',
    role: 'Adult Beginner · In-Person Batch',
    course: 'Beginner Programme',
    quote:
      'Attending physical classroom sessions made market mechanics and risk awareness far easier to grasp than watching random clips online.'
  },
  {
    id: 'tst-02',
    name: 'Classroom Participant',
    role: 'Working Professional · Evening Batch',
    course: 'Intermediate Programme',
    quote:
      'Being able to ask questions live in class and walk through financial statements with faculty built real confidence in my understanding.'
  },
  {
    id: 'tst-03',
    name: 'Classroom Participant',
    role: 'Weekend Batch Learner',
    course: 'Risk Management Workshop',
    quote:
      'The disciplined, no-hype classroom environment focuses strictly on education, risk math, and structured learning habits.'
  }
];

export const PLATFORM_FAQS = [
  {
    category: 'Classroom Model',
    q: 'Are classes conducted online or in person at the institute?',
    a: 'SAMPLE Trading Academy operates strictly as a physical training institute. All programmes, chart labs, and doubt-clearing sessions are conducted in person at our campus.'
  },
  {
    category: 'Admissions & Registration',
    q: 'How do I join a membership programme and pay fees?',
    a: 'Start by submitting an admission enquiry or requesting a callback online. Our academic counsellor contacts you, invites you for a campus visit, and registration plus fee payment are completed directly at the institute.'
  },
  {
    category: 'Schedules & Batches',
    q: 'What batch timings are available for working professionals?',
    a: 'We offer weekday morning, weekday evening, and weekend classroom batch options. Exact batch dates and seat availability are confirmed during your enquiry call or visit.'
  },
  {
    category: 'Eligibility',
    q: 'Who can apply for SAMPLE Trading Academy programmes?',
    a: 'All classroom programmes are intended for adult learners aged 18 and above—from complete beginners to intermediate learners seeking structured financial literacy.'
  },
  {
    category: 'Compliance',
    q: 'Does the institute provide stock tips, signals, or guaranteed returns?',
    a: 'No. All content on this platform and in our classrooms is intended for educational and informational purposes only. It does not constitute investment advice, financial recommendations or a guarantee of financial returns.'
  }
];
