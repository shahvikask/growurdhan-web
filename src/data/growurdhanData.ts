export type OwnerId = 'self' | 'spouse' | 'minor' | 'huf';
export type OwnerLens = 'all' | OwnerId;

export type AssetCategoryId =
  | 'EQUITY'
  | 'MUTUAL_FUNDS'
  | 'GOLD_SGB'
  | 'BANK_DEPOSITS'
  | 'GOVT_SAVINGS_PENSION'
  | 'BONDS_FIXED_INCOME'
  | 'REAL_ESTATE'
  | 'PROPERTY_SECURITIES'
  | 'SPECIALISED'
  | 'INSURANCE_ANNUITIES'
  | 'CASH_BANK'
  | 'LIABILITY';

export interface AssetCategoryMeta {
  id: AssetCategoryId;
  label: string;
  shortLabel: string;
  colorHex: string;
  productCount: number;
  valuationMode: string;
  subcategories: string[];
  description: string;
}

export interface FamilyMemberProfile {
  id: OwnerId;
  displayName: string;
  relationship: string;
  entityType: 'INDIVIDUAL' | 'HUF' | 'MINOR';
  guardianName?: string;
  isPrimaryOwner?: boolean;
  email?: string;
  panMasked: string;
  casId?: string;
  pranMasked?: string;
  gmailSyncEnabled: boolean;
  accentHex: string;
  initial: string;
}

export type CostBasisType = 'KNOWN' | 'UNKNOWN';
export type NomineeStatus = 'REGISTERED' | 'NOT_REGISTERED' | 'NOT_APPLICABLE';

export interface SyntheticHolding {
  id: string;
  name: string;
  category: AssetCategoryId;
  subcategory: string;
  ownerId: OwnerId;
  custodyLabel: string;
  folioOrRef: string;
  currentLakhs: number;
  investedLakhs?: number;
  costBasis: CostBasisType;
  priceSource: 'AMFI Official NAV' | 'NSE Daily Close' | 'BSE Daily Close' | 'From Statement' | 'Your Valuation';
  asOfDate: string;
  nomineeStatus: NomineeStatus;
  linkedPropertyId?: string;
  emiDueDay?: number;
  interestRatePercent?: string;
  coverNote?: string;
  latestStatementSource?: 'CDSL' | 'NSDL' | 'CAMS' | 'KFINTECH' | 'NPS';
}

export interface OfficialSender {
  issuer: 'CAMS' | 'KFintech' | 'NSDL' | 'CDSL' | 'Protean NPS';
  email: string;
  coverage: string;
  unlockRule: string;
}

export interface GuideArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface FaqItem {
  id: string;
  group: 'Basics' | 'Statements & Gmail' | 'Privacy & Backup' | 'Pricing & Plans' | 'Availability';
  question: string;
  answer: string;
}

export interface LegalDocument {
  id: 'terms' | 'privacy' | 'open-source' | 'delete-account';
  title: string;
  versionTag: string;
  subtitle: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    steps?: string[];
  }[];
}

export const ASSET_CATEGORIES: AssetCategoryMeta[] = [
  {
    id: 'EQUITY',
    label: 'Shares & ETFs',
    shortLabel: 'Shares',
    colorHex: '#38BDF8',
    productCount: 3,
    valuationMode: 'Shares × Price',
    subcategories: ['Indian Listed Stocks', 'ETFs', 'Global Stocks'],
    description: 'Track NSE and BSE shares and ETFs with automatic official daily closing prices.',
  },
  {
    id: 'MUTUAL_FUNDS',
    label: 'Mutual Funds',
    shortLabel: 'Mutual Funds',
    colorHex: '#818CF8',
    productCount: 4,
    valuationMode: 'Units × NAV',
    subcategories: ['Equity Direct & Regular', 'Hybrid & Debt', 'ELSS Tax Saver', 'Index Funds'],
    description:
      'Keep regular folios and Demat mutual funds neatly grouped by fund house with daily AMFI NAV updates.',
  },
  {
    id: 'GOLD_SGB',
    label: 'Gold & Precious Metals',
    shortLabel: 'Gold & Metals',
    colorHex: '#F5C14A',
    productCount: 7,
    valuationMode: 'Grams × Rate',
    subcategories: ['Gold Jewellery', 'Coins & Bars', 'Sovereign Gold Bond', 'Digital Gold & Silver'],
    description:
      'Track jewellery, coins, bars, digital gold, silver, SGB interest dates, and Electronic Gold Receipts.',
  },
  {
    id: 'BANK_DEPOSITS',
    label: 'Bank Deposits & Savings',
    shortLabel: 'Bank Deposits',
    colorHex: '#34D399',
    productCount: 5,
    valuationMode: 'Deposit & Rate',
    subcategories: ['Bank FD (Regular / NRE / NRO / FCNR)', 'Corporate & NBFC FD', 'Bank RD', 'Post Office RD & TD'],
    description:
      'Record regular, tax-saving, NRE/NRO/FCNR deposits, NBFC FDs, and Post Office time or recurring deposits.',
  },
  {
    id: 'GOVT_SAVINGS_PENSION',
    label: 'Govt Savings & Pension',
    shortLabel: 'Govt & Pension',
    colorHex: '#14B8A6',
    productCount: 11,
    valuationMode: 'Balance & Rate',
    subcategories: ['PPF · EPF · VPF', 'Sukanya Samriddhi', 'SCSS · POMIS · NSC · KVP', 'NPS & Atal Pension'],
    description:
      'Dedicated forms for PPF, EPF, VPF, Sukanya Samriddhi, Senior Citizens Savings, NPS Tier I/II, and APY.',
  },
  {
    id: 'BONDS_FIXED_INCOME',
    label: 'Bonds & Fixed Income',
    shortLabel: 'Bonds',
    colorHex: '#0EA5E9',
    productCount: 7,
    valuationMode: 'Value / Coupon',
    subcategories: ['G-Sec & SDL', 'Treasury Bills (T-Bills)', 'Corporate Bonds & NCDs', 'RBI Floating Rate Bonds'],
    description:
      'Track government securities, zero-coupon T-Bills, corporate bonds, NCDs, and RBI Floating Rate Bonds.',
  },
  {
    id: 'REAL_ESTATE',
    label: 'Real Estate & Property',
    shortLabel: 'Property',
    colorHex: '#C084FC',
    productCount: 8,
    valuationMode: 'Property Value',
    subcategories: ['Home / Flat', 'Commercial & Industrial', 'Plot & Agricultural Land', 'Rental & Under-Construction'],
    description:
      'Record ownership share, rental income, and see your true home equity after subtracting any linked home loan.',
  },
  {
    id: 'PROPERTY_SECURITIES',
    label: 'Property Securities',
    shortLabel: 'REIT / InvIT',
    colorHex: '#A855F7',
    productCount: 3,
    valuationMode: 'Units × Price',
    subcategories: ['REIT', 'Small & Medium REIT (SM REIT)', 'InvIT'],
    description:
      'Dedicated unit-based tracking for exchange-listed REITs, SM REITs, and Infrastructure Investment Trusts.',
  },
  {
    id: 'SPECIALISED',
    label: 'Alternative Investments',
    shortLabel: 'Alternative',
    colorHex: '#F472B6',
    productCount: 9,
    valuationMode: 'Value / Units',
    subcategories: ['AIF (Cat I / II / III)', 'PMS', 'Unlisted & Pre-IPO', 'ESOP · RSU · P2P'],
    description:
      'Tailored forms for PMS portfolios, AIF commitments, unlisted or Pre-IPO shares, ESOPs, RSUs, and private lending.',
  },
  {
    id: 'INSURANCE_ANNUITIES',
    label: 'Insurance & Annuities',
    shortLabel: 'Insurance',
    colorHex: '#FB923C',
    productCount: 10,
    valuationMode: 'Fund / Cover',
    subcategories: ['Term Insurance', 'ULIP & Endowment', 'Money-Back & Whole Life', 'Pension & Annuities'],
    description:
      'Track policy cover for your family clearly while keeping Term Insurance separate from your investment net worth.',
  },
  {
    id: 'CASH_BANK',
    label: 'Cash & Bank Accounts',
    shortLabel: 'Cash & Bank',
    colorHex: '#22D3EE',
    productCount: 10,
    valuationMode: 'Account Balance',
    subcategories: ['Savings & Current', 'NRE · NRO · RFC · Forex', 'Post Office Savings', 'Wallets & Physical Cash'],
    description:
      'Record Indian savings, NRE/NRO/foreign currency accounts, Post Office savings, wallets, and emergency cash.',
  },
  {
    id: 'LIABILITY',
    label: 'Loans & Liabilities',
    shortLabel: 'Loans',
    colorHex: '#FB7185',
    productCount: 11,
    valuationMode: 'Pending Balance',
    subcategories: ['Home & LAP Loans', 'Car · Education · Gold Loan', 'Personal & Business Loan', 'Credit Cards · BNPL · OD'],
    description:
      'Link a home loan to your property and record monthly EMI dates so every upcoming payment shows on your calendar.',
  },
];

export const FAMILY_MEMBERS: FamilyMemberProfile[] = [
  {
    id: 'self',
    displayName: 'Aarav (Self)',
    relationship: 'Primary Member',
    entityType: 'INDIVIDUAL',
    isPrimaryOwner: true,
    email: 'aarav.family@example.com',
    panMasked: 'ABCDE••••F',
    casId: 'AA07970379',
    pranMasked: '1100••••4821',
    gmailSyncEnabled: true,
    accentHex: '#38BDF8',
    initial: 'A',
  },
  {
    id: 'spouse',
    displayName: 'Meera (Spouse)',
    relationship: 'Spouse',
    entityType: 'INDIVIDUAL',
    panMasked: 'FGHIJ••••K',
    casId: 'AA08412219',
    pranMasked: '1100••••9304',
    gmailSyncEnabled: true,
    accentHex: '#2DD4BF',
    initial: 'M',
  },
  {
    id: 'minor',
    displayName: 'Kavya (Child)',
    relationship: 'Minor · Guardian: Aarav',
    entityType: 'MINOR',
    guardianName: 'Aarav (Self)',
    panMasked: 'LMNOP••••Q',
    gmailSyncEnabled: false,
    accentHex: '#C084FC',
    initial: 'K',
  },
  {
    id: 'huf',
    displayName: 'Sample Family HUF',
    relationship: 'HUF · Karta: Aarav',
    entityType: 'HUF',
    panMasked: 'AABHS••••H',
    casId: 'AA09110042',
    gmailSyncEnabled: true,
    accentHex: '#F5C14A',
    initial: 'H',
  },
];

export const SYNTHETIC_HOLDINGS: SyntheticHolding[] = [
  {
    id: 'sh-1',
    name: 'Nippon India MNC Fund - Direct Growth',
    category: 'MUTUAL_FUNDS',
    subcategory: 'Equity Direct',
    ownerId: 'self',
    custodyLabel: 'Nippon India Mutual Fund',
    folioOrRef: 'Folio 499278997181/0',
    currentLakhs: 21.4,
    investedLakhs: 18.2,
    costBasis: 'KNOWN',
    priceSource: 'AMFI Official NAV',
    asOfDate: '2026-10-31',
    nomineeStatus: 'REGISTERED',
    latestStatementSource: 'CDSL',
  },
  {
    id: 'sh-2',
    name: 'HDFC Mid-Cap Opportunities Direct Growth',
    category: 'MUTUAL_FUNDS',
    subcategory: 'Equity Direct',
    ownerId: 'spouse',
    custodyLabel: 'HDFC Mutual Fund',
    folioOrRef: 'Folio 18429011/42',
    currentLakhs: 16.8,
    investedLakhs: 13.4,
    costBasis: 'KNOWN',
    priceSource: 'AMFI Official NAV',
    asOfDate: '2026-10-31',
    nomineeStatus: 'REGISTERED',
    latestStatementSource: 'CAMS',
  },
  {
    id: 'sh-3',
    name: 'Direct Large-Cap Indian Shares',
    category: 'EQUITY',
    subcategory: 'Indian Listed Stocks',
    ownerId: 'self',
    custodyLabel: 'CDSL Demat Account',
    folioOrRef: 'Demat ••••4412',
    currentLakhs: 32.5,
    investedLakhs: 26.0,
    costBasis: 'KNOWN',
    priceSource: 'NSE Daily Close',
    asOfDate: '2026-11-24',
    nomineeStatus: 'REGISTERED',
    latestStatementSource: 'CDSL',
  },
  {
    id: 'sh-4',
    name: 'HUF Bluechip Demat Shares',
    category: 'EQUITY',
    subcategory: 'Indian Listed Stocks',
    ownerId: 'huf',
    custodyLabel: 'NSDL Demat Account',
    folioOrRef: 'Client ••••8819',
    currentLakhs: 24.6,
    costBasis: 'UNKNOWN',
    priceSource: 'BSE Daily Close',
    asOfDate: '2026-11-24',
    nomineeStatus: 'NOT_REGISTERED',
    latestStatementSource: 'NSDL',
  },
  {
    id: 'sh-5',
    name: 'Sovereign Gold Bond 2029-30 Series II',
    category: 'GOLD_SGB',
    subcategory: 'Sovereign Gold Bond',
    ownerId: 'spouse',
    custodyLabel: 'CDSL Demat Account',
    folioOrRef: '110g · 2.50% interest',
    currentLakhs: 9.2,
    investedLakhs: 6.1,
    costBasis: 'KNOWN',
    priceSource: 'NSE Daily Close',
    asOfDate: '2026-11-24',
    nomineeStatus: 'REGISTERED',
  },
  {
    id: 'sh-12',
    name: 'HDFC Bank Cumulative Fixed Deposit',
    category: 'BANK_DEPOSITS',
    subcategory: 'Bank Fixed Deposit',
    ownerId: 'spouse',
    custodyLabel: 'HDFC Bank',
    folioOrRef: '7.25% p.a. · Matures 2028',
    currentLakhs: 10.5,
    investedLakhs: 9.5,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-11-20',
    nomineeStatus: 'REGISTERED',
    interestRatePercent: '7.25',
  },
  {
    id: 'sh-6',
    name: 'Public Provident Fund (PPF)',
    category: 'GOVT_SAVINGS_PENSION',
    subcategory: 'PPF',
    ownerId: 'self',
    custodyLabel: 'State Bank of India',
    folioOrRef: '7.10% p.a. · Tax-Free',
    currentLakhs: 14.2,
    investedLakhs: 11.5,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-10-15',
    nomineeStatus: 'REGISTERED',
    interestRatePercent: '7.10',
  },
  {
    id: 'sh-7',
    name: 'NPS Retirement Account (Tier I)',
    category: 'GOVT_SAVINGS_PENSION',
    subcategory: 'NPS',
    ownerId: 'spouse',
    custodyLabel: 'Protean NPS Account',
    folioOrRef: 'PRAN 1100••••9304',
    currentLakhs: 11.8,
    investedLakhs: 9.6,
    costBasis: 'KNOWN',
    priceSource: 'From Statement',
    asOfDate: '2026-10-31',
    nomineeStatus: 'REGISTERED',
    latestStatementSource: 'NPS',
  },
  {
    id: 'sh-8',
    name: 'Sukanya Samriddhi Yojana (SSY)',
    category: 'GOVT_SAVINGS_PENSION',
    subcategory: 'Sukanya Samriddhi (SSY)',
    ownerId: 'minor',
    custodyLabel: 'India Post · Guardian: Aarav',
    folioOrRef: '8.20% p.a. · 21-yr plan',
    currentLakhs: 9.8,
    investedLakhs: 8.1,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-10-01',
    nomineeStatus: 'REGISTERED',
    interestRatePercent: '8.20',
  },
  {
    id: 'sh-13',
    name: 'Family Pure Term Life Plan',
    category: 'INSURANCE_ANNUITIES',
    subcategory: 'Term Insurance',
    ownerId: 'self',
    custodyLabel: 'Life Insurer Policy',
    folioOrRef: '₹2 Cr Family Cover · ₹0 Wealth',
    currentLakhs: 0,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-11-01',
    nomineeStatus: 'REGISTERED',
    coverNote: '₹2 Cr Sum Assured (kept separate from wealth total)',
  },
  {
    id: 'sh-9',
    name: 'Family Home — Pune',
    category: 'REAL_ESTATE',
    subcategory: 'Residential Property',
    ownerId: 'self',
    custodyLabel: 'Self-Owned · 100% Share',
    folioOrRef: '1,420 sq ft · Self-occupied',
    currentLakhs: 84.0,
    investedLakhs: 68.0,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-09-30',
    nomineeStatus: 'NOT_APPLICABLE',
  },
  {
    id: 'sh-10',
    name: 'Family Emergency Bank Savings',
    category: 'CASH_BANK',
    subcategory: 'Savings Account',
    ownerId: 'spouse',
    custodyLabel: 'HDFC Bank',
    folioOrRef: 'Liquid Savings',
    currentLakhs: 7.4,
    investedLakhs: 7.4,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-11-20',
    nomineeStatus: 'REGISTERED',
    interestRatePercent: '3.50',
  },
  {
    id: 'sh-11',
    name: 'Home Loan — Pune Apartment',
    category: 'LIABILITY',
    subcategory: 'Home Loan',
    ownerId: 'self',
    custodyLabel: 'HDFC Home Loans',
    folioOrRef: 'EMI on 10th · 8.55% p.a.',
    currentLakhs: 36.2,
    investedLakhs: 52.0,
    costBasis: 'KNOWN',
    priceSource: 'Your Valuation',
    asOfDate: '2026-11-10',
    nomineeStatus: 'NOT_APPLICABLE',
    linkedPropertyId: 'sh-9',
    emiDueDay: 10,
    interestRatePercent: '8.55',
  },
];

export const OFFICIAL_SENDERS: OfficialSender[] = [
  {
    issuer: 'CAMS',
    email: 'donotreply@camsonline.com',
    coverage: 'Mutual fund statements & folios serviced by CAMS',
    unlockRule: 'Opens automatically using your saved PAN (or asks if you set a custom password)',
  },
  {
    issuer: 'KFintech',
    email: 'samfS@kfintech.com',
    coverage: 'Mutual fund statements & folios serviced by KFintech',
    unlockRule: 'Opens using your saved PAN or prompts neatly for your custom password',
  },
  {
    issuer: 'NSDL',
    email: 'NSDL-CAS@nsdl.co.in',
    coverage: 'NSDL Demat shares, bonds, ETFs, SGBs & mutual fund summary',
    unlockRule: 'Opens automatically on your phone using the member’s PAN',
  },
  {
    issuer: 'CDSL',
    email: 'eCAS@cdslstatement.com',
    coverage: 'CDSL monthly eCAS statements covering Demat & mutual funds',
    unlockRule: 'Matches the member’s CAS ID and PAN automatically on your phone',
  },
  {
    issuer: 'Protean NPS',
    email: 'nps-statements@mailer.proteantech.in',
    coverage: 'NPS Tier I & Tier II retirement balance statements',
    unlockRule: 'Opens automatically using first 4 letters of name + birth day & month',
  },
];

export const SAMPLE_GOALS = [
  {
    id: 'g-1',
    title: 'Kavya Higher Education Fund',
    ownerLabel: 'Kavya (Child)',
    currentLakhs: 14.8,
    targetLakhs: 35.0,
    horizon: '2036',
  },
  {
    id: 'g-2',
    title: 'Home Loan Prepayment Reserve',
    ownerLabel: 'Aarav (Self)',
    currentLakhs: 11.4,
    targetLakhs: 18.0,
    horizon: '2028',
  },
  {
    id: 'g-3',
    title: 'Family Retirement Corpus',
    ownerLabel: 'Whole Family',
    currentLakhs: 98.6,
    targetLakhs: 250.0,
    horizon: '2042',
  },
];

export const UPCOMING_SCHEDULE = [
  {
    id: 'ev-1',
    date: '10 Dec 2026',
    title: 'Home Loan Monthly EMI',
    detail: 'Due on 10th every month · Pune Apartment',
    amountLabel: '-₹46,850',
    type: 'EMI' as const,
  },
  {
    id: 'ev-2',
    date: '18 Dec 2026',
    title: 'Sovereign Gold Bond Interest',
    detail: '2.50% half-yearly interest on 110g SGB',
    amountLabel: '+₹7,610',
    type: 'INTEREST' as const,
  },
  {
    id: 'ev-3',
    date: '31 Mar 2027',
    title: 'PPF & Sukanya Samriddhi Interest',
    detail: 'Annual interest credit for PPF & SSY',
    amountLabel: '+₹1,81,200',
    type: 'INTEREST' as const,
  },
];

export const GUIDES: GuideArticle[] = [
  {
    id: 'encrypted-backup-and-phone-transfer',
    title: 'How Encrypted Folder Backup & New-Phone Restore works',
    category: 'Backup & Safety',
    readTime: '3 min read',
    summary:
      'Keep automatic encrypted backups in a folder you choose on your phone, SD card, or USB drive — locked by 4 personal details so switching phones is simple and safe.',
    sections: [
      {
        heading: 'Automatic backups in your own folder — never our servers',
        paragraphs: [
          'GrowUrDhan never uploads your family’s wealth to any cloud server and blocks automatic Android cloud backup. Instead, you can open Settings → Encrypted Backup & Restore and pick any folder you own (on your phone, SD card, USB drive, or personal synced folder).',
          'Once enabled, GrowUrDhan automatically saves a new encrypted backup file (001, 002, 003…) whenever you update your records or change your passcode, and keeps your 5 most recent backups automatically.',
        ],
      },
      {
        heading: 'Protected by 4 personal details for safe phone-to-phone transfer',
        paragraphs: [
          'Even if someone copies your backup file, it cannot be opened without all 4 details of the primary account holder: Primary Email, App Passcode, PAN, and Date of Birth.',
          'When you move to a new phone, simply set up GrowUrDhan, open Settings → Encrypted Backup & Restore, pick your latest backup file, enter those 4 details, review the summary preview, and restore everything cleanly in one step.',
        ],
      },
    ],
  },
  {
    id: 'twelve-categories-indian-products',
    title: 'All 12 wealth categories & 81 Indian financial products explained',
    category: 'Investments',
    readTime: '3 min read',
    summary:
      'From PPF, NRE/NRO FDs, and T-Bills to Term Insurance, REITs, Gold Jewellery, and Credit Cards — see how every Indian household product has its own clean, tailored form.',
    sections: [
      {
        heading: 'Tailored forms without confusing clutter',
        paragraphs: [
          'Every Indian household holds a different mix of investments. GrowUrDhan organises 81 Indian products across 12 clear categories — with quick search so you can simply type "PPF", "NRE FD", "ULIP", or "Gold Loan" to jump straight to the right form.',
          'You never have to hunt through long bank dropdowns either — just type the name of your bank, cooperative bank, NBFC, insurer, or post office directly.',
        ],
      },
      {
        heading: 'Honest insurance & thoughtful nominee tracking',
        paragraphs: [
          'Term Insurance records your family’s life cover clearly for peace of mind while keeping ₹0 investment wealth so your net worth is never inflated. Meanwhile, ULIPs and Endowment plans track real fund or surrender value.',
          'Nominee tracking appears wherever nominees truly apply (bank deposits, mutual funds, shares, PPF/NPS, insurance, bonds) and stays neatly hidden on physical homes, gold jewellery, silver, and cash in hand.',
        ],
      },
    ],
  },
  {
    id: 'on-device-cas-parsing',
    title: 'How GrowUrDhan reads your PDF statements safely on your phone',
    category: 'Statements',
    readTime: '2 min read',
    summary:
      'Your CAMS, KFintech, CDSL, NSDL, and NPS PDFs open directly inside your phone — you never have to forward statements or passwords to any company.',
    sections: [
      {
        heading: 'Your statements never leave your phone',
        paragraphs: [
          'Many investment apps ask you to forward your monthly CAMS, CDSL, NSDL, or NPS PDFs — along with your PAN password — to their servers. GrowUrDhan works differently: everything happens privately right on your Android phone.',
          'Once you save your family profiles in the app, GrowUrDhan opens standard password-protected statements automatically using each member’s PAN (or first name and birth date for NPS), without sending anything over the internet.',
        ],
      },
      {
        heading: 'You stay in control before anything is saved',
        paragraphs: [
          'GrowUrDhan checks that each statement belongs to the right family member and verifies that the total matches what is printed on your statement before adding it to your records.',
        ],
      },
    ],
  },
  {
    id: 'read-only-gmail-sync',
    title: 'How optional Gmail Sync finds your monthly statements automatically',
    category: 'Gmail Sync',
    readTime: '2 min read',
    summary:
      'Connect one or more family Gmail accounts if you want GrowUrDhan to fetch official monthly statements automatically — strictly read-only and strictly from 5 official issuers.',
    sections: [
      {
        heading: 'Built for how Indian families actually use email',
        paragraphs: [
          'In many Indian households, one shared family email receives statements for Self, Spouse, and HUF — or one person gets Demat emails on one Gmail and NPS emails on another.',
          'GrowUrDhan lets you connect one or several Gmail accounts and choose which family members should sync automatically. You can turn it on or off anytime.',
        ],
      },
      {
        heading: 'Strictly limited to 5 official statement senders',
        paragraphs: [
          'GrowUrDhan only checks emails from 5 official issuers (CAMS, KFintech, NSDL, CDSL, and Protean NPS) from the last few months (default 3 months). It never looks at personal emails, OTPs, bank alerts, or chats.',
        ],
        bullets: [
          'Read-only access only: the app can never send, edit, move, or delete any email.',
          'Your Gmail sign-in permission is cleared from phone memory the moment you lock the app.',
          'If you ever remove and later re-add a family member, Gmail Sync cleanly re-discovers their latest statements without touching anyone else’s records.',
        ],
      },
    ],
  },
  {
    id: 'cross-source-deduplication',
    title: 'Why importing both CAMS and CDSL will never double-count your mutual funds',
    category: 'Accuracy',
    readTime: '2 min read',
    summary:
      'Many families receive both a CAMS email and a CDSL/NSDL eCAS email every month. GrowUrDhan matches your folios automatically so nothing is ever counted twice.',
    sections: [
      {
        heading: 'No more doubled mutual fund totals',
        paragraphs: [
          'CDSL and NSDL monthly statements often include the same mutual funds that also appear in your CAMS or KFintech statement. In ordinary spreadsheets or apps, importing both makes your wealth look twice as big by mistake.',
          'GrowUrDhan matches each mutual fund by family member, scheme, and folio number — while keeping regular folios separate from Demat mutual funds — so every investment is counted once.',
        ],
      },
      {
        heading: 'Smart handling of older statements and missing purchase prices',
        paragraphs: [
          'If you accidentally import an older month’s statement after a newer one, GrowUrDhan automatically skips the older copy instead of overwriting your latest numbers. And if one statement shows your purchase cost while another leaves it blank, GrowUrDhan fills in the missing purchase cost cleanly.',
        ],
      },
    ],
  },
  {
    id: 'family-huf-nominees',
    title: 'Tracking Self, Spouse, Children, HUF & Nominees in one place',
    category: 'Family',
    readTime: '2 min read',
    summary:
      'See the full household picture while keeping every person’s legal ownership, child guardian details, and nominee status crystal clear.',
    sections: [
      {
        heading: 'Clear ownership for every family member',
        paragraphs: [
          'Instead of mixing everyone’s investments into one confusing list, GrowUrDhan lets you add profiles for Yourself, your Spouse, Parents, Children (with a named Guardian), and your family HUF. Switch between the whole family view or any single member with one tap.',
        ],
      },
      {
        heading: 'Clean member management & nominee checks',
        paragraphs: [
          'When you import monthly statements, GrowUrDhan groups mutual funds under familiar Indian fund house names (like HDFC Mutual Fund or Nippon India Mutual Fund) and highlights which accounts have a nominee Registered and which ones are Not Registered.',
          'Need to remove a non-primary member? Deleting their profile cleanly removes only their own records while keeping every other family member’s data completely untouched.',
        ],
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    group: 'Basics',
    question: 'What investments, insurance, and loans can my family track in GrowUrDhan?',
    answer:
      'GrowUrDhan covers 81 Indian financial products across 12 clear categories: Shares & ETFs, Mutual Funds, Gold & Precious Metals (Jewellery, Coins, Bars, Silver, Digital Gold, SGB, EGR), Bank Deposits (Regular, Tax-Saving, NRE/NRO/FCNR FDs, NBFC FDs, Bank & Post Office RDs/TDs), Government Savings & Pension (PPF, EPF, VPF, SSY, SCSS, POMIS, NSC, KVP, NPS, APY), Bonds (G-Sec, T-Bills, SDL, Corporate Bonds, NCDs, RBI Bonds), Real Estate & Property, Property Securities (REIT, SM REIT, InvIT), Alternative Investments (AIF, PMS, Unlisted, Pre-IPO, ESOP, RSU, P2P), Insurance & Annuities (Term, ULIP, Endowment, Money-Back, Whole Life, Pensions), Cash & Bank Accounts (Savings, Current, NRE/NRO/RFC, Wallets, Cash), and Loans (Home, LAP, Car, Education, Gold, Personal, Business, Credit Cards, BNPL, Overdraft).',
  },
  {
    id: 'faq-2',
    group: 'Basics',
    question: 'Is GrowUrDhan a broker, investment adviser, or tax-filing app?',
    answer:
      'No. GrowUrDhan is purely a private family record-keeping app. It does not buy or sell investments, hold your money, suggest what to buy, or file income tax returns.',
  },
  {
    id: 'faq-3',
    group: 'Statements & Gmail',
    question: 'Is optional Gmail Sync safe? Will it read my personal emails?',
    answer:
      'Gmail Sync is completely optional and strictly read-only. If you turn it on, GrowUrDhan only checks emails from 5 official Indian statement senders (CAMS, KFintech, NSDL, CDSL, and Protean NPS). It can never read personal emails, never send or delete emails, and your statement PDFs are opened right on your phone without touching any server.',
  },
  {
    id: 'faq-4',
    group: 'Statements & Gmail',
    question: 'What if I import both CAMS and CDSL statements for the same mutual fund?',
    answer:
      'GrowUrDhan checks your folio numbers and dates automatically so the same mutual fund is never counted twice. If you accidentally add an older month’s statement, it safely skips the older file while keeping your latest numbers.',
  },
  {
    id: 'faq-5',
    group: 'Privacy & Backup',
    question: 'Can I back up my data or move it safely when I buy a new phone?',
    answer:
      'Yes! While GrowUrDhan still never uploads your wealth to our servers or Android Cloud Backup, you can turn on Optional Encrypted Backup in Settings and pick any folder you own (on your phone, SD card, USB drive, or personal synced folder). GrowUrDhan automatically saves your latest 5 encrypted backups, locked by 4 details — your Primary Email, Passcode, PAN, and Date of Birth. On a new phone, open Settings → Encrypted Backup & Restore, pick your backup file, verify those 4 details, preview what is inside, and restore everything cleanly.',
  },
  {
    id: 'faq-6',
    group: 'Privacy & Backup',
    question: 'How does GrowUrDhan protect my family’s privacy on my phone?',
    answer:
      'GrowUrDhan never asks for SMS, contacts, photos, location, or general storage permissions. Screenshots and recent-app previews are blocked by default, repeated wrong passcodes automatically pause for a safety wait time, and you can hide all rupee amounts in one tap whenever someone is sitting beside you. Fingerprint or face unlock is also optional (off by default).',
  },
  {
    id: 'faq-10',
    group: 'Privacy & Backup',
    question: 'What happens if I delete a family member and later add them back?',
    answer:
      'Deleting a non-primary family member removes only their own investments, accounts, goals, and statement records — leaving every other family member completely untouched. If you add them back later with Gmail Sync turned on, GrowUrDhan automatically discovers and imports their latest statements cleanly. Your primary Self profile and any parent assigned as a child’s guardian stay protected from accidental deletion.',
  },
  {
    id: 'faq-7',
    group: 'Pricing & Plans',
    question: 'Do I need to enter a credit card or UPI AutoPay to start the 90-day free trial?',
    answer:
      'No. Your 90-day free trial starts right away with no card, no UPI mandate, and no automatic charges. On Day 91, the app simply moves to the Free Forever plan and all your saved family records stay safe and accessible.',
  },
  {
    id: 'faq-8',
    group: 'Pricing & Plans',
    question: 'How does the ₹20/month Pro Monthly plan and yearly free PDF limit work?',
    answer:
      'Pro Monthly is ₹20/month (inclusive of applicable taxes), with billing handled as per Google Play policy — and you can cancel anytime in Google Play Subscriptions. On Free Forever, you get 3 free manual PDF statement imports every Indian Financial Year (April 1 to March 31) plus unlimited manual entries. PDFs imported during your 90-day free trial do not reduce your Free Forever limit. If you subscribe to Pro Monthly, import 3 or more PDFs, and later cancel back to Free Forever in the same Financial Year, free PDF imports pause until the automatic April 1 reset.',
  },
  {
    id: 'faq-9',
    group: 'Availability',
    question: 'Where can I download GrowUrDhan for Android?',
    answer:
      'GrowUrDhan is preparing for its official Google Play Store launch for Android phones (Android 8.0 and above). We never offer unofficial download files on this website — the official Google Play link will be added right here once it goes live.',
  },
];

export const LEGAL_DOCUMENTS: Record<LegalDocument['id'], LegalDocument> = {
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    versionTag: 'v2.2 · Republic of India',
    subtitle:
      'Simple, clear legal terms governing your use of the GrowUrDhan Android app and www.growurdhan.com.',
    sections: [
      {
        heading: '1. Eligibility & Adding Family, Child, or HUF Details',
        paragraphs: [
          'By using GrowUrDhan, you confirm that you are at least 18 years old and legally able to enter into a contract under the Indian Contract Act, 1872. When you enter details for a spouse, adult family member, minor child (as lawful guardian), or Hindu Undivided Family (as Karta or authorised member), you confirm that you have lawful permission and consent under applicable Indian law including the Digital Personal Data Protection Act, 2023 (DPDP Act).',
        ],
      },
      {
        heading: '2. Record-Keeping App Only — Not Financial, Tax, or Legal Advice',
        paragraphs: [
          'GrowUrDhan is strictly a private personal and family financial record-keeping app. GrowUrDhan is NOT a SEBI-registered investment adviser, portfolio manager, stockbroker, depository, Registrar & Transfer Agent (RTA), bank, insurer, or Chartered Accountant / tax-filing service. Nothing in the app or on this website is investment, financial, legal, or tax advice.',
        ],
      },
      {
        heading: '3. Phone-Only Storage, Zero Cloud Servers & User-Controlled Encrypted Backup',
        paragraphs: [
          'All family records, PAN/PRAN/CAS IDs, accounts, insurance details, and investment history are stored strictly in encrypted local storage on your Android phone. GrowUrDhan operates no cloud database for your household wealth and disables automatic Android OS cloud backup.',
          'You may optionally turn on Encrypted Backup & Restore in Settings to save automatic encrypted backups (retaining your latest 5 files) to a folder you choose on your device, SD card, USB drive, or personal storage. Each backup is encrypted using four primary credentials (Primary Email, Vault Passcode active when saved, PAN, and Date of Birth). Because GrowUrDhan never holds a copy of your data or credentials, losing your device without a valid encrypted backup and matching credentials — or losing both your Passcode and Offline Recovery Code — will permanently erase your records.',
        ],
      },
      {
        heading: '4. Device Security, Permissions & Google Play Billing',
        paragraphs: [
          'GrowUrDhan protects your records on your phone with strong local encryption, crash-safe atomic saves, progressive wait timers after repeated wrong passcodes, default screenshot and recent-apps blocking, read-only account name and email display on the lock screen, optional fingerprint/face unlock (off by default), and a printable Offline Recovery Code PDF. GrowUrDhan does not request SMS, Contacts, Location, or general Storage permissions. Paid subscriptions are billed through Google Play as per Google Play policy.',
        ],
      },
      {
        heading: '5. Official Market Prices Disclaimer',
        paragraphs: [
          'Daily end-of-day prices fetched from official public sources — including AMFI, NSE, and BSE — are shown strictly "AS IS" without guarantee of uninterrupted availability or completeness.',
        ],
      },
      {
        heading: '6. Optional Read-Only Gmail Statement Sync & Google API Limited Use',
        paragraphs: [
          'If you choose to turn on Gmail Statement Sync, GrowUrDhan requests strictly read-only Gmail permission, looks only for emails from the 5 official Indian statement issuers (CAMS, KFintech, NSDL, CDSL, and Protean NPS), keeps your Gmail session token only in temporary phone memory (cleared immediately when the app locks), and never sends any Gmail data to GrowUrDhan or third-party servers. GrowUrDhan’s use of Google APIs strictly follows the Google API Services User Data Policy, including the Limited Use requirements.',
        ],
      },
      {
        heading: '7. 90-Day Free Trial, Free Forever & ₹20/month Pro Plan',
        paragraphs: [
          'Every new user starts with a 90-Day Free Trial with all features unlocked and no payment details or mandate required upfront. After 90 days, the app moves smoothly to the Free Forever plan with zero surprise charges and all your existing family records intact.',
          'The optional Pro Monthly plan costs ₹20/month (inclusive of applicable taxes), billed through Google Play as per Google Play policy. You can manage or cancel your subscription anytime directly in Google Play → Payments & Subscriptions → Subscriptions. Refunds are governed by Google Play policy.',
          'Free Forever includes up to 3 manual PDF statement imports per Indian Financial Year (April 1 – March 31) and excludes automatic Gmail Sync. PDFs imported during the 90-Day Free Trial do not use up your Free Forever yearly allowance. PDFs imported while on Pro Monthly do count toward that Financial Year’s tally — if you import 3 or more PDFs on Pro Monthly and cancel back to Free Forever in the same Financial Year, free PDF imports pause until the April 1 reset.',
        ],
      },
      {
        heading: '8. Statement Reading & Open-Source Libraries',
        paragraphs: [
          'On-device PDF statement reading uses open-source libraries (casparser under the MIT License and pypdfium2 under Apache 2.0 / BSD-3-Clause), provided "AS IS". Because registrar PDF formats can change without notice, please review statement totals and family member assignments before confirming imports.',
        ],
      },
      {
        heading: '9. Personal Use Licence',
        paragraphs: [
          'GrowUrDhan grants you a personal, non-transferable licence to use the app for private household record-keeping. Commercial redistribution or tampering with app billing controls is not permitted.',
        ],
      },
      {
        heading: '10. Disclaimer of Warranties',
        paragraphs: [
          'To the fullest extent permitted by Indian law, GrowUrDhan is provided "AS IS" and "AS AVAILABLE" without express or implied warranties of accuracy, fitness for a particular purpose, or uninterrupted operation.',
        ],
      },
      {
        heading: '11. Limitation of Liability & Responsibility',
        paragraphs: [
          'To the maximum extent permitted by law, GrowUrDhan’s total liability relating to use of the app shall not exceed the subscription fees actually paid by you in the 12 months before the claim (or ₹500 if on Free Forever or Trial). You remain responsible for having permission to enter any other family member’s personal details and for safeguarding your encrypted backups and recovery code.',
        ],
      },
      {
        heading: '12. Updates & Governing Law',
        paragraphs: [
          'Important updates to these Terms will be shown clearly inside the app for your review and acceptance. These Terms are governed by the laws of the Republic of India, subject to the jurisdiction of competent courts in India.',
        ],
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy & Gmail Limited Use',
    versionTag: 'Aligned with Indian DPDP Act 2023 & Google API Policy',
    subtitle:
      'How GrowUrDhan keeps your family’s financial life private on your phone, secures optional folder backups, and complies with Google’s Gmail security rules.',
    sections: [
      {
        heading: '1. No Cloud Database & No Website Tracking',
        paragraphs: [
          'www.growurdhan.com is a simple informational website. It does not ask for your email, phone number, PAN, or financial files, and uses no advertising trackers.',
          'Inside the GrowUrDhan Android app, all family member profiles, investments, insurance policies, loans, nominees, and goals are stored strictly on your own phone inside an encrypted local database. Your primary name and email are shown read-only on the lock screen solely to identify your local vault.',
        ],
      },
      {
        heading: '2. Zero Android Cloud Backup & Optional User-Controlled Folder Backup',
        paragraphs: [
          'GrowUrDhan disables Android automatic cloud backup and never sends a copy of your wealth to any GrowUrDhan server.',
          'If you turn on Encrypted Backup & Restore in Settings, encrypted backup files are written directly to the folder you pick via Android’s system folder picker (no broad storage permission required), protected by 4 personal details (Primary Email, Passcode, PAN, and Date of Birth). You remain in complete control of that folder at all times.',
        ],
      },
      {
        heading: '3. Private On-Device Statement Reading',
        paragraphs: [
          'Monthly PDF statements from CAMS, KFintech, NSDL, CDSL, and Protean NPS are unlocked and read right inside your phone. Neither the PDF file nor your password ever leaves your device.',
        ],
      },
      {
        heading: '4. Optional Gmail Statement Sync — Google API Services Limited Use Policy',
        paragraphs: [
          'Gmail Statement Sync is completely optional. If you choose to connect one or more Gmail accounts:',
        ],
        bullets: [
          'Read-Only Access: GrowUrDhan only asks for read-only Gmail access. It can never send, edit, move, or delete your emails.',
          'Only 5 Official Senders: The app strictly searches only for donotreply@camsonline.com, samfS@kfintech.com, NSDL-CAS@nsdl.co.in, eCAS@cdslstatement.com, and nps-statements@mailer.proteantech.in within your chosen date range (default last 3 months).',
          'Direct Phone-to-Google Connection: Statement attachments are read directly on your phone — no email content or sign-in tokens ever pass through a GrowUrDhan server.',
          'Cleared on Lock: Your temporary Gmail sign-in token is kept only in active memory and cleared immediately when you lock the app.',
          'Google Limited Use Compliance: GrowUrDhan’s use of information received from Google APIs strictly adheres to the Google API Services User Data Policy, including the Limited Use requirements — never used for ads, profiling, selling data, or training AI models.',
        ],
      },
      {
        heading: '5. Official Market Prices & Google Play Billing',
        paragraphs: [
          'When you tap refresh, the app downloads official public end-of-day prices from AMFI, NSE, and BSE without sending your holdings or personal details.',
          'Optional Pro Monthly subscriptions (₹20/month) are billed through Google Play as per Google Play policy; GrowUrDhan never sees your bank card or UPI details.',
        ],
      },
    ],
  },
  'open-source': {
    id: 'open-source',
    title: 'Open-Source Notices & Attributions',
    versionTag: 'Licences & Credits',
    subtitle:
      'GrowUrDhan gratefully acknowledges the open-source libraries that help read Indian financial statements and secure your local database privately on your phone.',
    sections: [
      {
        heading: 'casparser — MIT License',
        paragraphs: [
          'Copyright © Sandeep Somasekharan (codereverser/casparser). Used privately inside the Android app to read mutual fund and Demat statements from CAMS, KFintech, NSDL, and CDSL.',
          'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to deal in the Software without restriction, subject to inclusion of the copyright and permission notice. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.',
        ],
      },
      {
        heading: 'pypdfium2 — Apache License 2.0 / BSD-3-Clause',
        paragraphs: [
          'Used on-device to unlock and read password-protected PDF statements locally inside the app, provided "AS IS" without warranty of any kind.',
        ],
      },
      {
        heading: 'Fonts, Local Encryption & Android Components',
        paragraphs: [
          'Uses Plus Jakarta Sans (SIL Open Font License 1.1), JetBrains Mono (SIL Open Font License 1.1), SQLCipher for Android (BSD-style licence), and AndroidX Jetpack libraries (Apache License 2.0).',
        ],
      },
    ],
  },
  'delete-account': {
    id: 'delete-account',
    title: 'Delete Account & Phone Data',
    versionTag: 'No Cloud Account · Instant Control',
    subtitle:
      'Because GrowUrDhan never creates a cloud account or stores your wealth on any server, deleting your data is instant and completely in your hands.',
    sections: [
      {
        heading: 'How to permanently delete all your GrowUrDhan data',
        paragraphs: [
          'Follow these simple steps on your Android phone and Google Account to remove everything completely:',
        ],
        steps: [
          'Delete app data on your phone: Open Android Settings → Apps → GrowUrDhan → Storage → Clear Storage (or simply uninstall GrowUrDhan). This permanently erases all saved family records from your phone.',
          'Delete any local encrypted backup files (if you enabled Backup): Open the backup folder you chose on your phone, SD card, or USB drive and delete the GrowUrDhan backup files.',
          'Delete your Recovery Code PDF: Delete any Recovery Code PDF you saved on your phone or shred any printed paper copy.',
          'Disconnect optional Gmail Sync (if you turned it on): Disconnect inside GrowUrDhan Settings → Gmail Sync before uninstalling, or remove permission anytime in Google Account → Security → Third-party apps & services.',
          'Cancel optional Pro Monthly plan (if subscribed): Open Google Play → Payments & Subscriptions → Subscriptions → GrowUrDhan and cancel as per Google Play policy.',
        ],
      },
    ],
  },
};

export function formatInrLakhs(lakhs: number, masked = false): string {
  if (masked) return '₹ •••••';
  const abs = Math.abs(lakhs);
  const sign = lakhs < 0 ? '-' : '';
  if (abs === 0) return '₹0';
  if (abs >= 100) {
    return `${sign}₹${(abs / 100).toFixed(2)} Cr`;
  }
  return `${sign}₹${abs.toFixed(1)} L`;
}

export function formatInrFull(lakhs: number, masked = false): string {
  if (masked) return '₹ ••,••,•••';
  const rupees = Math.round(lakhs * 100000);
  const sign = rupees < 0 ? '-' : '';
  return `${sign}₹ ${Math.abs(rupees).toLocaleString('en-IN')}`;
}
