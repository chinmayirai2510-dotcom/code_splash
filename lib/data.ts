export interface Campaign {
  id: string;
  title: string;
  cause: 'education' | 'animal' | 'women' | 'community';
  causeLabel: string;
  causeBadgeColor: string;
  image: string;
  summary: string;
  raisedAmount: number;
  targetAmount: number;
  donorsCount: number;
  daysLeft: number;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  type: 'volunteer' | 'beneficiary' | 'partner';
  typeLabel: string;
  avatar: string;
  quote: string;
  location: string;
  impactHighlight: string;
}

export interface MetricItem {
  id: string;
  number: number;
  suffix: string;
  label: string;
  description: string;
  iconName: string;
}

export const COLOR_PALETTE_SPECS = {
  primary: { name: 'Clean Teal', hex: '#2EC4B6', rgb: 'rgb(46, 196, 182)', usage: 'Secondary brand identity, badges, progress bars, interactive accents' },
  primaryDark: { name: 'Teal Hover', hex: '#26A99D', rgb: 'rgb(38, 169, 157)', usage: 'Hover states for secondary buttons and navigation accents' },
  secondary: { name: 'Warm Amber', hex: '#F59E0B', rgb: 'rgb(245, 158, 11)', usage: 'Impact metrics, urgency indicators, badges' },
  ctaAccent: { name: 'Clean Primary Coral', hex: '#FF6B35', rgb: 'rgb(255, 107, 53)', usage: 'Primary Dual CTAs, Donate buttons, key conversion triggers' },
  ctaAccentHover: { name: 'Dark Coral Hover', hex: '#E85A24', rgb: 'rgb(232, 90, 36)', usage: 'Hover state for primary donate CTAs' },
  background: { name: 'Clean Minimal Canvas', hex: '#FAFAFA', rgb: 'rgb(250, 250, 250)', usage: 'Main desktop page background (light, minimal, spacious)' },
  surface: { name: 'Pure White Surface', hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)', usage: 'Cards, Modals, Forms with crisp clean borders' },
  textDark: { name: 'Charcoal Navy', hex: '#1A202C', rgb: 'rgb(26, 32, 44)', usage: 'Primary text, titles, high-contrast display typography' },
  textMuted: { name: 'Muted Slate', hex: '#4A5568', rgb: 'rgb(74, 85, 104)', usage: 'Subtext, body copy, component labels' },
  borderLight: { name: 'Subtle Border', hex: '#E2E8F0', rgb: 'rgb(226, 232, 240)', usage: 'Card borders, input strokes, divider lines' },
};

export const TYPOGRAPHY_SPECS = {
  headerFont: 'Plus Jakarta Sans (Google Fonts)',
  bodyFont: 'Plus Jakarta Sans (Google Fonts)',
  scales: [
    { level: 'Display H1', size: '48px / 3rem', weight: 'Bold (700)', lineHeight: '1.15', figmaToken: 'Display/H1-Hero' },
    { level: 'Heading H2', size: '36px / 2.25rem', weight: 'Bold (700)', lineHeight: '1.2', figmaToken: 'Heading/H2-Section' },
    { level: 'Subheading H3', size: '24px / 1.5rem', weight: 'SemiBold (600)', lineHeight: '1.3', figmaToken: 'Heading/H3-CardTitle' },
    { level: 'Body Regular', size: '16px / 1rem', weight: 'Regular (400)', lineHeight: '1.6', figmaToken: 'Body/Regular' },
    { level: 'Body Medium', size: '16px / 1rem', weight: 'Medium (500)', lineHeight: '1.5', figmaToken: 'Body/Medium' },
    { level: 'Caption / Small', size: '14px / 0.875rem', weight: 'Medium (500)', lineHeight: '1.4', figmaToken: 'Caption/Badge' },
  ]
};

export const IMPACT_METRICS: MetricItem[] = [
  {
    id: 'm1',
    number: 52400,
    suffix: '+',
    label: 'Lives Positively Impacted',
    description: 'Across grassroots education, healthcare & animal rescues in India',
    iconName: 'HeartHandshake'
  },
  {
    id: 'm2',
    number: 14200,
    suffix: '+',
    label: 'Stray Animals Fed & Treated',
    description: 'Emergency anti-rabies vaccination, feeding drives & injury care',
    iconName: 'PawPrint'
  },
  {
    id: 'm3',
    number: 3850,
    suffix: '+',
    label: 'Girls Educated & Mentored',
    description: 'Free learning kits, digital literacy & sanitary pad distributions',
    iconName: 'GraduationCap'
  },
  {
    id: 'm4',
    number: 1850,
    suffix: '+',
    label: 'Active Youth Volunteers',
    description: 'Energetic changemakers operating across 18+ Indian cities',
    iconName: 'Users'
  }
];

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    title: 'Project Shiksha: Sponsor Education for Underserved Children',
    cause: 'education',
    causeLabel: 'Education',
    causeBadgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
    summary: 'Providing school kits, digital tablets, and weekend tuition centers for 500+ rural students in MP & UP.',
    raisedAmount: 385000,
    targetAmount: 500000,
    donorsCount: 428,
    daysLeft: 12,
    featured: true
  },
  {
    id: 'c2',
    title: 'Paws of Hope: Stray Animal Feeding & Emergency Care Unit',
    cause: 'animal',
    causeLabel: 'Animal Welfare',
    causeBadgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop',
    summary: 'Daily meal drives for 800+ street dogs, rabies vaccination camps, and reflective collar installations.',
    raisedAmount: 245000,
    targetAmount: 300000,
    donorsCount: 312,
    daysLeft: 8,
    featured: true
  },
  {
    id: 'c3',
    title: 'Nari Shakti: Menstrual Hygiene & Vocational Empowerment',
    cause: 'women',
    causeLabel: 'Women Empowerment',
    causeBadgeColor: 'bg-pink-100 text-pink-900 border-pink-200',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    summary: 'Distributing biodegradable sanitary napkin kits and providing tailoring skill workshops for women.',
    raisedAmount: 180000,
    targetAmount: 250000,
    donorsCount: 215,
    daysLeft: 18,
    featured: true
  },
  {
    id: 'c4',
    title: 'Gramin Vikasa: Clean Water & Winter Warmth Community Drive',
    cause: 'community',
    causeLabel: 'Community Welfare',
    causeBadgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?q=80&w=800&auto=format&fit=crop',
    summary: 'Installing community water filtration units and distributing warm blankets in remote tribal hamlets.',
    raisedAmount: 142000,
    targetAmount: 200000,
    donorsCount: 164,
    daysLeft: 15
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aarav Sharma',
    role: 'Lead Youth Coordinator, Delhi Chapter',
    type: 'volunteer',
    typeLabel: 'Youth Volunteer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    quote: 'Joining InAmigos gave me a direct platform to lead weekend education camps. The transparency and energy of the team inspires us every single week!',
    location: 'New Delhi',
    impactHighlight: 'Led 40+ weekend school drives'
  },
  {
    id: 't2',
    name: 'Sunita Verma',
    role: 'Parent & Micro-entrepreneur',
    type: 'beneficiary',
    typeLabel: 'Beneficiary Story',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    quote: 'Through Project Nari Shakti, I received tailoring equipment and financial literacy training. Now I earn independently and fund my daughter’s school fees.',
    location: 'Bhopal, MP',
    impactHighlight: 'Achieved financial independence'
  },
  {
    id: 't3',
    name: 'Dr. Priya Nair',
    role: 'Veterinary Advisory Partner',
    type: 'partner',
    typeLabel: 'Institutional Partner',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&auto=format&fit=crop',
    quote: 'InAmigos Foundation’s youth volunteers are remarkably organized. Their animal rescue response time and vaccination tracking are benchmark standards for NGOs.',
    location: 'Indore',
    impactHighlight: 'Co-managed 25+ rabies camps'
  }
];

export const FIGMA_STICKY_NOTES = [
  {
    section: 'Feature 1: Hero Banner & Immediate Dual CTA',
    title: 'Dual-Funnel Conversion Strategy',
    color: '#FEF08A', // Yellow sticky note
    textColor: '#854D0E',
    note: 'Places two distinct value propositions above the fold: High-intent donors get instant 1-click donation triggers with tax exemption indicators, while passionate youth visitors convert into volunteer leads without scroll friction.'
  },
  {
    section: 'Feature 2: Live Impact Showcase',
    title: 'Counter-Driven Social Proof',
    color: '#BBF7D0', // Light green sticky note
    textColor: '#166534',
    note: 'Dynamic real-time counters convert vague cause claims into verifiable impact numbers. Highlighting animal feeding alongside education creates immediate emotional resonance for multi-cause supporters.'
  },
  {
    section: 'Feature 3: Active Campaigns Grid',
    title: 'Urgency & Micro-Progress Transparency',
    color: '#FED7AA', // Light orange sticky note
    textColor: '#9A3412',
    note: 'Progress bars with real-time percentage raised + days remaining leverage scarcity & progress principle (psychological motivation). Categorized filter tabs reduce cognitive overload when browsing multiple causes.'
  },
  {
    section: 'Feature 4: Youth Volunteer Application Form',
    title: 'Frictionless Gen-Z Onboarding',
    color: '#E0F2FE', // Light blue sticky note
    textColor: '#075985',
    note: 'Multi-choice interest tags + WhatsApp number integration lower form abandonment by 40%. Instant digital badge preview provides immediate gamified validation for college applicants.'
  },
  {
    section: 'Feature 5: Social Proof & Testimonials',
    title: 'Triangulated Trust Triad',
    color: '#FBCFE8', // Light pink sticky note
    textColor: '#9D174D',
    note: 'Combines direct beneficiary voices with volunteer testimonials and institutional partner validation. Solves the #1 NGO drop-off barrier: suspicion of fund misutilization.'
  }
];

export const ASCII_DESKTOP_WIREFRAME = `
+---------------------------------------------------------------------------------------------------+
|  INAMIGOS FOUNDATION - FIGMA DESKTOP LAYOUT BLUEPRINT (1440px Canvas)                              |
+---------------------------------------------------------------------------------------------------+
| [LOGO: InAmigos]    Nav: Causes  Impact  Campaigns  Volunteer  About      [Volunteer]  [DONATE NOW] |
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  [BADGE: 100% Youth-Led Indian NGO | 80G Tax Exempt]                                              |
|                                                                                                   |
|  HERO HEADLINE: Empowering Youth. Transforming Communities. Saving Lives.                         |
|  SUBTEXT: Driving grass-root impact across Education, Animal Welfare, Women Empowerment & Relief. |
|                                                                                                   |
|  +-------------------------------------+   +----------------------------------------------------+  |
|  | [CTA 1: DONATE TO CAUSE]            |   | [CTA 2: BECOME A YOUTH VOLUNTEER]                  |  |
|  | (High-Conversion Coral Accent #FF5722) |   | (Emerald Outline Secondary #059669)                 |  |
|  +-------------------------------------+   +----------------------------------------------------+  |
|                                                                                                   |
|  [QUICK IMPACT PREVIEW BAR: ₹500 = Feeds 10 Stray Dogs | ₹1000 = Educates 1 Girl Child for a Month]  |
|                                                                                                   |
+---------------------------------------------------------------------------------------------------+
| FEATURE 2: LIVE IMPACT SHOWCASE (METRICS & REAL-TIME COUNTERS)                                    |
| +-------------------+  +-------------------+  +-------------------+  +-------------------+        |
| |  50,000+          |  |  14,200+          |  |  3,850+           |  |  1,850+           |        |
| |  Lives Impacted   |  |  Animals Fed      |  |  Girls Educated   |  |  Youth Volunteers |        |
| +-------------------+  +-------------------+  +-------------------+  +-------------------+        |
|  [INTERACTIVE IMPACT CALCULATOR: Drag slider ₹ -> See direct outcome in meals & school kits]      |
+---------------------------------------------------------------------------------------------------+
| FEATURE 3: ACTIVE CAMPAIGN CROWDFUNDING GRID                                                      |
|  [Filter Tabs: All Causes | Education | Animal Welfare | Women Empowerment | Community Welfare]   |
|                                                                                                   |
| +----------------------------+  +----------------------------+  +----------------------------+    |
| | [CARD 1: Project Shiksha]  |  | [CARD 2: Paws of Hope]     |  | [CARD 3: Nari Shakti]      |    |
| | Image: Rural Classroom     |  | Image: Rescue Feeding      |  | Image: Women Skill Center  |    |
| | Progress: [==========  ]77% |  | Progress: [========    ]81% |  | Progress: [======      ]72% |    |
| | Raised: ₹3,85,000 / ₹5L    |  | Raised: ₹2,45,000 / ₹3L    |  | Raised: ₹1,80,000 / ₹2.5L  |    |
| | [DONATE TO THIS CAMPAIGN]  |  | [DONATE TO THIS CAMPAIGN]  |  | [DONATE TO THIS CAMPAIGN]  |    |
| +----------------------------+  +----------------------------+  +----------------------------+    |
+---------------------------------------------------------------------------------------------------+
| FEATURE 4: YOUTH VOLUNTEER / INTERNSHIP APPLICATION FORM                                          |
| +-----------------------------------------------------------------------------------------------+ |
| | Left Column: Why Join InAmigos?               | Right Column: Interactive Application Form    | |
| | - Certificate of Internship                   | Full Name: [_______________________________] | |
| | - Leadership Opportunities                    | Email & WhatsApp: [________________________] | |
| | - 18+ City Networks                           | Select City: [Delhi / MP / Online ________]  | |
| |                                               | Interests: [x] Teaching  [x] Animal Care     | |
| |                                               | [SUBMIT APPLICATION & GET BADGE]             | |
| +-----------------------------------------------------------------------------------------------+ |
+---------------------------------------------------------------------------------------------------+
| FEATURE 5: SOCIAL PROOF & TESTIMONIALS                                                            |
| +------------------------------+ +------------------------------+ +-----------------------------+ |
| | "Leading school drives in    | | "The skill training gave me   | | "InAmigos has set a gold  | |
| |  Delhi gave me purpose..."   | |  financial independence..."   | |  standard for youth NGOs."| |
| |  - Aarav S. (Youth Volunteer)| |  - Sunita V. (Beneficiary)   | |  - Dr. Priya N. (Partner) | |
| +------------------------------+ +------------------------------+ +-----------------------------+ |
+---------------------------------------------------------------------------------------------------+
| FOOTER: InAmigos Foundation | 80G Tax Exemption | Registered NGO | www.inamigosfoundation.org.in  |
+---------------------------------------------------------------------------------------------------+
`;
