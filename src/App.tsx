import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Shield,
  Code2,
  ShoppingBag,
  RefreshCw,
  Workflow,
  Terminal,
  Megaphone,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Menu,
  X,
  Search,
  Calendar,
  Clock,
  Layers,
  Cpu,
  Target,
  Zap,
  Award,
  TrendingUp,
  Compass,
  Wrench,
  HeadphonesIcon,
  Building2,
  GraduationCap,
  Sprout,
  HeartPulse,
  Briefcase,
  Home,
  Truck,
  Utensils,
  Rocket,
  Landmark,
  ExternalLink,
  Mail,
  MessageSquare,
  AlertCircle,
  Sparkles,
  ChevronRight,
  FileText,
  Scale,
  Share2,
  Check,
  SlidersHorizontal,
  Database,
  Globe,
  BarChart3,
  Settings,
  TerminalSquare,
  BookOpen,
} from 'lucide-react';

// ============================================================================
// TYPES & DOMAIN INTERFACES
// ============================================================================

type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/services/web-development'
  | '/services/ecommerce-solutions'
  | '/services/digital-transformation'
  | '/services/business-automation'
  | '/services/software-development'
  | '/services/social-media-management-digital-marketing'
  | '/solutions'
  | '/process'
  | '/insights'
  | '/contact'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | `/insights/${string}`;

type ActiveServiceSlug =
  | 'web-development'
  | 'ecommerce-solutions'
  | 'digital-transformation'
  | 'business-automation'
  | 'software-development'
  | 'social-media-management-digital-marketing';

interface ServiceItem {
  id: ActiveServiceSlug;
  route: RoutePath;
  title: string;
  shortTitle: string;
  division: 'Digital Development' | 'Digital Growth and Transformation';
  tagline: string;
  shortDescription: string;
  overview: string;
  problemsAddressed: string[];
  offerings: string[];
  benefits: string[];
  technologies: string[];
  relatedSlugs: ActiveServiceSlug[];
  iconName: 'code' | 'cart' | 'refresh' | 'workflow' | 'terminal' | 'megaphone';
}

interface SolutionCategory {
  id: string;
  title: string;
  division: string;
  summary: string;
  capabilities: string[];
  framingNote: string;
}

interface ProcessStage {
  step: number;
  title: string;
  summary: string;
  deliverables: string[];
}

type BlogCategory =
  | 'All'
  | 'Website Development'
  | 'Artificial Intelligence'
  | 'Business Automation'
  | 'E-commerce'
  | 'Digital Transformation'
  | 'Software Development'
  | 'Digital Marketing'
  | 'Social Media Management'
  | 'Technology for SMEs'
  | 'Business Growth';

interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'All'>;
  publishedDate: string;
  readTime: string;
  featured: boolean;
  isSampleContent: boolean;
  content: string[];
  relatedSlugs: string[];
}

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  companyName: string;
  serviceRequired: string;
  budget: string;
  currency: string;
  projectDescription: string;
}

// ============================================================================
// DATA CONSTANTS (NO FABRICATED STATS, TESTIMONIALS, OR ADDRESSES)
// ============================================================================

const PARENT_COMPANY = {
  name: 'Ausinko Global Resources Ltd.',
  motto: 'Transforming Resources Into Global Values, Soaring In Dominion.',
  website: 'https://ui-ausinko-ltd.com',
  supportEmail: 'Support@ui-ausinko-ltd.com',
};

const CORPORATE_FAMILY = [
  {
    name: 'AUSEN',
    domain: 'Commerce and Lifestyle',
    description: 'Specialised brand focused on commerce and lifestyle offerings.',
  },
  {
    name: 'AUSHIELD',
    domain: 'Technology and Digital Solutions',
    description: 'Dedicated technology, software, automation, and digital growth brand.',
    isCurrent: true,
  },
  {
    name: 'Mma-Aku',
    domain: 'Agriculture',
    description: 'Specialised brand operating within agricultural initiatives.',
  },
];

const NAV_ITEMS: { label: string; route: RoutePath; hasDropdown?: boolean }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Services', route: '/services', hasDropdown: true },
  { label: 'Solutions', route: '/solutions' },
  { label: 'Our Process', route: '/process' },
  { label: 'Insights', route: '/insights' },
  { label: 'Contact Us', route: '/contact' },
];

const ACTIVE_SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    route: '/services/web-development',
    title: 'Website Design & Development',
    shortTitle: 'Website Design & Development',
    division: 'Digital Development',
    tagline: 'MODERN WEBSITES ENGINEERED FOR CLARITY, SPEED, AND CONVERSION.',
    shortDescription:
      'Responsive corporate websites, web platforms, and structured digital presence built for usability, performance, and search visibility.',
    overview:
      'AUSHIELD designs and builds clean, responsive, and maintainable websites tailored to organisational objectives. Rather than treating a website as a static digital brochure, we structure information architecture, performance, and user journeys around clear business goals.',
    problemsAddressed: [
      'Outdated or slow websites that fail to communicate credibility or retain visitors',
      'Fragmented layouts that break or frustrate users across mobile and desktop screens',
      'Unclear conversion paths and weak search engine visibility',
      'Difficult content structures that slow down internal team updates',
    ],
    offerings: [
      'Corporate and business website design and development',
      'Responsive front-end engineering across screen sizes',
      'Landing page architecture and conversion-focused layouts',
      'Content management and modular component systems',
      'Technical SEO foundations, semantic structure, and metadata',
      'Performance optimisation and accessibility alignment',
    ],
    benefits: [
      'Clearer brand presentation and stronger visitor trust',
      'Faster page responsiveness and smoother cross-device usability',
      'Scalable foundation ready for future features and integrations',
      'Measurable inquiry and lead capture pathways',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Semantic HTML5', 'REST APIs'],
    relatedSlugs: ['ecommerce-solutions', 'social-media-management-digital-marketing', 'software-development'],
    iconName: 'code',
  },
  {
    id: 'ecommerce-solutions',
    route: '/services/ecommerce-solutions',
    title: 'E-commerce Solutions',
    shortTitle: 'E-commerce Solutions',
    division: 'Digital Development',
    tagline: 'PRACTICAL DIGITAL STOREFRONTS BUILT FOR SMOOTH BUYING EXPERIENCES.',
    shortDescription:
      'Structured online storefronts, product catalogues, checkout flows, and operational integrations supporting digital commerce.',
    overview:
      'AUSHIELD develops e-commerce solutions that help businesses present products clearly, guide customers through straightforward purchasing journeys, and connect online orders with operational workflows.',
    problemsAddressed: [
      'Complicated or high-friction checkout flows that cause cart abandonment',
      'Disorganised product catalogues and unclear variant presentation',
      'Manual order tracking and disconnected inventory or customer records',
      'Mobile shopping experiences that feel cramped or slow',
    ],
    offerings: [
      'Custom and tailored e-commerce storefront development',
      'Product catalogue structure, filtering, and search usability',
      'Cart and checkout workflow design and implementation',
      'Payment gateway and order notification integration readiness',
      'Customer account views and order status workflows',
      'Storefront speed and mobile commerce optimisation',
    ],
    benefits: [
      'Streamlined path from product discovery to order completion',
      'Clearer merchandising and product information hierarchy',
      'Reduced manual coordination between sales and fulfilment',
      'Adaptable storefront architecture as product lines expand',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Payment Gateways', 'Webhooks', 'Headless Commerce APIs'],
    relatedSlugs: ['web-development', 'business-automation', 'social-media-management-digital-marketing'],
    iconName: 'cart',
  },
  {
    id: 'digital-transformation',
    route: '/services/digital-transformation',
    title: 'Digital Transformation',
    shortTitle: 'Digital Transformation',
    division: 'Digital Growth and Transformation',
    tagline: 'ALIGNING PROCESSES, TOOLS, AND WORKFLOWS WITH MODERN OPERATIONS.',
    shortDescription:
      'Practical modernisation of manual workflows, legacy operational habits, and fragmented digital tools into cohesive systems.',
    overview:
      'Digital transformation at AUSHIELD focuses on practical operational improvement rather than adopting technology for its own sake. We help organisations transition away from scattered spreadsheets, manual handoffs, and siloed tools toward connected digital operations.',
    problemsAddressed: [
      'Heavy reliance on manual paperwork, spreadsheets, and ad-hoc messaging',
      'Disconnected tools causing duplicated effort and inconsistent data',
      'Slow internal approval or service delivery handoffs',
      'Lack of visibility into operational status across teams',
    ],
    offerings: [
      'Current-state workflow and operational process mapping',
      'Digital tool consolidation and workspace standardisation',
      'Phased modernisation roadmaps tailored to organisational capacity',
      'Structured data handoffs between departments and systems',
      'Team onboarding support for newly adopted workflows',
    ],
    benefits: [
      'Improved operational visibility and coordination across teams',
      'Fewer bottlenecks caused by manual or fragmented steps',
      'Phased adoption that respects day-to-day business continuity',
      'Stronger foundation for automation and custom software',
    ],
    technologies: ['Google Workspace', 'Cloud Workflows', 'CRM Platforms', 'APIs & Webhooks', 'Automation Pipelines'],
    relatedSlugs: ['business-automation', 'software-development', 'web-development'],
    iconName: 'refresh',
  },
  {
    id: 'business-automation',
    route: '/services/business-automation',
    title: 'Business Automation',
    shortTitle: 'Business Automation',
    division: 'Digital Growth and Transformation',
    tagline: 'LESS MANUAL WORK. MORE INTELLIGENT OPERATIONS.',
    shortDescription:
      'Automated workflows, CRM and lead routing, notifications, data processing, and AI-assisted business pipelines that connect tools reliably.',
    overview:
      'AUSHIELD helps businesses reduce repetitive manual work through intelligent automation systems and connected digital workflows. By linking applications, automating routine triggers, and structuring data flow, teams spend less time copying information and more time on high-value work.',
    problemsAddressed: [
      'Repetitive manual data entry across forms, spreadsheets, CRMs, and messaging',
      'Delayed lead follow-up or inconsistent customer communication triggers',
      'Time-consuming manual report compilation and status updates',
      'Disconnected apps requiring manual copy-paste between platforms',
    ],
    offerings: [
      'Business process and workflow automation',
      'CRM automation and lead management automation',
      'Email and customer communication automation',
      'Data collection, routing, and automated reporting',
      'AI-powered business workflows and third-party app integrations',
      'API and webhook integrations (including WhatsApp Business where supported)',
    ],
    benefits: [
      'Noticeable reduction in repetitive manual tasks and human error',
      'Faster response times on inquiries, leads, and operational alerts',
      'Connected systems that keep records consistent automatically',
      'More team capacity dedicated to strategy, service, and growth',
    ],
    technologies: [
      'n8n',
      'Artificial Intelligence APIs',
      'Google Workspace',
      'Webhooks',
      'REST APIs',
      'CRM Platforms',
      'WhatsApp Business (where supported)',
    ],
    relatedSlugs: ['digital-transformation', 'software-development', 'social-media-management-digital-marketing'],
    iconName: 'workflow',
  },
  {
    id: 'software-development',
    route: '/services/software-development',
    title: 'Software Development',
    shortTitle: 'Software Development',
    division: 'Digital Development',
    tagline: 'CUSTOM SOFTWARE. PRACTICAL SOLUTIONS. BETTER BUSINESS.',
    shortDescription:
      'Tailored web applications, management systems, databases, administrative dashboards, and API integrations built around specific needs.',
    overview:
      'AUSHIELD develops digital products and customised software solutions designed to solve specific organisational and business problems. When off-the-shelf tools are too rigid or fragmented, custom software gives businesses exact control over workflows, data, and user roles.',
    problemsAddressed: [
      'Generic software that forces awkward workarounds around core business rules',
      'Spreadsheets outgrowing their reliability for operations, inventory, or records',
      'Lack of centralised dashboards for monitoring business activity',
      'Need for custom integrations between internal tools and external services',
    ],
    offerings: [
      'Custom software and web application development',
      'Business management, CRM, and inventory management systems',
      'Database-driven applications and administrative dashboards',
      'Internal business applications and role-based workflows',
      'API development, third-party integration, and ongoing maintenance',
    ],
    benefits: [
      'Software shaped directly around real operational requirements',
      'Centralised, structured data with clearer accountability',
      'Extensible architecture that can evolve alongside the organisation',
      'Reliable ongoing maintenance and support options',
    ],
    technologies: ['TypeScript', 'React', 'Next.js', 'Node.js / APIs', 'Relational Databases', 'Supabase / Cloud Services'],
    relatedSlugs: ['business-automation', 'web-development', 'digital-transformation'],
    iconName: 'terminal',
  },
  {
    id: 'social-media-management-digital-marketing',
    route: '/services/social-media-management-digital-marketing',
    title: 'Social Media Management & Digital Marketing',
    shortTitle: 'Social Media & Digital Marketing',
    division: 'Digital Growth and Transformation',
    tagline: 'GROW YOUR BRAND. REACH YOUR AUDIENCE. DRIVE RESULTS.',
    shortDescription:
      'Strategic digital marketing, content systems, paid campaigns, and search visibility focused on brand growth, lead generation, and measurable outcomes.',
    overview:
      'AUSHIELD helps businesses build a strong digital presence, connect with target audiences, and pursue measurable marketing objectives through structured social media management, digital advertising, and marketing strategy—focused on business growth, customer acquisition, and conversion rather than vanity metrics.',
    problemsAddressed: [
      'Inconsistent posting or reactive social presence without a clear content plan',
      'Ad spend lacking clear targeting, funnel alignment, or performance tracking',
      'Low organic search visibility for core services and solutions',
      'Disconnect between marketing engagement and actual business inquiries',
    ],
    offerings: [
      'Social media setup, optimisation, content calendars, and community management',
      'Campaigns across Facebook, Instagram, TikTok, and Google advertising',
      'Brand awareness, lead generation, and campaign performance reporting',
      'Digital marketing strategy, SEO, content marketing, and conversion focus',
      'Audience growth, digital brand positioning, and marketing analytics',
    ],
    benefits: [
      'More consistent, purposeful brand visibility across key channels',
      'Better alignment between campaign messaging and audience intent',
      'Clearer visibility into campaign performance and lead generation',
      'Stronger connection between digital reach and business growth',
    ],
    technologies: [
      'Search Engine Optimisation (SEO)',
      'Google Ads',
      'Meta (Facebook & Instagram) Ads',
      'TikTok Advertising',
      'Content Strategy & Analytics',
    ],
    relatedSlugs: ['web-development', 'ecommerce-solutions', 'business-automation'],
    iconName: 'megaphone',
  },
];

const CYBERSECURITY_EXPANSION = {
  title: 'CYBERSECURITY',
  badge: 'FUTURE EXPANSION',
  label: 'COMING SOON',
  heading: 'BUILDING A MORE SECURE DIGITAL FUTURE.',
  division: 'Division 3: Digital Security',
  summary:
    'AUSHIELD plans to expand into cybersecurity solutions, helping businesses and organisations strengthen their digital security infrastructure, protect sensitive information, and build resilience against evolving cyber threats. This area is a planned future expansion and is not currently an active service.',
  plannedAreas: [
    'Website security assessment',
    'Vulnerability assessment',
    'Security auditing',
    'Network security assessment',
    'Application security',
    'Security awareness training',
    'Data protection advisory',
    'Security monitoring',
    'Risk assessment and management',
    'Cybersecurity consulting',
  ],
  valueProposition:
    'Our future cybersecurity division will focus on helping businesses build safer digital environments, protect critical assets, and strengthen their confidence in technology.',
};

const WHY_CHOOSE_PILLARS = [
  {
    title: 'BUSINESS-FOCUSED SOLUTIONS',
    description: 'We focus on solving actual business problems rather than simply introducing technology.',
    icon: Target,
  },
  {
    title: 'INNOVATIVE THINKING',
    description: 'We explore modern technologies and practical approaches to deliver effective solutions.',
    icon: Sparkles,
  },
  {
    title: 'TAILORED DEVELOPMENT',
    description: 'We understand that every business is different. Our solutions are designed around specific requirements.',
    icon: Layers,
  },
  {
    title: 'OPERATIONAL EFFICIENCY',
    description: 'We help businesses reduce repetitive tasks, improve processes and maximise productivity.',
    icon: Zap,
  },
  {
    title: 'PROFESSIONAL EXECUTION',
    description: 'We prioritise quality, functionality, usability and attention to detail.',
    icon: Award,
  },
  {
    title: 'GROWTH-ORIENTED APPROACH',
    description: 'We build digital solutions with long-term business growth in mind.',
    icon: TrendingUp,
  },
];

const APPROACH_STAGES = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'Understand the client’s business, challenges and objectives.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'STRATEGISE',
    description: 'Develop an appropriate technology or digital growth strategy.',
    icon: Layers,
  },
  {
    step: '03',
    title: 'DEVELOP',
    description: 'Design and implement the required solution.',
    icon: Wrench,
  },
  {
    step: '04',
    title: 'SUPPORT',
    description: 'Provide ongoing assistance, improvements and maintenance as agreed.',
    icon: HeadphonesIcon,
  },
];

const INDUSTRIES_SERVED = [
  { name: 'Retail and E-commerce', icon: ShoppingBag },
  { name: 'Education', icon: GraduationCap },
  { name: 'Agriculture', icon: Sprout },
  { name: 'Healthcare', icon: HeartPulse },
  { name: 'Financial and Professional Services', icon: Briefcase },
  { name: 'Real Estate', icon: Home },
  { name: 'Logistics', icon: Truck },
  { name: 'Hospitality', icon: Utensils },
  { name: 'SMEs and Startups', icon: Rocket },
  { name: 'Corporate Organisations', icon: Landmark },
];

const CORE_VALUES = [
  {
    title: 'Innovation',
    description: 'Applying thoughtful, modern technology and creative problem-solving to practical operational challenges.',
  },
  {
    title: 'Excellence',
    description: 'Maintaining high standards in design clarity, technical reliability, usability, and execution.',
  },
  {
    title: 'Integrity',
    description: 'Communicating transparently, setting realistic expectations, and honouring commitments.',
  },
  {
    title: 'Reliability',
    description: 'Building dependable systems and consistent delivery processes businesses can count on.',
  },
  {
    title: 'Customer Focus',
    description: 'Listening closely to organisational goals and tailoring solutions around real user and business needs.',
  },
  {
    title: 'Continuous Improvement',
    description: 'Refining workflows, code quality, and digital capabilities as tools and business needs evolve.',
  },
];

const SOLUTIONS_CATEGORIES: SolutionCategory[] = [
  {
    id: 'business-websites',
    title: 'Business Websites',
    division: 'Digital Development',
    summary: 'Structured web presences designed to present services clearly, guide inquiries, and support search discoverability.',
    capabilities: ['Corporate websites', 'Service & product landing pages', 'Responsive multi-page layouts', 'Technical SEO structure'],
    framingNote: 'Solution category developed and implemented custom to project scope.',
  },
  {
    id: 'ecommerce-platforms',
    title: 'E-commerce Platforms',
    division: 'Digital Development',
    summary: 'Online selling environments with organised product catalogues, cart workflows, and order handling pathways.',
    capabilities: ['Product cataloguing & filtering', 'Checkout & order flows', 'Customer account views', 'Storefront performance tuning'],
    framingNote: 'Solution category designed and implemented per business requirements.',
  },
  {
    id: 'business-management-systems',
    title: 'Business Management Systems',
    division: 'Digital Development',
    summary: 'Internal operational platforms that coordinate records, tasks, approvals, and organisational reporting in one place.',
    capabilities: ['Role-based access & workflows', 'Operational record tracking', 'Internal status dashboards', 'Structured data reporting'],
    framingNote: 'Solution category tailored to organisational processes rather than a fixed off-the-shelf box.',
  },
  {
    id: 'automated-business-workflows',
    title: 'Automated Business Workflows',
    division: 'Digital Growth and Transformation',
    summary: 'Event-driven automations that move data, trigger notifications, and coordinate tasks across connected tools.',
    capabilities: ['Multi-step workflow triggers', 'Webhook & API orchestration', 'Automated status alerts', 'AI-assisted data routing'],
    framingNote: 'Solution category built around a business’s existing apps and operational triggers.',
  },
  {
    id: 'crm-systems',
    title: 'Customer Relationship Management Systems',
    division: 'Digital Growth and Transformation',
    summary: 'Systems and workflows that track leads, client interactions, follow-ups, and pipeline stages without manual spreadsheets.',
    capabilities: ['Lead capture & pipeline stages', 'Follow-up reminders & automation', 'Client communication history', 'CRM-to-tool integrations'],
    framingNote: 'Solution category implemented via custom builds or tailored CRM integrations.',
  },
  {
    id: 'inventory-management-platforms',
    title: 'Inventory Management Platforms',
    division: 'Digital Development',
    summary: 'Stock tracking and movement visibility tools helping businesses monitor availability, reorders, and locations.',
    capabilities: ['Stock level tracking', 'Movement & adjustment logs', 'Low-stock threshold alerts', 'Order & fulfilment alignment'],
    framingNote: 'Solution category developed or integrated around specific stock workflows.',
  },
  {
    id: 'custom-web-applications',
    title: 'Custom Web Applications',
    division: 'Digital Development',
    summary: 'Browser-based software applications built for specialised client portals, internal tools, or data workflows.',
    capabilities: ['Custom user portals', 'Interactive data tables & forms', 'API & database integration', 'Modular scalable architecture'],
    framingNote: 'Solution category custom-engineered for specific functional requirements.',
  },
  {
    id: 'digital-marketing-systems',
    title: 'Digital Marketing Systems',
    division: 'Digital Growth and Transformation',
    summary: 'Coordinated campaign structures, landing funnels, content calendars, and analytics tracking for measurable growth.',
    capabilities: ['Campaign & content planning', 'Landing page & lead funnels', 'Paid & organic channel alignment', 'Performance tracking & reporting'],
    framingNote: 'Solution category structured around target audiences and marketing objectives.',
  },
  {
    id: 'digital-business-infrastructure',
    title: 'Digital Business Infrastructure',
    division: 'Digital Growth and Transformation',
    summary: 'Foundational cloud workspaces, connected communication channels, and API bridges supporting daily operations.',
    capabilities: ['Workspace & tool standardisation', 'API & webhook connections', 'Data flow structuring', 'Operational documentation'],
    framingNote: 'Solution category configured and integrated to support reliable day-to-day operations.',
  },
];

const LIFECYCLE_STAGES: ProcessStage[] = [
  {
    step: 1,
    title: 'Initial Consultation',
    summary: 'We begin with a focused conversation to understand your business context, goals, and immediate priorities.',
    deliverables: ['Scope alignment discussion', 'Goal & challenge overview', 'Fit & feasibility assessment'],
  },
  {
    step: 2,
    title: 'Requirements Gathering',
    summary: 'We document functional needs, user roles, integrations, content requirements, and operational constraints.',
    deliverables: ['Functional & workflow notes', 'System & integration checklist', 'Priority feature list'],
  },
  {
    step: 3,
    title: 'Project Proposal and Quotation',
    summary: 'We outline a clear recommended approach, deliverables, timeline expectations, and transparent pricing.',
    deliverables: ['Written project scope', 'Milestone & timeline outline', 'Itemised cost proposal'],
  },
  {
    step: 4,
    title: 'Design and Planning',
    summary: 'We structure user flows, interface layouts, data models, and technical architecture before full build-out.',
    deliverables: ['Wireframes & UI direction', 'Information architecture', 'Technical implementation plan'],
  },
  {
    step: 5,
    title: 'Development',
    summary: 'We build the software, website, automation workflows, or digital marketing assets cleanly and iteratively.',
    deliverables: ['Working builds & components', 'API & workflow connections', 'Progress checkpoints'],
  },
  {
    step: 6,
    title: 'Testing and Quality Assurance',
    summary: 'We verify functionality, responsiveness, edge cases, form handling, and workflow reliability across devices.',
    deliverables: ['Cross-device & flow checks', 'Bug resolution & refinement', 'Pre-launch readiness review'],
  },
  {
    step: 7,
    title: 'Deployment',
    summary: 'We launch the approved solution into production with clean configuration and verification.',
    deliverables: ['Production release', 'Live environment verification', 'Handover walkthrough'],
  },
  {
    step: 8,
    title: 'Maintenance and Support',
    summary: 'We provide agreed ongoing support, updates, monitoring, and iterative enhancements as needs evolve.',
    deliverables: ['Post-launch assistance', 'Updates & issue resolution', 'Ongoing improvement options'],
  },
];

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Website Development',
  'Artificial Intelligence',
  'Business Automation',
  'E-commerce',
  'Digital Transformation',
  'Software Development',
  'Digital Marketing',
  'Social Media Management',
  'Technology for SMEs',
  'Business Growth',
];

const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'designing-websites-that-support-clear-business-actions',
    title: 'Designing Websites That Support Clear Business Actions',
    excerpt:
      'Sample editorial guide examining how clear information hierarchy, page speed, and purposeful calls to action help turn visitors into qualified enquiries.',
    category: 'Website Development',
    publishedDate: 'October 14, 2026',
    readTime: '5 min read',
    featured: true,
    isSampleContent: true,
    content: [
      'A business website often serves as the first structured point of contact between an organisation and a prospective client or partner. When visitors arrive, they look for clarity within seconds: what the organisation does, who it serves, and how to take the next step.',
      'Effective web design starts with hierarchy rather than decoration. Clear headings, scannable sections, and consistent navigation help readers locate relevant services without friction across mobile phones, tablets, and wide desktop displays.',
      'Performance and accessibility are equally practical pillars. Fast-loading pages and readable contrast reduce drop-off and ensure your digital presence remains usable across varying connection speeds and devices.',
      'Finally, every key page should guide the visitor toward a natural next step—whether exploring a specific service in detail, reviewing how projects are delivered, or starting a project conversation.',
    ],
    relatedSlugs: ['structuring-ecommerce-checkout-for-repeat-orders', 'practical-digital-transformation-for-growing-teams'],
  },
  {
    slug: 'where-workflow-automation-saves-the-most-operational-time',
    title: 'Where Workflow Automation Saves the Most Operational Time',
    excerpt:
      'Sample editorial overview of identifying repetitive handoffs, connecting everyday tools, and automating routine notifications without overcomplicating operations.',
    category: 'Business Automation',
    publishedDate: 'October 28, 2026',
    readTime: '6 min read',
    featured: true,
    isSampleContent: true,
    content: [
      'Many growing businesses lose hours every week to repetitive glue work: copying form entries into spreadsheets, sending standard follow-up messages, or manually updating status trackers across teams.',
      'The most effective automation initiatives begin by mapping where work slows down or where copy-paste errors happen most frequently. Automating a broken process only speeds up confusion, so clarifying the workflow first is essential.',
      'Using tools such as webhooks, REST APIs, workflow engines like n8n, and structured notifications allows systems to pass clean data automatically while keeping humans in charge of exceptions and relationship decisions.',
      'Start with high-frequency, rule-based tasks with clear inputs and outputs, verify reliability thoroughly, and expand gradually.',
    ],
    relatedSlugs: ['using-ai-apis-responsibly-in-everyday-business-workflows', 'practical-digital-transformation-for-growing-teams'],
  },
  {
    slug: 'using-ai-apis-responsibly-in-everyday-business-workflows',
    title: 'Using AI APIs Responsibly in Everyday Business Workflows',
    excerpt:
      'Sample editorial guide on pairing AI capabilities with structured prompts, human review checkpoints, and clear operational boundaries.',
    category: 'Artificial Intelligence',
    publishedDate: 'November 5, 2026',
    readTime: '5 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'Artificial intelligence APIs can assist with drafting, summarisation, classification, and routing inside business workflows—provided they are placed where human oversight and clear rules protect accuracy.',
      'Rather than treating AI as an autonomous decision-maker for sensitive commitments, organisations get stronger results when AI prepares structured drafts, categorises incoming requests, or highlights patterns for team review.',
      'Clear input formatting, fallback handling when external APIs time out, and transparent logging make AI-assisted workflows far easier to maintain over time.',
    ],
    relatedSlugs: ['where-workflow-automation-saves-the-most-operational-time', 'when-custom-software-outgrows-spreadsheets'],
  },
  {
    slug: 'structuring-ecommerce-checkout-for-repeat-orders',
    title: 'Structuring E-commerce Storefronts for Clarity and Repeat Orders',
    excerpt:
      'Sample editorial notes on product presentation, transparent order steps, and connecting storefront activity with fulfilment workflows.',
    category: 'E-commerce',
    publishedDate: 'November 10, 2026',
    readTime: '5 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'An effective e-commerce experience reduces uncertainty at every stage: clear product details, predictable delivery or fulfilment information, and an uncluttered checkout flow.',
      'Mobile shoppers especially benefit from concise form fields, clear totals, and immediate confirmation feedback so orders can be placed without frustration.',
      'Behind the storefront, connecting order events to notification and inventory workflows helps teams respond faster and keep customers informed.',
    ],
    relatedSlugs: ['designing-websites-that-support-clear-business-actions', 'aligning-digital-marketing-with-conversion-goals'],
  },
  {
    slug: 'practical-digital-transformation-for-growing-teams',
    title: 'Practical Digital Transformation for Growing Teams',
    excerpt:
      'Sample editorial perspective on modernising legacy processes step by step without disrupting daily business operations.',
    category: 'Digital Transformation',
    publishedDate: 'November 14, 2026',
    readTime: '6 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'Digital transformation works best as a series of deliberate, well-sequenced improvements rather than a sudden overhaul that overwhelms staff.',
      'By auditing current tools, identifying where critical information lives, and prioritising high-impact bottlenecks, organisations can modernise steadily.',
      'Clear documentation and team walkthroughs ensure new digital habits stick long after launch day.',
    ],
    relatedSlugs: ['where-workflow-automation-saves-the-most-operational-time', 'when-custom-software-outgrows-spreadsheets'],
  },
  {
    slug: 'when-custom-software-outgrows-spreadsheets',
    title: 'When Custom Software Becomes More Practical Than Spreadsheets',
    excerpt:
      'Sample editorial guide to recognising operational signs that a business needs a dedicated web application, database, or dashboard.',
    category: 'Software Development',
    publishedDate: 'November 17, 2026',
    readTime: '5 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'Spreadsheets are flexible starting tools, yet they can become fragile when multiple staff edit records concurrently, formulas break silently, or permissions need to vary by role.',
      'Custom software becomes worthwhile when your workflows require structured relational data, auditability, tailored dashboards, or direct integrations with other business systems.',
      'Defining core workflows first keeps custom development focused on practical utility rather than unnecessary complexity.',
    ],
    relatedSlugs: ['practical-digital-transformation-for-growing-teams', 'where-workflow-automation-saves-the-most-operational-time'],
  },
  {
    slug: 'aligning-digital-marketing-with-conversion-goals',
    title: 'Aligning Digital Marketing Campaigns With Real Conversion Goals',
    excerpt:
      'Sample editorial overview connecting search visibility, paid ads, and landing experiences to measurable business enquiries.',
    category: 'Digital Marketing',
    publishedDate: 'November 19, 2026',
    readTime: '5 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'Traffic alone does not grow a business unless visitors reach relevant pages with clear context and an easy way to act.',
      'Aligning search engine optimisation, paid campaigns across platforms like Google or Meta, and focused landing pages creates a more coherent buyer journey.',
      'Reviewing campaign metrics alongside lead quality helps refine targeting and messaging over time.',
    ],
    relatedSlugs: ['building-consistent-social-media-systems-for-brands', 'designing-websites-that-support-clear-business-actions'],
  },
  {
    slug: 'building-consistent-social-media-systems-for-brands',
    title: 'Building Consistent Social Media Systems for Business Brands',
    excerpt:
      'Sample editorial perspective on moving from sporadic posting to structured content calendars, clear positioning, and active community care.',
    category: 'Social Media Management',
    publishedDate: 'November 21, 2026',
    readTime: '4 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'Consistent social media presence relies less on last-minute inspiration and more on a repeatable rhythm tied to clear brand positioning.',
      'Planning content themes around customer questions, product or service education, and timely updates keeps channels relevant across platforms such as Instagram, Facebook, and TikTok.',
      'Thoughtful audience engagement turns passive impressions into ongoing brand familiarity.',
    ],
    relatedSlugs: ['aligning-digital-marketing-with-conversion-goals', 'technology-priorities-for-smes-scaling-operations'],
  },
  {
    slug: 'technology-priorities-for-smes-scaling-operations',
    title: 'Technology Priorities for SMEs Scaling Operations',
    excerpt:
      'Sample editorial guide helping small and medium-sized enterprises choose practical digital investments that support sustainable growth.',
    category: 'Technology for SMEs',
    publishedDate: 'November 23, 2026',
    readTime: '5 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'For SMEs, every technology investment should earn its place by saving time, improving customer responsiveness, or strengthening operational control.',
      'Avoiding tool sprawl and focusing on clean foundations—a dependable website, clear lead tracking, and automated routine tasks—helps lean teams punch above their weight.',
      'As needs grow, modular systems allow SMEs to add capabilities without starting over.',
    ],
    relatedSlugs: ['where-workflow-automation-saves-the-most-operational-time', 'aligning-digital-marketing-with-conversion-goals'],
  },
  {
    slug: 'turning-digital-touchpoints-into-sustainable-business-growth',
    title: 'Turning Digital Touchpoints Into Sustainable Business Growth',
    excerpt:
      'Sample editorial reflection on connecting brand presence, responsive operations, and continuous improvement into long-term momentum.',
    category: 'Business Growth',
    publishedDate: 'November 25, 2026',
    readTime: '5 min read',
    featured: false,
    isSampleContent: true,
    content: [
      'Sustainable digital growth happens when external visibility and internal execution reinforce one another.',
      'When marketing attracts interested prospects, responsive follow-up and reliable service delivery protect reputation and encourage referrals.',
      'Treating digital systems as living business assets—reviewed and improved over time—supports steady, resilient growth.',
    ],
    relatedSlugs: ['technology-priorities-for-smes-scaling-operations', 'practical-digital-transformation-for-growing-teams'],
  },
];

const CURRENCY_OPTIONS = ['USD ($)', 'EUR (€)', 'GBP (£)', 'NGN (₦)', 'CAD (CA$)', 'AUD (A$)', 'Other'];

const BUDGET_RANGES = [
  'Prefer not to specify',
  'Under $2,500 (or local equivalent)',
  '$2,500 – $7,500 (or local equivalent)',
  '$7,500 – $20,000 (or local equivalent)',
  '$20,000+ (or local equivalent)',
];

// ============================================================================
// BRAND EMBLEM & VISUAL ILLUSTRATIONS (INLINE SVG)
// ============================================================================

function AushieldLogo({ className = 'h-9', showSubtext = false }: { className?: string; showSubtext?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} w-auto shrink-0 transition-transform duration-300 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aushieldShieldGrad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
          <linearGradient id="aushieldOrangeGrad" x1="12" y1="10" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <path
          d="M22 3L37 9.2V21.5C37 30.8 30.6 38.7 22 41C13.4 38.7 7 30.8 7 21.5V9.2L22 3Z"
          fill="url(#aushieldShieldGrad)"
          stroke="#F97316"
          strokeWidth="1.75"
        />
        <path
          d="M22 11L30.5 29.5H26.2L24.4 25.3H19.6L17.8 29.5H13.5L22 11ZM22 17.5L20.7 21.8H23.3L22 17.5Z"
          fill="url(#aushieldOrangeGrad)"
        />
        <circle cx="22" cy="8.2" r="1.4" fill="#FDBA74" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-bold tracking-[0.18em] text-white text-base sm:text-lg">
          AUSHIELD
        </span>
        {showSubtext && (
          <span className="text-[10px] tracking-[0.12em] uppercase text-slate-400 mt-1">
            Technology &amp; Digital Solutions
          </span>
        )}
      </div>
    </div>
  );
}

function HeroNetworkVisual() {
  return (
    <div className="relative w-full rounded-2xl border border-slate-800/90 bg-[#0F172A]/90 p-5 sm:p-6 shadow-2xl overflow-hidden">
      {/* Subtle orange ambient glow */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-sky-500/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top Window Bar */}
      <div className="relative flex items-center justify-between border-b border-slate-800 pb-3.5 mb-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="ml-2 text-xs font-mono text-slate-400">
            aushield.architecture // connected-systems
          </span>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/25">
          SYSTEMS ACTIVE
        </span>
      </div>

      {/* Abstract Digital Network & Connected Nodes SVG */}
      <div className="relative rounded-xl border border-slate-800/80 bg-[#090D16]/90 p-4 mb-5">
        <svg
          viewBox="0 0 460 210"
          className="w-full h-auto"
          role="img"
          aria-label="Abstract digital network and connected business systems illustration with subtle orange lighting"
        >
          <defs>
            <pattern id="heroGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
            </pattern>
            <linearGradient id="lineOrange" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#F97316" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FB923C" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          <rect width="460" height="210" fill="url(#heroGrid)" rx="8" />

          {/* Connecting network paths */}
          <path
            d="M 80 56 L 195 105 L 88 158"
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 195 105 L 305 58 L 392 92"
            fill="none"
            stroke="url(#lineOrange)"
            strokeWidth="2"
          />
          <path
            d="M 195 105 L 302 152 L 392 142"
            fill="none"
            stroke="#475569"
            strokeWidth="1.5"
          />
          <path
            d="M 305 58 L 302 152"
            fill="none"
            stroke="#334155"
            strokeWidth="1.25"
          />

          {/* Left Nodes: Web & Commerce */}
          <g transform="translate(32, 34)">
            <rect width="96" height="44" rx="8" fill="#131C31" stroke="#334155" />
            <circle cx="18" cy="22" r="5" fill="#38BDF8" />
            <text x="30" y="19" fill="#E2E8F0" fontSize="10" fontWeight="600" fontFamily="sans-serif">
              Web &amp; Store
            </text>
            <text x="30" y="32" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              UI / Commerce
            </text>
          </g>

          <g transform="translate(32, 134)">
            <rect width="96" height="44" rx="8" fill="#131C31" stroke="#334155" />
            <circle cx="18" cy="22" r="5" fill="#A78BFA" />
            <text x="30" y="19" fill="#E2E8F0" fontSize="10" fontWeight="600" fontFamily="sans-serif">
              Growth &amp; Ads
            </text>
            <text x="30" y="32" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              SEO / Funnels
            </text>
          </g>

          {/* Center Core Hub: Workflow & Software Engine */}
          <g transform="translate(155, 74)">
            <rect
              width="112"
              height="62"
              rx="10"
              fill="#131C31"
              stroke="#F97316"
              strokeWidth="1.5"
            />
            <circle cx="22" cy="31" r="6" fill="#F97316" />
            <circle cx="22" cy="31" r="10" fill="none" stroke="#F97316" strokeOpacity="0.35" />
            <text x="38" y="27" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
              Core Engine
            </text>
            <text x="38" y="41" fill="#FDBA74" fontSize="8.5" fontFamily="monospace">
              APIs • Workflows
            </text>
          </g>

          {/* Right Nodes: Automation & Apps */}
          <g transform="translate(295, 34)">
            <rect width="132" height="44" rx="8" fill="#131C31" stroke="#F97316" strokeOpacity="0.5" />
            <circle cx="18" cy="22" r="5" fill="#F97316" />
            <text x="30" y="19" fill="#E2E8F0" fontSize="10" fontWeight="600" fontFamily="sans-serif">
              Automation Hub
            </text>
            <text x="30" y="32" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              n8n • AI • Webhooks
            </text>
          </g>

          <g transform="translate(295, 128)">
            <rect width="132" height="44" rx="8" fill="#131C31" stroke="#334155" />
            <circle cx="18" cy="22" r="5" fill="#34D399" />
            <text x="30" y="19" fill="#E2E8F0" fontSize="10" fontWeight="600" fontFamily="sans-serif">
              Custom Software
            </text>
            <text x="30" y="32" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Apps • Databases
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Interface Readout Strip */}
      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-[#131C31]/80 px-3 py-2.5">
          <div className="text-slate-400 text-[11px]">Focus</div>
          <div className="text-slate-100 font-semibold mt-0.5">Practical Execution</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#131C31]/80 px-3 py-2.5">
          <div className="text-slate-400 text-[11px]">Architecture</div>
          <div className="text-slate-100 font-semibold mt-0.5">Connected Systems</div>
        </div>
        <div className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-2.5">
          <div className="text-orange-300 text-[11px]">Outcome</div>
          <div className="text-orange-200 font-semibold mt-0.5">Smarter Growth</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HELPER ICON RENDERER FOR SERVICES
// ============================================================================

function ServiceIcon({
  iconName,
  className = 'w-5 h-5 text-orange-400',
}: {
  iconName: ServiceItem['iconName'];
  className?: string;
}) {
  switch (iconName) {
    case 'code':
      return <Code2 className={className} />;
    case 'cart':
      return <ShoppingBag className={className} />;
    case 'refresh':
      return <RefreshCw className={className} />;
    case 'workflow':
      return <Workflow className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    default:
      return <Layers className={className} />;
  }
}

// ============================================================================
// SHARED UI SECTIONS (FUTURE EXPANSION, FINAL CTA, HEADER, FOOTER)
// ============================================================================

function FutureExpansionSection({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-labelledby="future-expansion-heading"
      className={compact ? 'py-10' : 'py-20 border-t border-slate-800/80 bg-[#090D16]'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-dashed border-amber-500/40 bg-gradient-to-br from-[#131C31] via-[#0F172A] to-[#090D16] p-6 sm:p-10 relative overflow-hidden">
          <div
            className="pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>OUR FUTURE EXPANSION</span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/35">
                FUTURE EXPANSION
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-slate-800 text-slate-200 border border-slate-700">
                COMING SOON
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2
                id="future-expansion-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                {CYBERSECURITY_EXPANSION.heading}
              </h2>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400">
                <Shield className="w-4 h-4" />
                <span>{CYBERSECURITY_EXPANSION.title}</span>
                <span className="text-slate-500">•</span>
                <span className="text-xs font-normal text-slate-400">Not an Active Service</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {CYBERSECURITY_EXPANSION.summary}
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                {CYBERSECURITY_EXPANSION.valueProposition}
              </p>

              {/* Deliberately NO active enquiry CTA button for Cybersecurity */}
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase bg-slate-900/90 text-slate-400 border border-slate-800 cursor-default select-none">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>COMING SOON — PLANNED EXPANSION ONLY</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-800/90 bg-[#090D16]/80 p-5 sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Planned Areas of Specialisation</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-300">
                {CYBERSECURITY_EXPANSION.plannedAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 rounded-lg bg-[#0F172A] border border-slate-800/80 px-3 py-2"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="py-20 border-t border-slate-800/80 bg-gradient-to-b from-[#0F172A] to-[#090D16]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-semibold tracking-wider uppercase mb-5">
          <span>READY WHEN YOU ARE</span>
        </div>
        <h2
          id="final-cta-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-5"
        >
          YOUR NEXT BIG IDEA DESERVES THE RIGHT TECHNOLOGY.
        </h2>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
          Whether you’re starting a new business, improving existing operations, strengthening your
          digital presence or developing a digital product, AUSHIELD is ready to help you move
          forward.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold text-sm tracking-wide shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
          >
            <span>LET’S BUILD SOMETHING GREAT.</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#131C31] hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium text-sm transition-colors cursor-pointer"
          >
            <span>View All Services</span>
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// PAGE VIEWS
// ============================================================================

function HomePage({
  onNavigate,
  onSelectService,
}: {
  onNavigate: (route: RoutePath) => void;
  onSelectService: (service: ServiceItem) => void;
}) {
  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden border-b border-slate-800/80">
        {/* Background grid & radial accent */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131C31] border border-slate-800 text-xs font-medium text-slate-300">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                <span>AUSHIELD • Technology &amp; Digital Solutions</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.12]">
                BUILD SMARTER. AUTOMATE BETTER. GROW FASTER.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                AUSHIELD empowers businesses and organisations with innovative technology solutions,
                intelligent automation, modern software and digital marketing services designed to
                simplify operations, strengthen digital presence and accelerate growth.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold text-sm tracking-wide shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
                >
                  <span>START A PROJECT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#131C31] hover:bg-slate-800 text-slate-100 border border-slate-700 font-semibold text-sm tracking-wide transition-colors cursor-pointer"
                >
                  <span>EXPLORE OUR SERVICES</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroNetworkVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="py-20 bg-[#0F172A]/60 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-800 bg-[#131C31]/70 p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400 mb-3">
              PRACTICAL DIGITAL ENGINEERING
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-5">
              TECHNOLOGY THAT MOVES YOUR BUSINESS FORWARD.
            </h2>
            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                At AUSHIELD, we believe technology should create meaningful progress. We work with
                businesses and organisations to design, develop and implement digital solutions that
                improve efficiency, strengthen operations and create opportunities for sustainable
                growth.
              </p>
              <p>
                From professional websites and customised software to intelligent automation and
                digital marketing, we help transform business challenges into practical digital
                opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES ("WHAT WE DO") */}
      <section className="py-20 bg-[#090D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400 mb-2">
                ACTIVE CAPABILITIES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                WHAT WE DO
              </h2>
            </div>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Six core digital service areas designed to solve operational bottlenecks, strengthen
              online presence, and support sustainable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACTIVE_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group rounded-2xl border border-slate-800 bg-[#0F172A] hover:border-orange-500/50 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center">
                      <ServiceIcon iconName={service.iconName} className="w-5 h-5 text-orange-400" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 bg-[#131C31] px-2.5 py-1 rounded-md border border-slate-800">
                      {service.division}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#131C31] hover:bg-orange-500 text-slate-200 hover:text-white border border-slate-700/80 hover:border-orange-500 text-sm font-semibold transition-all cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR FUTURE EXPANSION (CYBERSECURITY SEPARATED) */}
      <FutureExpansionSection />

      {/* SECTION 5: WHY CHOOSE AUSHIELD? */}
      <section className="py-20 border-t border-slate-800/80 bg-[#0F172A]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400 mb-2">
              OUR STANDARDS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              WHY BUSINESSES CHOOSE AUSHIELD.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-800 bg-[#131C31]/80 p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/25 flex items-center justify-center mb-4">
                    <IconComponent className="w-5 h-5 text-orange-400" />
                  </div>
                  <h3 className="text-base font-bold tracking-wide text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR APPROACH */}
      <section className="py-20 border-t border-slate-800/80 bg-[#090D16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400 mb-2">
                HOW WE WORK
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                FROM BUSINESS CHALLENGES TO DIGITAL SOLUTIONS.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/process')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 cursor-pointer"
            >
              <span>Explore Full 8-Stage Process</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STAGES.map((stage) => {
              const IconComponent = stage.icon;
              return (
                <div
                  key={stage.title}
                  className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 relative"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono font-bold text-orange-400 px-2.5 py-1 rounded bg-orange-500/10 border border-orange-500/20">
                      STAGE {stage.step}
                    </span>
                    <IconComponent className="w-5 h-5 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-bold tracking-wide text-white mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: INDUSTRIES WE SERVE */}
      <section className="py-20 border-t border-slate-800/80 bg-[#0F172A]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400 mb-2">
              SECTOR VERSATILITY
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              INDUSTRIES WE SERVE
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              We build adaptable digital solutions across diverse business sectors and organisational
              types.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {INDUSTRIES_SERVED.map((industry) => {
              const IconComponent = industry.icon;
              return (
                <div
                  key={industry.name}
                  className="rounded-xl border border-slate-800 bg-[#131C31]/75 p-4 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#090D16] border border-slate-800 flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4 text-orange-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-200 leading-snug">
                    {industry.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CALL TO ACTION */}
      <FinalCtaSection onNavigate={onNavigate} />
    </div>
  );
}

function AboutPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header & Who We Are */}
        <section className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <span>ABOUT AUSHIELD</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            WHO WE ARE
          </h1>
          <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              AUSHIELD is a technology and digital solutions brand under Ausinko Global Resources
              Ltd., established to help businesses and organisations navigate the evolving digital
              landscape.
            </p>
            <p>
              We focus on delivering practical solutions across website development, e-commerce,
              digital transformation, business automation, software development and digital
              marketing.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-7 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-orange-400">
              OUR MISSION
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-2 mb-4">
              Empowering Practical Digital Progress
            </h2>
            <p className="text-slate-300 leading-relaxed">
              To empower businesses and organisations through innovative, reliable and accessible
              technology solutions that improve efficiency, strengthen operations and accelerate
              growth.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-7 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-orange-400">
              OUR VISION
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-2 mb-4">
              Turning Challenges Into Digital Opportunities
            </h2>
            <p className="text-slate-300 leading-relaxed">
              To become a trusted technology solutions brand recognised for innovation, excellence and
              the ability to transform business challenges into meaningful digital opportunities.
            </p>
          </div>
        </section>

        {/* Core Values */}
        <section>
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-orange-400">
              PRINCIPLES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              OUR CORE VALUES
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-800 bg-[#131C31]/70 p-6"
              >
                <h3 className="text-lg font-bold text-white mb-2">{val.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Organisational Service Divisions */}
        <section className="rounded-2xl border border-slate-800 bg-[#0F172A] p-7 sm:p-10">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-orange-400">
              ORGANISATIONAL STRUCTURE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              THREE STRATEGIC DIVISIONS
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              AUSHIELD’s service scope is structured across three distinct divisions to keep
              development, growth workflows, and future security expansion clearly organised.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-800 bg-[#131C31] p-6">
              <div className="text-xs font-mono uppercase text-orange-400 mb-1">DIVISION 1</div>
              <h3 className="text-lg font-bold text-white mb-4">DIGITAL DEVELOPMENT</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Website Design and Development</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>E-commerce Solutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Software Development</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#131C31] p-6">
              <div className="text-xs font-mono uppercase text-orange-400 mb-1">DIVISION 2</div>
              <h3 className="text-lg font-bold text-white mb-4">
                DIGITAL GROWTH AND TRANSFORMATION
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Digital Transformation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Business Automation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Social Media Management and Digital Marketing</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-dashed border-amber-500/40 bg-[#090D16] p-6">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-mono uppercase text-amber-400">DIVISION 3</span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  FUTURE EXPANSION
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-4">DIGITAL SECURITY</h3>
              <p className="text-sm text-slate-300 mb-2">
                Cybersecurity — <span className="text-amber-300 font-medium">COMING SOON</span>
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Planned future expansion area rather than a currently active service offering.
              </p>
            </div>
          </div>
        </section>

        {/* Parent Company & Corporate Family */}
        <section className="rounded-2xl border border-slate-800 bg-[#131C31]/60 p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-orange-400">
                PARENT COMPANY RELATIONSHIP
              </span>
              <h2 className="text-2xl font-bold text-white">{PARENT_COMPANY.name}</h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                AUSHIELD is a specialised technology and digital solutions brand operating under{' '}
                {PARENT_COMPANY.name}, maintaining its own independent identity, offerings, and
                client focus while sharing its parent corporate lineage.
              </p>
              <p className="text-sm italic text-orange-300/90 pt-1">
                “{PARENT_COMPANY.motto}”
              </p>
            </div>

            <a
              href={PARENT_COMPANY.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-medium shrink-0 self-start"
            >
              <span>Visit Parent Website</span>
              <ExternalLink className="w-4 h-4 text-orange-400" />
            </a>
          </div>

          <div className="pt-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 mb-4">
              CORPORATE FAMILY BRANDS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CORPORATE_FAMILY.map((brand) => (
                <div
                  key={brand.name}
                  className={`rounded-xl p-5 border ${
                    brand.isCurrent
                      ? 'border-orange-500/40 bg-orange-500/5'
                      : 'border-slate-800 bg-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-white tracking-wide">{brand.name}</span>
                    {brand.isCurrent && (
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-orange-500/20 text-orange-300">
                        Current Brand
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-orange-400 mb-2">{brand.domain}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{brand.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="flex justify-start">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm cursor-pointer"
          >
            <span>START A PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ServicesOverviewPage({
  onNavigate,
  onSelectService,
}: {
  onNavigate: (route: RoutePath) => void;
  onSelectService: (service: ServiceItem) => void;
}) {
  return (
    <div>
      <section className="py-14 sm:py-20 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
              OUR SERVICES
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4">
              ACTIVE TECHNOLOGY &amp; DIGITAL SERVICES
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Detailed breakdowns of our six active service categories across digital development,
              business automation, digital transformation, and digital growth.
            </p>
          </div>

          <div className="space-y-8">
            {ACTIVE_SERVICES.map((service, index) => (
              <article
                key={service.id}
                className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-800/80">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-mono font-bold text-orange-400">
                        0{index + 1}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded bg-[#131C31] text-slate-300 border border-slate-800">
                        {service.division}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <ServiceIcon iconName={service.iconName} className="w-6 h-6 text-orange-400 shrink-0" />
                      <span>{service.title}</span>
                    </h2>
                    <p className="text-xs font-semibold tracking-wider text-orange-300/90 uppercase">
                      {service.tagline}
                    </p>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
                      {service.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap lg:flex-col gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#131C31] hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>Enquire Now</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-sm">
                  <div>
                    <h3 className="font-semibold text-white mb-3">Problems Addressed</h3>
                    <ul className="space-y-2 text-slate-300">
                      {service.problemsAddressed.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-white mb-3">Specific Offerings</h3>
                    <ul className="space-y-2 text-slate-300">
                      {service.offerings.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <h3 className="font-semibold text-white mb-3">Business Benefits</h3>
                      <ul className="space-y-2 text-slate-300">
                        {service.benefits.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-white mb-2.5">Relevant Technologies</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2.5 py-1 rounded-md bg-[#131C31] text-slate-300 border border-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cybersecurity strictly separated under Future Expansion */}
      <FutureExpansionSection />
    </div>
  );
}

function IndividualServicePage({
  service,
  onNavigate,
  onSelectService,
}: {
  service: ServiceItem;
  onNavigate: (route: RoutePath) => void;
  onSelectService: (service: ServiceItem) => void;
}) {
  const relatedServices = useMemo(
    () => ACTIVE_SERVICES.filter((item) => service.relatedSlugs.includes(item.id)),
    [service]
  );

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-slate-300 hover:text-orange-400 font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>
          <span className="text-xs font-mono text-slate-400">
            {service.route} • SEO Ready
          </span>
        </div>

        {/* Dedicated Hero Section */}
        <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#131C31] via-[#0F172A] to-[#090D16] p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center">
              <ServiceIcon iconName={service.iconName} className="w-5 h-5 text-orange-400" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#090D16] text-orange-300 border border-slate-800">
              {service.division}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
            {service.title}
          </h1>
          <p className="text-xs sm:text-sm font-bold tracking-[0.14em] text-orange-400 uppercase mb-5">
            {service.tagline}
          </p>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-8">
            {service.overview}
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm cursor-pointer"
            >
              <span>Request Project Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/process')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#090D16] hover:bg-slate-900 text-slate-200 border border-slate-700 font-medium text-sm cursor-pointer"
            >
              <span>See How We Deliver</span>
            </button>
          </div>
        </section>

        {/* Detailed Offerings, Problems Solved, Benefits, Technologies */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0F172A] p-7">
            <h2 className="text-xl font-bold text-white mb-5">Service Offerings</h2>
            <ul className="space-y-3 text-slate-300 text-sm sm:text-base">
              {service.offerings.map((offering) => (
                <li key={offering} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                  <span>{offering}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6">
              <h2 className="text-lg font-bold text-white mb-4">Problems Solved</h2>
              <ul className="space-y-2.5 text-slate-300 text-sm">
                {service.problemsAddressed.map((prob) => (
                  <li key={prob} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                    <span>{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6">
              <h2 className="text-lg font-bold text-white mb-4">Key Business Benefits</h2>
              <ul className="space-y-2.5 text-slate-300 text-sm">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#131C31]/70 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-3">
                Relevant Technologies &amp; Tools
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#090D16] text-slate-200 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="pt-4 border-t border-slate-800/80">
          <h2 className="text-2xl font-bold text-white mb-6">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <div
                key={rel.id}
                className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/25 flex items-center justify-center mb-4">
                    <ServiceIcon iconName={rel.iconName} className="w-5 h-5 text-orange-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{rel.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-5">
                    {rel.shortDescription}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(rel)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 cursor-pointer"
                >
                  <span>View Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SolutionsPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
            SOLUTIONS ARCHITECTURE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4">
            DIGITAL SOLUTIONS BUILT AROUND YOUR BUSINESS.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-4">
            Explore the categories of digital solutions AUSHIELD can design, develop, configure, or
            implement to fit how your organisation operates.
          </p>
          <div className="rounded-xl border border-slate-800 bg-[#131C31]/80 px-4 py-3 text-xs sm:text-sm text-slate-300 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
            <span>
              <strong>Scope Note:</strong> These are solution categories AUSHIELD can develop or
              implement tailored to project requirements, rather than pre-packaged proprietary
              off-the-shelf software products.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS_CATEGORIES.map((sol) => (
            <div
              key={sol.id}
              className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-medium text-orange-400 mb-2">{sol.division}</div>
                <h2 className="text-xl font-bold text-white mb-2.5">{sol.title}</h2>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{sol.summary}</p>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-5">
                  {sol.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <p className="text-[11px] text-slate-400 italic">{sol.framingNote}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 hover:text-orange-300 cursor-pointer"
                >
                  <span>Discuss This Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProcessPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
            DELIVERY LIFECYCLE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4">
            OUR PROCESS
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Every engagement follows a structured, transparent lifecycle—from initial discovery and
            clear scoping through careful engineering, quality assurance, launch, and ongoing
            support.
          </p>
        </div>

        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-7 before:top-4 before:bottom-4 before:w-px before:bg-slate-800">
          {LIFECYCLE_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="relative md:pl-20 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-7"
            >
              <div className="hidden md:flex items-center justify-center w-14 h-14 rounded-2xl bg-[#131C31] border border-orange-500/40 text-orange-400 font-mono font-bold text-base absolute left-0 top-6">
                0{stage.step}
              </div>

              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span className="md:hidden text-xs font-mono font-bold px-2 py-0.5 rounded bg-orange-500/15 text-orange-400">
                      STEP 0{stage.step}
                    </span>
                    <h2 className="text-xl font-bold text-white">{stage.title}</h2>
                  </div>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {stage.summary}
                  </p>
                </div>

                <div className="lg:w-72 shrink-0 rounded-xl bg-[#131C31]/80 border border-slate-800 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    Key Touchpoints &amp; Outputs
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {stage.deliverables.map((del) => (
                      <li key={del} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm cursor-pointer"
          >
            <span>START A PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function InsightsPage({
  onSelectArticle,
}: {
  onSelectArticle: (slug: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');

  const filteredArticles = useMemo(() => {
    return INSIGHT_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const featuredArticles = useMemo(
    () => INSIGHT_ARTICLES.filter((a) => a.featured),
    []
  );

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
            INSIGHTS &amp; PERSPECTIVES
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4">
            INSIGHTS
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-4">
            Practical notes and editorial articles across web development, automation, software,
            digital marketing, and business growth.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#131C31] border border-slate-800 text-xs text-slate-300">
            <BookOpen className="w-3.5 h-3.5 text-orange-400" />
            <span>
              Sample editorial articles provided for demonstration; no fabricated authors or
              engagement metrics.
            </span>
          </div>
        </div>

        {/* Featured Articles */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400 mb-4">
            FEATURED ARTICLES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredArticles.map((art) => (
              <article
                key={art.slug}
                onClick={() => onSelectArticle(art.slug)}
                className="group rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#131C31] to-[#0F172A] p-6 sm:p-7 hover:border-orange-500/60 transition-all cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-orange-500/15 text-orange-300 font-semibold">
                    {art.category}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {art.publishedDate}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-orange-300 transition-colors mb-2.5">
                  {art.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">{art.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{art.readTime} • Sample Article</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-orange-400">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Search & Category Filter */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by topic or keyword..."
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="text-xs text-slate-400">
              Showing <span className="text-white font-semibold">{filteredArticles.length}</span>{' '}
              article{filteredArticles.length === 1 ? '' : 's'}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Article categories">
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-orange-500 text-white'
                      : 'bg-[#0F172A] text-slate-300 border border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-10 text-center space-y-3">
              <p className="text-slate-200 font-semibold">No matching articles found.</p>
              <p className="text-sm text-slate-400">
                Try clearing your search filter or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#131C31] hover:bg-slate-800 text-orange-400 text-xs font-semibold border border-slate-700 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  onClick={() => onSelectArticle(article.slug)}
                  className="group rounded-2xl border border-slate-800 bg-[#0F172A] hover:border-orange-500/40 p-6 flex flex-col justify-between transition-colors cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs mb-3">
                      <span className="px-2.5 py-0.5 rounded bg-[#131C31] text-orange-300 border border-slate-800 font-medium">
                        {article.category}
                      </span>
                      <span className="text-slate-400">{article.publishedDate}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors mb-2">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs">
                    <span className="text-slate-400">{article.readTime} • Sample</span>
                    <span className="inline-flex items-center gap-1 text-orange-400 font-semibold">
                      Read More <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function ArticleDetailPage({
  slug,
  onNavigate,
  onSelectArticle,
}: {
  slug: string;
  onNavigate: (route: RoutePath) => void;
  onSelectArticle: (slug: string) => void;
}) {
  const article = useMemo(
    () => INSIGHT_ARTICLES.find((a) => a.slug === slug) || INSIGHT_ARTICLES[0],
    [slug]
  );

  const relatedArticles = useMemo(
    () => INSIGHT_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug)),
    [article]
  );

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/insights')}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-orange-400 font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </button>
          <span className="text-xs font-mono text-slate-400">/insights/{article.slug}</span>
        </div>

        <article className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-orange-500/15 text-orange-300 font-semibold">
              {article.category}
            </span>
            <span className="text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedDate}
            </span>
            <span className="text-slate-400">• {article.readTime}</span>
            <span className="px-2.5 py-0.5 rounded bg-[#131C31] text-slate-300 border border-slate-800">
              Sample Editorial Content
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed border-l-2 border-orange-500 pl-4">
            {article.excerpt}
          </p>

          <div className="space-y-5 pt-2 text-slate-200 text-base leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="pt-8 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white mb-5">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.slug}
                  onClick={() => onSelectArticle(rel.slug)}
                  className="rounded-xl border border-slate-800 bg-[#0F172A] hover:border-orange-500/40 p-5 cursor-pointer"
                >
                  <div className="text-xs text-orange-400 font-medium mb-1.5">{rel.category}</div>
                  <h3 className="text-base font-bold text-white mb-2">{rel.title}</h3>
                  <div className="text-xs text-slate-400">{rel.publishedDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function ContactPage() {
  // Configurable endpoint placeholder: leave empty until wiring Supabase Edge Function / Formspree / API route
  const FORM_ENDPOINT_URL = '';
  const WHATSAPP_CONFIGURED_URL = '';

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    companyName: '',
    serviceRequired: '',
    budget: '',
    currency: 'USD ($)',
    projectDescription: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'config-notice' | 'error';
    title: string;
    message: string;
  } | null>(null);

  const validate = (): Partial<Record<keyof ContactFormData, string>> => {
    const nextErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    }
    if (!formData.country.trim()) {
      nextErrors.country = 'Please enter your country.';
    }
    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or organisation name (or N/A).';
    }
    if (!formData.serviceRequired) {
      nextErrors.serviceRequired = 'Please select one of the active services.';
    }
    if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 15) {
      nextErrors.projectDescription =
        'Please provide a brief project description (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusBanner({
        type: 'error',
        title: 'Please review the highlighted fields',
        message: 'Some required project details are missing or invalid.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      if (!FORM_ENDPOINT_URL) {
        // Honest integration state: do not silently claim a live backend submission occurred
        setStatusBanner({
          type: 'config-notice',
          title: 'Backend Submission Endpoint Not Yet Configured',
          message: `Your inputs were validated cleanly for "${formData.serviceRequired}". To transmit live enquiries automatically, connect FORM_ENDPOINT_URL (e.g. a Supabase Edge Function or backend API route) or email ${PARENT_COMPANY.supportEmail} directly with your project details.`,
        });
      } else {
        const response = await fetch(FORM_ENDPOINT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }
        setStatusBanner({
          type: 'success',
          title: 'Project Enquiry Received',
          message:
            'Thank you for reaching out to AUSHIELD. Your project details have been submitted for review.',
        });
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          country: '',
          companyName: '',
          serviceRequired: '',
          budget: '',
          currency: 'USD ($)',
          projectDescription: '',
        });
      }
    } catch (err) {
      setStatusBanner({
        type: 'error',
        title: 'Unable to Send Enquiry',
        message:
          err instanceof Error
            ? `A network or server error occurred (${err.message}). Please try again or email ${PARENT_COMPANY.supportEmail}.`
            : `An unexpected error occurred. Please email ${PARENT_COMPANY.supportEmail}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
            CONTACT US
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-4">
            START A PROJECT CONVERSATION
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Share your objectives, service area, and project context. Enquiries are welcomed from
            businesses and organisations across countries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
            {statusBanner && (
              <div
                role="status"
                className={`mb-6 rounded-xl border p-4 text-sm ${
                  statusBanner.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : statusBanner.type === 'config-notice'
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                }`}
              >
                <div className="font-bold mb-1">{statusBanner.title}</div>
                <p className="leading-relaxed text-xs sm:text-sm opacity-95">
                  {statusBanner.message}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Full Name <span className="text-orange-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Email Address <span className="text-orange-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@organisation.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Phone Number <span className="text-orange-400">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 / country code & number"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="country" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Country <span className="text-orange-400">*</span>
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Your country"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-rose-400">{errors.country}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="companyName" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Company Name <span className="text-orange-400">*</span>
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Business or organisation name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-rose-400">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    Service Required <span className="text-orange-400">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={formData.serviceRequired}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="">Select an active service...</option>
                    {ACTIVE_SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1 text-xs text-rose-400">{errors.serviceRequired}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="budget" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Project Budget <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="">Select an optional budget range...</option>
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="currency" className="block text-xs font-semibold text-slate-200 mb-1.5">
                    Preferred Currency
                  </label>
                  <select
                    id="currency"
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white focus:outline-none focus:border-orange-500"
                  >
                    {CURRENCY_OPTIONS.map((curr) => (
                      <option key={curr} value={curr}>
                        {curr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="projectDescription"
                  className="block text-xs font-semibold text-slate-200 mb-1.5"
                >
                  Project Description <span className="text-orange-400">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={5}
                  value={formData.projectDescription}
                  onChange={handleChange}
                  placeholder="Describe your goals, current setup, key requirements, and target timeline..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090D16] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-rose-400">{errors.projectDescription}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold text-sm tracking-wide shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Submit Project Enquiry'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Direct Channels & Integration Note */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Direct Contact Channels</h2>

              <div className="space-y-1 text-sm">
                <div className="text-xs text-slate-400 uppercase tracking-wider">Support Email</div>
                <a
                  href={`mailto:${PARENT_COMPANY.supportEmail}`}
                  className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{PARENT_COMPANY.supportEmail}</span>
                </a>
                <p className="text-xs text-slate-400 pt-0.5">
                  Parent organisation contact channel while a dedicated AUSHIELD inbox is
                  established.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
                  WhatsApp Contact
                </div>
                {WHATSAPP_CONFIGURED_URL ? (
                  <a
                    href={WHATSAPP_CONFIGURED_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                ) : (
                  <div className="rounded-xl bg-[#131C31] border border-slate-800 p-3 text-xs text-slate-300">
                    WhatsApp link placeholder ready for configuration (`WHATSAPP_CONFIGURED_URL`).
                    No placeholder phone number is published.
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
                  Parent Company
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {PARENT_COMPANY.name} —{' '}
                  <a
                    href={PARENT_COMPANY.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-400 hover:underline"
                  >
                    {PARENT_COMPANY.website}
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#131C31]/70 p-6 text-xs text-slate-300 space-y-2 leading-relaxed">
              <div className="font-semibold text-white">Service Scope Note</div>
              <p>
                Project enquiries cover AUSHIELD’s six active services. Cybersecurity remains a
                planned future expansion (Coming Soon) and is not offered as an active service.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function PrivacyPolicyPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-orange-400 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-400">
          AUSHIELD (a brand under {PARENT_COMPANY.name}) • Effective 2026
        </p>

        <div className="space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
          <p>
            AUSHIELD respects your privacy and handles information submitted through this website
            solely to respond to project enquiries, communicate about requested services, and
            improve our digital communications.
          </p>
          <h2 className="text-lg font-bold text-white pt-2">Information You Provide</h2>
          <p>
            When you complete an enquiry form or contact us by email, you may share your name,
            email address, phone number, country, company name, selected service, optional budget
            range, currency preference, and project description.
          </p>
          <h2 className="text-lg font-bold text-white pt-2">How Information Is Used</h2>
          <p>
            Submitted details are used to review project requirements, prepare responses or
            proposals, and coordinate follow-up discussions. We do not sell personal contact details
            to third-party data brokers.
          </p>
          <h2 className="text-lg font-bold text-white pt-2">Contact</h2>
          <p>
            For privacy questions or data requests, reach out via{' '}
            <a
              href={`mailto:${PARENT_COMPANY.supportEmail}`}
              className="text-orange-400 hover:underline"
            >
              {PARENT_COMPANY.supportEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

function TermsAndConditionsPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-orange-400 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms and Conditions</h1>
        <p className="text-xs text-slate-400">
          AUSHIELD (a brand under {PARENT_COMPANY.name}) • Effective 2026
        </p>

        <div className="space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
          <p>
            By accessing or using the AUSHIELD website, you agree to use this site for lawful
            informational and business enquiry purposes.
          </p>
          <h2 className="text-lg font-bold text-white pt-2">Service Scope &amp; Proposals</h2>
          <p>
            Descriptions of services, solution categories, and project stages on this website are
            informational. Specific deliverables, timelines, responsibilities, and commercial terms
            are governed by written project proposals or agreements agreed between AUSHIELD and the
            client.
          </p>
          <h2 className="text-lg font-bold text-white pt-2">Future Expansion Notice</h2>
          <p>
            Cybersecurity is presented strictly as a planned future expansion (Coming Soon) and is
            not currently offered as an active commercial service.
          </p>
          <h2 className="text-lg font-bold text-white pt-2">Contact</h2>
          <p>
            Questions regarding these terms may be sent to{' '}
            <a
              href={`mailto:${PARENT_COMPANY.supportEmail}`}
              className="text-orange-400 hover:underline"
            >
              {PARENT_COMPANY.supportEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION SHELL (HEADER, ROUTING, FOOTER)
// ============================================================================

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const navigateTo = (route: RoutePath) => {
    setCurrentRoute(route);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (service: ServiceItem) => {
    navigateTo(service.route);
  };

  const handleSelectArticle = (slug: string) => {
    navigateTo(`/insights/${slug}`);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const isNavItemActive = (route: RoutePath) => {
    if (route === '/') return currentRoute === '/';
    if (route === '/services') return currentRoute.startsWith('/services');
    if (route === '/insights') return currentRoute.startsWith('/insights');
    return currentRoute === route;
  };

  const renderCurrentView = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigateTo} onSelectService={handleSelectService} />;
      case '/about':
        return <AboutPage onNavigate={navigateTo} />;
      case '/services':
        return (
          <ServicesOverviewPage onNavigate={navigateTo} onSelectService={handleSelectService} />
        );
      case '/services/web-development':
      case '/services/ecommerce-solutions':
      case '/services/digital-transformation':
      case '/services/business-automation':
      case '/services/software-development':
      case '/services/social-media-management-digital-marketing': {
        const matchedService =
          ACTIVE_SERVICES.find((s) => s.route === currentRoute) || ACTIVE_SERVICES[0];
        return (
          <IndividualServicePage
            service={matchedService}
            onNavigate={navigateTo}
            onSelectService={handleSelectService}
          />
        );
      }
      case '/solutions':
        return <SolutionsPage onNavigate={navigateTo} />;
      case '/process':
        return <ProcessPage onNavigate={navigateTo} />;
      case '/insights':
        return <InsightsPage onSelectArticle={handleSelectArticle} />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigateTo} />;
      case '/terms-and-conditions':
        return <TermsAndConditionsPage onNavigate={navigateTo} />;
      default: {
        if (currentRoute.startsWith('/insights/')) {
          const slug = currentRoute.replace('/insights/', '');
          return (
            <ArticleDetailPage
              slug={slug}
              onNavigate={navigateTo}
              onSelectArticle={handleSelectArticle}
            />
          );
        }
        return <HomePage onNavigate={navigateTo} onSelectService={handleSelectService} />;
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100 selection:bg-orange-500/30 selection:text-orange-200">
      {/* STICKY HEADER */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#090D16]/90 border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="text-left focus:outline-none cursor-pointer"
            aria-label="AUSHIELD Home"
          >
            <AushieldLogo className="h-9" />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.route);
              if (item.hasDropdown) {
                return (
                  <div key={item.label} ref={dropdownRef} className="relative">
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => navigateTo(item.route)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'text-orange-400 bg-orange-500/10'
                            : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                        }`}
                      >
                        {item.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => setServicesDropdownOpen((prev) => !prev)}
                        aria-expanded={servicesDropdownOpen}
                        aria-label="Toggle services menu"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 cursor-pointer"
                      >
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            servicesDropdownOpen ? 'rotate-90 text-orange-400' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {servicesDropdownOpen && (
                      <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl p-2 z-50">
                        <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Active Services
                        </div>
                        {ACTIVE_SERVICES.map((srv) => (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => handleSelectService(srv)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                              currentRoute === srv.route
                                ? 'bg-orange-500/15 text-orange-300'
                                : 'text-slate-200 hover:bg-[#131C31]'
                            }`}
                          >
                            <span>{srv.title}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                          </button>
                        ))}
                        <div className="my-1.5 border-t border-slate-800" />
                        <div className="px-3 py-1.5 flex items-center justify-between text-[11px] text-amber-300/90">
                          <span>Cybersecurity</span>
                          <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30">
                            Coming Soon
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-orange-400 bg-orange-500/10'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateTo('/contact')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white text-xs font-bold tracking-wider uppercase shadow-md shadow-orange-500/20 transition-all cursor-pointer"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2.5 rounded-xl bg-[#0F172A] border border-slate-800 text-slate-200 hover:border-slate-600 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#0F172A] px-4 py-5 space-y-2">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.route);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigateTo(item.route)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between cursor-pointer ${
                    active
                      ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30'
                      : 'text-slate-200 hover:bg-[#131C31]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
              );
            })}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => navigateTo('/contact')}
                className="w-full py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN ROUTE CONTENT */}
      <main className="flex-1">{renderCurrentView()}</main>

      {/* SECTION 9: FOOTER */}
      <footer className="border-t border-slate-800 bg-[#090D16] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
            {/* Brand & Description */}
            <div className="lg:col-span-4 space-y-4">
              <AushieldLogo className="h-9" showSubtext />
              <p className="text-sm text-slate-300 leading-relaxed">
                AUSHIELD delivers practical technology, software, workflow automation, and digital
                marketing solutions designed to help businesses and organisations operate smarter and
                grow sustainably.
              </p>
              <div className="text-xs text-slate-400 space-y-1 pt-1">
                <div>
                  Contact Email:{' '}
                  <a
                    href={`mailto:${PARENT_COMPANY.supportEmail}`}
                    className="text-orange-400 hover:underline"
                  >
                    {PARENT_COMPANY.supportEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2 pt-1 text-slate-400">
                  <Share2 className="w-3.5 h-3.5 text-orange-400" />
                  <span>Social channels configured upon launch</span>
                </div>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Quick Navigation
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.route)}
                      className="hover:text-orange-400 transition-colors text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Six Active Services */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Active Services
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {ACTIVE_SERVICES.map((srv) => (
                  <li key={srv.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectService(srv)}
                      className="hover:text-orange-400 transition-colors text-left cursor-pointer"
                    >
                      {srv.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Future Expansion & Legal */}
            <div className="lg:col-span-2 space-y-5">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                  Future Expansion
                </h3>
                <div className="rounded-xl border border-dashed border-amber-500/35 bg-[#0F172A] p-3 text-xs space-y-1">
                  <div className="font-semibold text-white">Cybersecurity</div>
                  <div className="text-[11px] uppercase tracking-wider text-amber-300">
                    FUTURE EXPANSION • COMING SOON
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                  Legal
                </h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateTo('/privacy-policy')}
                      className="hover:text-orange-400 transition-colors text-left cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateTo('/terms-and-conditions')}
                      className="hover:text-orange-400 transition-colors text-left cursor-pointer"
                    >
                      Terms and Conditions
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Corporate Statement, Motto & Copyright */}
          <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
            <div className="space-y-1">
              <p className="text-slate-300">
                AUSHIELD is a technology and digital solutions brand of{' '}
                <a
                  href={PARENT_COMPANY.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline font-medium"
                >
                  {PARENT_COMPANY.name}
                </a>
                .
              </p>
              <p className="italic text-slate-400">“{PARENT_COMPANY.motto}”</p>
            </div>

            <div className="text-slate-400 shrink-0">© 2026 AUSHIELD. All Rights Reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}