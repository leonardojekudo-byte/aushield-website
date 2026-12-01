import React, { useState, useEffect, useMemo, useRef } from 'react';
import aushieldLogo from './assets/aushield-logo.jpeg';
import heroBackground from './assets/hero-background.jpg';
import {
  Globe,
  ShoppingBag,
  Layers,
  Workflow,
  Code2,
  TrendingUp,
  Shield,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Menu,
  X,
  Search,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  MessageSquare,
  Calendar,
  Clock,
  ExternalLink,
  Terminal,
  Sparkles,
  FileText,
  Send,
  Filter,
  ChevronLeft,
} from 'lucide-react';


const OFFICIAL_CONTACT = {
  brand: 'AUSHIELD',
  parentCompany: 'Ausinko Global Resources Ltd.',
  parentMotto: 'Transforming Resources Into Global Values, Soaring In Dominion.',
  parentUrl: 'https://ui-ausinko-ltd.com',
  email: 'aushield.digitalsolution@gmail.com',
  phoneDisplay: '+234 810 412 3463',
  phoneLocal: '08104123463',
  phoneHref: 'tel:+2348104123463',
  whatsappNumber: '2348104123463',
  whatsappMessage: 'Hello AUSHIELD, I would like to make an enquiry about your services.',
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
};

const SISTER_BRANDS = [
  {
    name: 'AUSEN',
    domain: 'Commerce and Lifestyle',
    summary: 'Consumer commerce and lifestyle brand under Ausinko Global Resources Ltd.',
  },
  {
    name: 'AUSHIELD',
    domain: 'Technology and Digital Solutions',
    summary: 'Specialised technology development, business automation, digital transformation, and growth solutions.',
    active: true,
  },
  {
    name: 'Mma-Aku',
    domain: 'Agriculture',
    summary: 'Agricultural enterprise operating within the Ausinko Global Resources Ltd. group.',
  },
];

const ACTIVE_SERVICES = [
  {
    slug: 'web-development',
    path: '/services/web-development',
    shortTitle: 'Website Design & Development',
    dropdownLabel: 'Website Design & Development',
    icon: Globe,
    summary:
      'Responsive, accessible, and fast corporate websites and web applications engineered for clarity, search visibility, and practical business conversion.',
    heroTagline: 'WEBSITES ENGINEERED FOR CLARITY & PERFORMANCE',
    introduction:
      'A business website should do more than display static information. AUSHIELD designs and builds structured, fast-loading websites and web applications tailored to how your organisation communicates, presents services, and captures genuine enquiries.',
    deliverables: [
      'Custom responsive UI architecture across desktop, tablet, and mobile viewports',
      'Semantic HTML structure, technical SEO foundations, and clean metadata',
      'Accessible component patterns, keyboard navigation, and legible typography',
      'Enquiry forms, interactive product/service showcases, and content management integration',
      'Performance optimisation for fast initial load and smooth interaction',
    ],
    problemsSolved: [
      'Outdated or slow websites that fail to reflect current business credibility',
      'Layouts that break or become difficult to navigate on mobile devices',
      'Unclear user journeys that leave visitors unsure how to enquire or take action',
      'Fragile front-end code that is hard to update or maintain over time',
    ],
    benefits: [
      'Consistent brand presentation across every screen size and browser',
      'Clearer communication of offerings to prospective clients and partners',
      'Maintainable codebase structured for long-term updates and growth',
      'Stronger search discoverability through clean technical and content structure',
    ],
    relatedSlugs: ['ecommerce-solutions', 'software-development', 'digital-transformation'],
    seo: {
      metaTitle: 'Website Design & Development | AUSHIELD',
      metaDescription:
        'AUSHIELD builds responsive, accessible, and search-optimised corporate websites and web applications for businesses and organisations.',
    },
  },
  {
    slug: 'ecommerce-solutions',
    path: '/services/ecommerce-solutions',
    shortTitle: 'E-commerce Solutions',
    dropdownLabel: 'E-commerce Solutions',
    icon: ShoppingBag,
    summary:
      'Structured online storefronts, catalogue systems, and checkout workflows designed to support reliable digital commerce and order management.',
    heroTagline: 'PRACTICAL DIGITAL COMMERCE INFRASTRUCTURE',
    introduction:
      'Selling online requires a dependable storefront paired with clear product presentation, smooth checkout flows, and organised order handling. AUSHIELD develops e-commerce solutions aligned with your operational workflows and catalogue structure.',
    deliverables: [
      'Structured product catalogues, categories, search, and filtering workflows',
      'Mobile-first shopping cart and checkout experiences',
      'Order status tracking, customer account flows, and payment gateway integration',
      'Inventory visibility and operational reporting alignment',
      'Performance tuning for catalogue browsing and conversion clarity',
    ],
    problemsSolved: [
      'Clunky or confusing checkout steps that cause prospective buyers to abandon carts',
      'Disorganised product listings that make it hard for customers to compare options',
      'Disconnected order handling between storefront activity and back-office fulfilment',
      'Poor mobile shopping usability on smaller screens',
    ],
    benefits: [
      'Smoother browsing-to-checkout journeys for customers',
      'Clearer product merchandising and catalogue organisation',
      'More predictable order processing and operational oversight',
      'Scalable commerce foundations ready for expanding product lines',
    ],
    relatedSlugs: ['web-development', 'business-automation', 'social-media-management-digital-marketing'],
    seo: {
      metaTitle: 'E-commerce Solutions | AUSHIELD',
      metaDescription:
        'AUSHIELD designs and builds e-commerce platforms, product catalogues, and checkout workflows for practical online selling.',
    },
  },
  {
    slug: 'digital-transformation',
    path: '/services/digital-transformation',
    shortTitle: 'Digital Transformation',
    dropdownLabel: 'Digital Transformation',
    icon: Layers,
    summary:
      'Practical modernisation of legacy workflows, fragmented tools, and manual operations into cohesive, connected digital systems.',
    heroTagline: 'STRUCTURED DIGITAL MODERNISATION',
    introduction:
      'Digital transformation is not about adopting tools for novelty—it is about aligning technology with how your team actually works. AUSHIELD helps organisations transition from scattered spreadsheets, manual handoffs, and disconnected software toward unified digital operations.',
    deliverables: [
      'Current-state workflow and toolset assessment across teams',
      'Target digital architecture and phased implementation roadmaps',
      'Consolidation and data migration from fragmented records or legacy tools',
      'Connected internal portals, client touchpoints, and reporting views',
      'Team onboarding support and operational documentation',
    ],
    problemsSolved: [
      'Critical business information trapped in disconnected spreadsheets, chats, or paper files',
      'Duplicate data entry across departments causing errors and delays',
      'Lack of visibility into project status, customer records, or operational bottlenecks',
      'Ad-hoc software adoption that creates friction instead of efficiency',
    ],
    benefits: [
      'Clearer visibility across operations, teams, and customer touchpoints',
      'Fewer manual handoffs and reduced risk of transcription errors',
      'A phased, realistic roadmap rather than disruptive all-at-once overhauls',
      'Stronger foundation for automation and custom software expansion',
    ],
    relatedSlugs: ['business-automation', 'software-development', 'web-development'],
    seo: {
      metaTitle: 'Digital Transformation Services | AUSHIELD',
      metaDescription:
        'AUSHIELD helps organisations modernise workflows, unify disconnected tools, and build practical digital operational foundations.',
    },
  },
  {
    slug: 'business-automation',
    path: '/services/business-automation',
    shortTitle: 'Business Automation',
    dropdownLabel: 'Business Automation',
    icon: Workflow,
    summary:
      'Automated workflows, notifications, data routing, and routine task pipelines that reduce repetitive manual work and operational lag.',
    heroTagline: 'RELIABLE AUTOMATED WORKFLOWS',
    introduction:
      'Repetitive administrative tasks consume valuable time and invite avoidable mistakes. AUSHIELD designs and implements business automations that connect forms, databases, notifications, and operational steps so routine processes run consistently.',
    deliverables: [
      'Audit of repetitive manual tasks, approval chains, and data handoffs',
      'Automated lead capture, enquiry routing, and confirmation workflows',
      'Scheduled reporting, status alerts, and cross-system data synchronisation',
      'Error handling, logging, and exception notifications for reliability',
      'Documentation and operational handover for internal teams',
    ],
    problemsSolved: [
      'Hours lost each week copying data between intake forms, spreadsheets, and tools',
      'Delayed responses to incoming enquiries or missed follow-up steps',
      'Inconsistent execution of recurring internal checklists and approvals',
      'Silent workflow failures when integrations lack proper checks',
    ],
    benefits: [
      'Faster turnaround on routine requests, enquiries, and status updates',
      'Higher consistency across recurring operational procedures',
      'More time for your team to focus on higher-value client and strategic work',
      'Clearer auditability of automated actions and notifications',
    ],
    relatedSlugs: ['digital-transformation', 'software-development', 'ecommerce-solutions'],
    seo: {
      metaTitle: 'Business Automation Services | AUSHIELD',
      metaDescription:
        'AUSHIELD builds automated workflows, enquiry routing, and operational task pipelines to reduce manual overhead.',
    },
  },
  {
    slug: 'software-development',
    path: '/services/software-development',
    shortTitle: 'Software Development',
    dropdownLabel: 'Software Development',
    icon: Code2,
    summary:
      'Custom web applications, internal management tools, portals, and tailored software systems built around specific business requirements.',
    heroTagline: 'CUSTOM SOFTWARE ENGINEERED TO SPECIFICATION',
    introduction:
      'When off-the-shelf tools force awkward workarounds or leave critical gaps, custom software gives your organisation a system shaped around your exact rules. AUSHIELD engineers maintainable web applications, internal portals, and business tools.',
    deliverables: [
      'Custom web applications, dashboards, and role-based operational portals',
      'Database schema design, API integrations, and business logic implementation',
      'Clean modular architecture, automated/structured testing, and documentation',
      'Deployment pipelines and environment configuration',
      'Iterative releases aligned with defined milestones',
    ],
    problemsSolved: [
      'Off-the-shelf software that either lacks essential features or adds unnecessary bloat',
      'Complex internal processes that cannot be cleanly managed in spreadsheets',
      'Disconnected internal tools requiring custom integrations or unified interfaces',
      'Brittle legacy scripts or undocumented custom code',
    ],
    benefits: [
      'Software tailored directly to your workflows, permissions, and data model',
      'Cleaner codebase designed for maintainability and future feature additions',
      'Better alignment between system behaviour and actual business rules',
      'Direct technical ownership and clear documentation',
    ],
    relatedSlugs: ['web-development', 'business-automation', 'digital-transformation'],
    seo: {
      metaTitle: 'Software Development Services | AUSHIELD',
      metaDescription:
        'AUSHIELD develops custom web applications, internal tools, and tailored software systems for businesses and organisations.',
    },
  },
  {
    slug: 'social-media-management-digital-marketing',
    path: '/services/social-media-management-digital-marketing',
    shortTitle: 'Social Media Management & Digital Marketing',
    dropdownLabel: 'Social Media Management & Digital Marketing',
    icon: TrendingUp,
    summary:
      'Structured content planning, channel management, search visibility improvements, and digital campaigns aligned with business objectives.',
    heroTagline: 'CONSISTENT DIGITAL PRESENCE & CAMPAIGN EXECUTION',
    introduction:
      'Strong digital products and services need consistent communication and discoverability to reach the right audience. AUSHIELD supports social media management, content structure, search engine optimisation, and campaign execution grounded in clear business goals.',
    deliverables: [
      'Content calendars, messaging alignment, and social channel publishing workflows',
      'On-page SEO structure, metadata, content hierarchy, and technical visibility checks',
      'Campaign landing pages, call-to-action alignment, and enquiry tracking',
      'Periodic performance reviews focused on clarity, reach, and engagement quality',
      'Brand-consistent visual and written assets across active channels',
    ],
    problemsSolved: [
      'Sporadic posting or inconsistent messaging across social and digital channels',
      'Traffic or attention that does not connect back to clear service information or enquiries',
      'Unclear priorities when trying to improve search visibility and digital reach',
      'Disconnect between marketing campaigns and actual landing page readiness',
    ],
    benefits: [
      'A disciplined, predictable cadence across planned channels and campaigns',
      'Stronger alignment between what you publish and what prospective clients need to know',
      'Improved organic search readiness through structured content and technical hygiene',
      'Clearer visibility into what content and channels support business goals',
    ],
    relatedSlugs: ['web-development', 'ecommerce-solutions', 'digital-transformation'],
    seo: {
      metaTitle: 'Social Media Management & Digital Marketing | AUSHIELD',
      metaDescription:
        'AUSHIELD offers social media management, digital marketing support, and search visibility improvements aligned with business growth.',
    },
  },
];

const CYBERSECURITY_EXPANSION = {
  title: 'Cybersecurity',
  statusLabel: 'FUTURE EXPANSION / COMING SOON',
  summary:
    'Cybersecurity is planned as a future expansion area for AUSHIELD. It is not currently offered as an active service and is excluded from project enquiry selection while our core technology and digital solutions practice focuses on our six active services.',
};

const SOLUTION_CATEGORIES = [
  {
    title: 'Business Websites',
    description:
      'Structured corporate sites, service showcases, and inquiry-focused web presences built for clarity, responsiveness, and search readiness.',
    relatedService: 'Website Design & Development',
    slug: 'web-development',
  },
  {
    title: 'E-commerce Platforms',
    description:
      'Online storefronts, product catalogues, cart and checkout experiences, and order workflows tailored to how you sell.',
    relatedService: 'E-commerce Solutions',
    slug: 'ecommerce-solutions',
  },
  {
    title: 'Business Management Systems',
    description:
      'Tailored internal operational workspaces for tracking requests, records, approvals, and day-to-day team activities.',
    relatedService: 'Software Development',
    slug: 'software-development',
  },
  {
    title: 'Automated Business Workflows',
    description:
      'Connected pipelines that route enquiries, trigger notifications, sync records, and reduce manual data entry.',
    relatedService: 'Business Automation',
    slug: 'business-automation',
  },
  {
    title: 'Customer Relationship Management Systems',
    description:
      'Organised client and lead tracking workflows designed around your sales stages, follow-ups, and account history.',
    relatedService: 'Digital Transformation',
    slug: 'digital-transformation',
  },
  {
    title: 'Inventory Management Platforms',
    description:
      'Stock tracking, movement logs, reorder visibility, and operational reporting aligned with your fulfilment process.',
    relatedService: 'Software Development',
    slug: 'software-development',
  },
  {
    title: 'Custom Web Applications',
    description:
      'Browser-based software built for specific user roles, custom data models, and specialised operational processes.',
    relatedService: 'Software Development',
    slug: 'software-development',
  },
  {
    title: 'Digital Marketing Systems',
    description:
      'Campaign landing experiences, structured content pipelines, search optimisation foundations, and lead capture flows.',
    relatedService: 'Social Media Management & Digital Marketing',
    slug: 'social-media-management-digital-marketing',
  },
  {
    title: 'Digital Business Infrastructure',
    description:
      'Cohesive connecting layers uniting web touchpoints, data stores, integrations, and operational tooling across an organisation.',
    relatedService: 'Digital Transformation',
    slug: 'digital-transformation',
  },
];

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Initial Consultation',
    summary:
      'We start with a focused discussion to understand your business context, goals, timeline, and the practical outcomes you want technology to support.',
    focus: 'Goal alignment, scope clarity, and fit assessment.',
  },
  {
    step: '02',
    title: 'Requirements Gathering',
    summary:
      'We document functional needs, user roles, content or workflow requirements, integrations, and constraints so nothing critical is left to guesswork.',
    focus: 'Specifications, user flows, and technical constraints.',
  },
  {
    step: '03',
    title: 'Project Proposal and Quotation',
    summary:
      'You receive a clear breakdown of deliverables, recommended approach, milestones, timeline expectations, and transparent commercial terms.',
    focus: 'Scope definition, deliverables, and pricing clarity.',
  },
  {
    step: '04',
    title: 'Design and Planning',
    summary:
      'We structure the information architecture, interface layout, visual hierarchy, and technical plan before full implementation begins.',
    focus: 'UI/UX structure, component system, and architecture plan.',
  },
  {
    step: '05',
    title: 'Development',
    summary:
      'We build the front-end interfaces, back-end logic, integrations, and workflows in clean, maintainable increments.',
    focus: 'Engineering, integration, and iterative build.',
  },
  {
    step: '06',
    title: 'Testing and Quality Assurance',
    summary:
      'We verify functionality, responsive layouts across screen sizes, form validation, edge cases, and usability to catch issues before launch.',
    focus: 'Cross-device checks, flow verification, and bug resolution.',
  },
  {
    step: '07',
    title: 'Deployment',
    summary:
      'We launch the solution into the production environment with proper configuration, verification checks, and handover notes.',
    focus: 'Production release, smoke checks, and launch readiness.',
  },
  {
    step: '08',
    title: 'Maintenance and Support',
    summary:
      'After launch, we provide ongoing updates, refinements, workflow adjustments, and technical support as your operations evolve.',
    focus: 'Stability, iterative improvements, and ongoing care.',
  },
];

const BLOG_CATEGORIES = [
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

const SAMPLE_INSIGHTS = [
  {
    slug: 'structuring-a-business-website-around-clear-user-intent',
    title: 'Structuring a Business Website Around Clear User Intent',
    category: 'Website Development',
    publishedDate: '2026-09-14',
    readTime: '5 min read',
    featured: true,
    isSample: true,
    excerpt:
      'Why clear service positioning, scannable hierarchy, and friction-free enquiry paths matter more on a business website than decorative complexity.',
    paragraphs: [
      'A business website often loses prospective clients not because of a lack of visual polish, but because visitors cannot quickly tell what the organisation does, who it helps, or how to take the next step.',
      'Effective web architecture starts with user intent. Someone arriving on a service page wants to understand the scope of work, see which operational problems are addressed, and find a direct way to ask a question or request a proposal.',
      'Keeping navigation predictable, maintaining strong contrast and spacing, and pairing concise explanations with clear calls to action helps visitors evaluate fit without unnecessary friction.',
    ],
    relatedSlugs: ['when-custom-software-makes-sense-for-growing-teams', 'aligning-digital-campaigns-with-landing-page-clarity'],
  },
  {
    slug: 'practical-workflow-automation-for-routine-operations',
    title: 'Practical Workflow Automation for Routine Operations',
    category: 'Business Automation',
    publishedDate: '2026-10-02',
    readTime: '6 min read',
    featured: true,
    isSample: true,
    excerpt:
      'How to identify repetitive manual handoffs such as enquiry routing and status updates and automate them without adding brittle complexity.',
    paragraphs: [
      'Many teams begin automation by trying to overhaul every process at once. A more reliable approach is to start with high-frequency, rule-based tasks where manual copying or waiting causes visible delays.',
      'Enquiry intake, confirmation messages, task assignment, and routine status summaries are strong candidates because their inputs and triggers are well defined.',
      'Every automated workflow should also include clear error handling and alerts so a team knows immediately if an external service or field validation requires attention.',
    ],
    relatedSlugs: ['modernising-fragmented-business-tools-step-by-step', 'when-custom-software-makes-sense-for-growing-teams'],
  },
  {
    slug: 'modernising-fragmented-business-tools-step-by-step',
    title: 'Modernising Fragmented Business Tools Step by Step',
    category: 'Digital Transformation',
    publishedDate: '2026-10-19',
    readTime: '6 min read',
    featured: true,
    isSample: true,
    excerpt:
      'A pragmatic look at moving away from scattered spreadsheets and disconnected tools toward unified, maintainable digital workflows.',
    paragraphs: [
      'As small and medium-sized organisations grow, early workarounds like separate spreadsheets, chat threads, and manual checklistsoften remain in place long after they stop scaling cleanly.',
      'Digital transformation works best when it respects how staff actually operate today while removing duplicate entry and blind spots around key records.',
      'Phased rollouts let teams adapt gradually, validate data accuracy, and refine workflows before retiring older habits.',
    ],
    relatedSlugs: ['practical-workflow-automation-for-routine-operations', 'technology-priorities-for-small-and-medium-enterprises'],
  },
  {
    slug: 'when-custom-software-makes-sense-for-growing-teams',
    title: 'When Custom Software Makes Sense for Growing Teams',
    category: 'Software Development',
    publishedDate: '2026-11-03',
    readTime: '5 min read',
    featured: false,
    isSample: true,
    excerpt:
      'Evaluating trade-offs between standard off-the-shelf platforms and custom web applications tailored to specific operational rules.',
    paragraphs: [
      'Standard software tools are often the fastest way to get started, especially for general-purpose needs. However, custom software becomes compelling when core workflows depend on bespoke approval logic, specialised records, or tightly integrated internal views.',
      'Before commissioning custom development, teams should map out must have rules versus nice to have screens so the initial release stays focused and maintainable.',
      'Clean architecture and clear documentation ensure the software remains adaptable as business requirements evolve.',
    ],
    relatedSlugs: ['structuring-a-business-website-around-clear-user-intent', 'practical-workflow-automation-for-routine-operations'],
  },
  {
    slug: 'reducing-friction-in-online-store-checkout-flows',
    title: 'Reducing Friction in Online Store Checkout Flows',
    category: 'E-commerce',
    publishedDate: '2026-11-11',
    readTime: '4 min read',
    featured: false,
    isSample: true,
    excerpt:
      'Key usability and operational details that help online shoppers complete orders smoothly and help merchants manage fulfilment cleanly.',
    paragraphs: [
      'An e-commerce storefront succeeds when browsing, selecting variants, reviewing costs, and completing checkout feel straightforward on both mobile and desktop screens.',
      'Surprising fees late in checkout, unclear delivery or fulfilment expectations, and confusing form errors are common reasons buyers hesitate.',
      'Pairing a clear storefront interface with orderly order records helps teams fulfill purchases accurately after the click.',
    ],
    relatedSlugs: ['aligning-digital-campaigns-with-landing-page-clarity', 'technology-priorities-for-small-and-medium-enterprises'],
  },
  {
    slug: 'aligning-digital-campaigns-with-landing-page-clarity',
    title: 'Aligning Digital Campaigns with Landing Page Clarity',
    category: 'Digital Marketing',
    publishedDate: '2026-11-18',
    readTime: '5 min read',
    featured: false,
    isSample: true,
    excerpt:
      'Connecting social media and search visibility efforts to focused pages that answer visitor questions and support clear next steps.',
    paragraphs: [
      'Social media posts, search listings, and campaigns only convert interest into meaningful conversations when the destination page matches the promise of the message.',
      'Consistent terminology, clear headings, and visible contact or enquiry options help visitors verify relevance within seconds.',
      'Rather than chasing volume alone, aligning content with real service offerings builds steadier, higher-intent engagement.',
    ],
    relatedSlugs: ['structuring-a-business-website-around-clear-user-intent', 'reducing-friction-in-online-store-checkout-flows'],
  },
  {
    slug: 'technology-priorities-for-small-and-medium-enterprises',
    title: 'Technology Priorities for Small and Medium Enterprises',
    category: 'Technology for SMEs',
    publishedDate: '2026-11-22',
    readTime: '5 min read',
    featured: false,
    isSample: true,
    excerpt:
      'Practical criteria SMEs can use to sequence website, workflow, and software investments without over-engineering.',
    paragraphs: [
      'For small and medium-sized enterprises, every technology decision carries opportunity cost. Prioritising investments that directly improve customer clarity, response speed, or operational reliability usually delivers the clearest return.',
      'Avoid paying for complex features you do not need today; focus instead on solid fundamentals, clear ownership, and room to expand later.',
      'A disciplined roadmap keeps budgets predictable while steadily strengthening daily operations.',
    ],
    relatedSlugs: ['modernising-fragmented-business-tools-step-by-step', 'practical-workflow-automation-for-routine-operations'],
  },
  {
    slug: 'grounded-use-of-ai-assistants-in-business-workflows',
    title: 'Grounded Use of AI Assistive Tools in Business Workflows',
    category: 'Artificial Intelligence',
    publishedDate: '2026-11-25',
    readTime: '5 min read',
    featured: false,
    isSample: true,
    excerpt:
      'Where AI-assisted drafting, categorisation, and search support add practical value and why human review remains essential.',
    paragraphs: [
      'AI-assisted tools can help teams draft initial outlines, summarise long notes, or triage incoming text faster when paired with clear guardrails.',
      'However, accuracy, tone, and factual verification still require human oversight especially in client communications, specifications, and public-facing content.',
      'Treating AI as a supporting step inside a reviewed workflow keeps quality high and expectations realistic.',
    ],
    relatedSlugs: ['practical-workflow-automation-for-routine-operations', 'technology-priorities-for-small-and-medium-enterprises'],
  },
];

const CURRENCY_OPTIONS = ['USD', 'EUR', 'GBP', 'NGN', 'Other'];

// ---------------------------------------------------------------------------
// NAVIGATION & ROUTE HELPERS
// ---------------------------------------------------------------------------

/**
 * Normalises a path/view string into a clean canonical route identifier.
 */
function resolveRoute(inputPath = '/') {
  if (!inputPath || inputPath === '/') return '/';
  const cleaned = inputPath.split('?')[0].replace(/\/+$/, '') || '/';
  return cleaned;
}

function getSeoForRoute(route) {
  const clean = resolveRoute(route);
  const service = ACTIVE_SERVICES.find((s) => s.path === clean);
  if (service) {
    return {
      title: service.seo.metaTitle,
      description: service.seo.metaDescription,
      canonical: `https://aushield.example${service.path}`,
    };
  }
  if (clean.startsWith('/insights/')) {
    const slug = clean.replace('/insights/', '');
    const post = SAMPLE_INSIGHTS.find((p) => p.slug === slug);
    if (post) {
      return {
        title: `${post.title} | AUSHIELD Insights`,
        description: post.excerpt,
        canonical: `https://aushield.example/insights/${post.slug}`,
      };
    }
  }
  switch (clean) {
    case '/about':
      return {
        title: 'About AUSHIELD | Technology & Digital Solutions',
        description:
          'Learn about AUSHIELD, a specialised technology and digital solutions brand under Ausinko Global Resources Ltd.',
        canonical: 'https://aushield.example/about',
      };
    case '/services':
      return {
        title: 'Services | AUSHIELD',
        description:
          'Explore AUSHIELD active services in web development, e-commerce, digital transformation, business automation, software development, and digital marketing.',
        canonical: 'https://aushield.example/services',
      };
    case '/solutions':
      return {
        title: 'Digital Solutions | AUSHIELD',
        description:
          'Digital solutions built around your business—websites, e-commerce platforms, management systems, automated workflows, and custom web applications.',
        canonical: 'https://aushield.example/solutions',
      };
    case '/process':
      return {
        title: 'Our Process | AUSHIELD',
        description:
          'Discover the eight-stage development and implementation lifecycle at AUSHIELD, from initial consultation to maintenance and support.',
        canonical: 'https://aushield.example/process',
      };
    case '/insights':
      return {
        title: 'Insights & Articles | AUSHIELD',
        description:
          'Articles and practical notes on website development, business automation, digital transformation, software development, and digital growth.',
        canonical: 'https://aushield.example/insights',
      };
    case '/contact':
      return {
        title: 'Contact AUSHIELD | Start a Project Enquiry',
        description:
          'Get in touch with AUSHIELD via email, phone, WhatsApp, or our project enquiry form.',
        canonical: 'https://aushield.example/contact',
      };
    case '/privacy-policy':
      return {
        title: 'Privacy Policy | AUSHIELD',
        description: 'How AUSHIELD handles enquiry details, contact information, and privacy preferences.',
        canonical: 'https://aushield.example/privacy-policy',
      };
    case '/terms-and-conditions':
      return {
        title: 'Terms and Conditions | AUSHIELD',
        description: 'Terms and conditions governing use of the AUSHIELD website and enquiry channels.',
        canonical: 'https://aushield.example/terms-and-conditions',
      };
    default:
      return {
        title: 'AUSHIELD | Technology. Digital Growth. Innovation.',
        description:
          'AUSHIELD delivers practical technology solutions, web & software development, digital transformation, business automation, and digital growth.',
        canonical: 'https://aushield.example/',
      };
  }
}

// ---------------------------------------------------------------------------
// SUBTLE DARK-TECH BACKGROUND & MOTION HOOK
// ---------------------------------------------------------------------------

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/**
 * Lightweight, GPU-friendly dark-tech grid & subtle architectural accent backdrop.
 * Avoids heavy blur/neon/glows and respects prefers-reduced-motion.
 */
function DarkTechBackdrop({ reducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08090A]"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #9CA3AF 1px, transparent 1px), linear-gradient(to bottom, #9CA3AF 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Top quiet radial fade */}
      <div
        className={`absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#F97316]/[0.04] blur-3xl ${
          reducedMotion ? '' : 'transition-transform duration-1000'
        }`}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// REUSABLE UI COMPONENTS
// ---------------------------------------------------------------------------

function BrandMark({ onNavigate }: any) {
  return (
    <button
      type="button"
      onClick={() => onNavigate('/')}
      className="group inline-flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-md py-1"
      aria-label="AUSHIELD Home"
    >
      <img
        src={aushieldLogo}
        alt="AUSHIELD Official Logo"
        className="h-14 w-14 rounded-md object-contain"
      />

      <span className="flex flex-col">
        <span className="text-[10px] font-medium tracking-[0.12em] text-[#8E96A4] uppercase">
          Digital Solutions
        </span>
      </span>
    </button>
  );
}

function FutureExpansionBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-[#343A46] bg-[#14171C] px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#C5CCD6] uppercase ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]/80" />
      FUTURE EXPANSION / COMING SOON
    </span>
  );
}

function PrimaryButton({ children, onClick, type = 'button', disabled = false, className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-[#F97316] px-5 py-3 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090A] ${className}`}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, type = 'button', className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-md border border-[#2A2F3A] bg-[#0E1013] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#434B5B] hover:bg-[#14171C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090A] ${className}`}
    >
      {children}
    </button>
  );
}

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';
  return (
    <div className={alignment}>
      {eyebrow && (
        <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.2]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm leading-relaxed text-[#A4ACB9] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// NAVIGATION HEADER & MOBILE DRAWER
// ---------------------------------------------------------------------------

const PRIMARY_NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services', hasDropdown: true },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Process', path: '/process' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];

function Navbar({ currentRoute, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isServicesActive =
    currentRoute === '/services' || currentRoute.startsWith('/services/');

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E222A] bg-[#08090A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandMark onNavigate={onNavigate} />

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            if (item.hasDropdown) {
              return (
                <div key={item.path} className="relative" ref={dropdownRef}>
                  <div className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className={`rounded-l-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        isServicesActive
                          ? 'text-[#F97316]'
                          : 'text-[#C5CCD6] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                    <button
                      type="button"
                      aria-expanded={servicesDropdownOpen}
                      aria-label="Toggle services menu"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      className={`rounded-r-md py-2 pr-2 pl-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        isServicesActive
                          ? 'text-[#F97316]'
                          : 'text-[#8E96A4] hover:text-white'
                      }`}
                    >
                      <ChevronRight
                        className={`h-4 w-4 transition-transform ${
                          servicesDropdownOpen ? 'rotate-90' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {servicesDropdownOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 mt-2 w-80 rounded-lg border border-[#242933] bg-[#0E1013] p-2 shadow-2xl"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => onNavigate('/services')}
                        className="mb-1 flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-semibold tracking-wider text-[#F97316] uppercase hover:bg-[#14171C]"
                      >
                        <span>All Active Services (6)</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <div className="my-1 border-t border-[#1E222A]" />
                      {ACTIVE_SERVICES.map((svc) => {
                        const Icon = svc.icon;
                        const active = currentRoute === svc.path;
                        return (
                          <button
                            key={svc.slug}
                            type="button"
                            role="menuitem"
                            onClick={() => onNavigate(svc.path)}
                            className={`flex w-full items-start gap-2.5 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                              active
                                ? 'bg-[#14171C] text-white'
                                : 'text-[#C5CCD6] hover:bg-[#14171C] hover:text-white'
                            }`}
                          >
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                            <span>{svc.shortTitle}</span>
                          </button>
                        );
                      })}
                      <div className="my-1 border-t border-[#1E222A]" />
                      <div className="px-3 py-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#8E96A4]">
                            Cybersecurity
                          </span>
                          <span className="rounded bg-[#14171C] px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-[#8E96A4] uppercase">
                            FUTURE EXPANSION / COMING SOON
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active = currentRoute === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate(item.path)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  active ? 'text-[#F97316]' : 'text-[#C5CCD6] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold tracking-wide text-[#08090A] uppercase transition-colors hover:bg-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <span>Start an Enquiry</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-md border border-[#242933] bg-[#0E1013] p-2 text-white hover:border-[#3A4150] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E222A] bg-[#0E1013] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                currentRoute === item.path ||
                (item.path === '/services' && currentRoute.startsWith('/services/'));
              return (
                <div key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium ${
                      active
                        ? 'bg-[#14171C] text-[#F97316]'
                        : 'text-[#D0D6E0] hover:bg-[#14171C] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#7C8594]" />
                  </button>
                  {item.path === '/services' && (
                    <div className="mt-1 mb-2 ml-3 space-y-1 border-l border-[#242933] pl-3">
                      {ACTIVE_SERVICES.map((svc) => (
                        <button
                          key={svc.slug}
                          type="button"
                          onClick={() => onNavigate(svc.path)}
                          className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs ${
                            currentRoute === svc.path
                              ? 'font-semibold text-[#F97316]'
                              : 'text-[#A4ACB9] hover:text-white'
                          }`}
                        >
                          {svc.shortTitle}
                        </button>
                      ))}
                      <div className="px-2.5 py-1.5 text-[11px] text-[#8E96A4]">
                        Cybersecurity — <span className="uppercase">Future Expansion / Coming Soon</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pt-3">
              <PrimaryButton onClick={() => onNavigate('/contact')} className="w-full">
                Start an Enquiry
                <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

// ---------------------------------------------------------------------------
// FOOTER & FLOATING WHATSAPP ACTION
// ---------------------------------------------------------------------------

function Footer({ onNavigate }: any) {
  return (
    <footer className="relative z-10 border-t border-[#1E222A] bg-[#08090A]">

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">

        {/* FOUR COLUMN LAYOUT */}
        <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* COLUMN 1: AUSHIELD */}
          <div className="lg:col-span-3" text-left>

          

            <div className="mt-4 border-t border-[#1E222A] pt-3">

              <p className="text-xs leading-5 text-[#8E96A4]">
                A specialised technology brand under
              </p>

              <a
                href={OFFICIAL_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#A4ACB9] underline underline-offset-4 transition-colors hover:text-[#F97316]"
              >
                {OFFICIAL_CONTACT.parentCompany}
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>

            </div>

          </div>


          {/* COLUMN 2: SERVICES */}
          <div className="lg:col-span-3" text-left>

            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Services
            </h3>

            <ul className="mt-5 space-y-3">

              {ACTIVE_SERVICES.map((svc) => (
                <li key={svc.slug}>

                  <button
                    type="button"
                    onClick={() => onNavigate(svc.path)}
                    className="text-left text-sm leading-5 text-[#A4ACB9] transition-colors hover:text-[#F97316]"
                  >
                    {svc.shortTitle}
                  </button>

                </li>
              ))}

              <li className="pt-1">

                <div className="flex flex-wrap items-left gap-2">

                  <span className="text-sm text-[#A4ACB9]">
                    Cybersecurity
                  </span>

                  <span className="rounded border border-[#262B35] bg-[#0E1013] px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-[#F97316]">
                    Coming Soon
                  </span>

                </div>

              </li>

            </ul>

          </div>


          {/* COLUMN 3: COMPANY */}
          <div className="lg:col-span-3">

            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3">

              {[
                { label: 'About AUSHIELD', path: '/about' },
                { label: 'Digital Solutions', path: '/solutions' },
                { label: 'Our Process', path: '/process' },
                { label: 'Insights & Articles', path: '/insights' },
                { label: 'Contact Us', path: '/contact' },
                { label: 'Privacy Policy', path: '/privacy-policy' },
                { label: 'Terms & Conditions', path: '/terms-and-conditions' },
              ].map((link) => (

                <li key={link.path}>

                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="text-left text-sm leading-5 text-[#A4ACB9] transition-colors hover:text-[#F97316]"
                  >
                    {link.label}
                  </button>

                </li>

              ))}

            </ul>

          </div>


          {/* COLUMN 4: DIRECT CONTACT */}
          <div className="lg:col-span-3" text-left>

            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Direct Contact
            </h3>

            <div className="mt-5 space-y-4">

              {/* EMAIL */}
              <a
                href={`mailto:${OFFICIAL_CONTACT.email}`}
                className="flex items-start gap-3 text-sm text-[#A4ACB9] transition-colors hover:text-[#F97316]"
              >

                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />

                <span className="min-w-0 break-all leading-5">
                  {OFFICIAL_CONTACT.email}
                </span>

              </a>


              {/* PHONE */}
              <a
                href={OFFICIAL_CONTACT.phoneHref}
                className="flex items-center gap-3 text-sm text-[#A4ACB9] transition-colors hover:text-[#F97316]"
              >

                <Phone className="h-4 w-4 shrink-0 text-[#F97316]" />

                <span className="leading-5">
                  {OFFICIAL_CONTACT.phoneDisplay}
                </span>

              </a>


              {/* WHATSAPP */}
              <a
                href={OFFICIAL_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#A4ACB9] transition-colors hover:text-[#F97316]"
              >

                <MessageSquare className="h-4 w-4 shrink-0 text-[#F97316]" />

                <span className="leading-5">
                  WhatsApp: {OFFICIAL_CONTACT.phoneDisplay}
                </span>

              </a>

            </div>

          </div>

        </div>


        {/* COPYRIGHT SECTION */}
        <div className="mt-9 flex flex-col justify-between gap-3 border-t border-[#1E222A] pt-5 text-xs text-[#737D8D] sm:flex-row sm:items-center">

          <p className="leading-5">
            © {new Date().getFullYear()} AUSHIELD. A brand of {OFFICIAL_CONTACT.parentCompany} All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">

            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="transition-colors hover:text-[#F97316]"
            >
              Privacy Policy
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/terms-and-conditions')}
              className="transition-colors hover:text-[#F97316]"
            >
              Terms & Conditions
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}

function FloatingWhatsAppButton() {
  return (
    <a
      href={OFFICIAL_CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AUSHIELD on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#F97316]/50 bg-[#0E1013] px-4 py-3 text-xs font-semibold tracking-wide text-white shadow-xl transition-all hover:border-[#F97316] hover:bg-[#14171C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F97316] text-[#08090A]">
        <MessageSquare className="h-3.5 w-3.5" />
      </span>
      <span className="hidden sm:inline">WhatsApp AUSHIELD</span>
    </a>
  );
}

// ---------------------------------------------------------------------------
// PAGE VIEWS
// ---------------------------------------------------------------------------

function HomePage({ onNavigate }) {
  const featuredInsights = SAMPLE_INSIGHTS.filter((item) => item.featured);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden pt-14 sm:pt-20 lg:pt-24">
  {/* AUSHIELD Technology Background */}
  <div className="pointer-events-none absolute inset-0 -z-10">
    <img
      src={heroBackground}
      alt=""
      aria-hidden="true"
      className="h-full w-full object-cover object-center opacity-50"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-[#08090A]/95 via-[#08090A]/75 to-[#08090A]/60" />
    <div className="absolute inset-0 bg-[#08090A]/20" />
  </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#242933] bg-[#0E1013] px-3.5 py-1.5 text-xs font-medium text-[#C5CCD6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                <span>Technology & Digital Solutions • A Brand of {OFFICIAL_CONTACT.parentCompany}</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Digital solutions built for{' '}
                <span className="text-[#F97316]">real business growth.</span>
              </h1>

              <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
                From high-performing websites and e-commerce platforms to custom software and
                automated workflows, AUSHIELD turns operational challenges into clear, scalable
                digital systems.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <PrimaryButton onClick={() => onNavigate('/contact')}>
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </PrimaryButton>
                <SecondaryButton onClick={() => onNavigate('/services')}>
                  <span>Explore Our Services</span>
                </SecondaryButton>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1E222A] pt-6 text-xs text-[#8E96A4]">
                <span>Six Active Disciplines</span>
                <span className="text-[#2D3340]">•</span>
                <span>Structured 8-Stage Process</span>
                <span className="text-[#2D3340]">•</span>
                <span>Solutions Tailored to Your Operations</span>
              </div>
            </div>

            
          </div>
        </div>
      </section>

      {/* Active Services Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex w-full flex-col items-center justify-center text-center">

  <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316] uppercase">
    Active Services
  </p>

  <h2 className="mx-auto mt-4 w-full max-w-4xl text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
    Practical capabilities built around real business needs
  </h2>

  <p className="mx-auto mt-4 w-full max-w-3xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
    Every engagement is tailored to operational clarity, reliable execution, and measurable business value.
  </p>

  <button
    type="button"
    onClick={() => onNavigate('/services')}
    className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#F97316] transition-colors hover:text-white"
  >
    <span>View all services</span>
    <ArrowRight className="h-4 w-4" />
  </button>

</div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.slug}
                className="group flex flex-col justify-between rounded-xl border border-[#22262F] bg-[#0E1013] p-6 transition-colors hover:border-[#343B49] hover:bg-[#14171C]/80"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262C37] bg-[#14171C] text-[#F97316]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{svc.shortTitle}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB9]">{svc.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1E222A]">
                  <button
                    type="button"
                    onClick={() => onNavigate(svc.path)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#F97316] uppercase group-hover:gap-2 transition-all"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Solutions & Process Overview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-7 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.15em] text-[#F97316] uppercase">
              Tailored Implementations
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              DIGITAL SOLUTIONS BUILT AROUND YOUR BUSINESS.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A4ACB9]">
              We design and implement business websites, e-commerce platforms, management and
              inventory systems, CRM workflows, automated business processes, and custom web
              applications shaped to your operations.
            </p>
            <div className="mt-6">
              <SecondaryButton onClick={() => onNavigate('/solutions')}>
                <span>Browse Solution Categories</span>
                <ArrowRight className="h-4 w-4" />
              </SecondaryButton>
            </div>
          </div>

          <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-7 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.15em] text-[#F97316] uppercase">
              Structured Execution
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              An eight-stage delivery lifecycle from consultation to support
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A4ACB9]">
              Every project moves through clear stages initial consultation, requirements gathering,
              proposal and quotation, design and planning, development, QA testing, deployment, and
              ongoing maintenance and support.
            </p>
            <div className="mt-6">
              <SecondaryButton onClick={() => onNavigate('/process')}>
                <span>See Our 8-Stage Process</span>
                <ArrowRight className="h-4 w-4" />
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Insights Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <SectionHeading
            eyebrow="Insights"
            title="Practical notes on digital systems and business growth"
            description="Sample editorial perspectives on web architecture, workflow automation, and digital modernisation."
          />
          <button
            type="button"
            onClick={() => onNavigate('/insights')}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#F97316] hover:underline"
          >
            <span>All insights</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredInsights.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-xl border border-[#22262F] bg-[#0E1013] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#8E96A4]">
                  <span className="font-medium text-[#F97316]">{post.category}</span>
                  <span>{post.publishedDate}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB9]">{post.excerpt}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#1E222A] flex items-center justify-between">
                <span className="text-[11px] text-[#8E96A4]">Sample Article</span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/insights/${post.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#F97316]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#262C37] bg-[#0E1013] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.15em] text-[#F97316] uppercase">
                Start a Conversation
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                LET’S TALK ABOUT YOUR NEXT PROJECT.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A4ACB9] sm:text-base">
                Have a project in mind or need a technology partner? Get in touch with AUSHIELD.
                We’d be happy to discuss your requirements and explore how we can help.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton onClick={() => onNavigate('/contact')}>
                <span>Contact AUSHIELD</span>
                <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          About AUSHIELD
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Practical technology and digital solutions focused on real business outcomes
        </h1>
        <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
          AUSHIELD is a technology and digital solutions brand established to help individuals,
          startups, small and medium-sized enterprises, established companies, corporate
          organisations, educational institutions, NGOs, and professional service providers improve
          operations, strengthen digital presence, automate processes, and achieve sustainable growth.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#A4ACB9]">
          We believe technology should not merely make businesses look modern. It should make them
          work better, operate smarter, and grow faster.
        </p>
      </section>

      {/* Parent Company & Sister Brands */}
      <section className="rounded-xl border border-[#22262F] bg-[#0E1013] p-7 sm:p-9">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.15em] text-[#F97316] uppercase">
            Corporate Structure
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Part of {OFFICIAL_CONTACT.parentCompany}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A4ACB9] sm:text-base">
            AUSHIELD operates as a specialised technology and digital solutions brand under{' '}
            <strong className="font-semibold text-white">{OFFICIAL_CONTACT.parentCompany}</strong>,
            maintaining its own independent brand identity, operations, website, service offerings,
            and marketing strategy while contributing to the broader corporate family.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#232832] bg-[#08090A] px-4 py-3.5">
            <div>
              <p className="text-xs text-[#8E96A4]">Parent Company Motto</p>
              <p className="text-sm font-medium text-white">
                “{OFFICIAL_CONTACT.parentMotto}”
              </p>
            </div>
            <a
              href={OFFICIAL_CONTACT.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] hover:underline"
            >
              <span>Visit Parent Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SISTER_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className={`rounded-lg border p-5 ${
                brand.active
                  ? 'border-[#F97316]/50 bg-[#14171C]'
                  : 'border-[#22262F] bg-[#14171C]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold tracking-wide text-white">{brand.name}</h3>
                {brand.active && (
                  <span className="rounded bg-[#F97316]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#F97316] uppercase">
                    Current Brand
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs font-medium text-[#C5CCD6]">{brand.domain}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A4ACB9]">{brand.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Scope vs Future Expansion */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-7">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Current Scope
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">Six Active Service Areas</h2>
          <p className="mt-2 text-sm text-[#A4ACB9]">
            Our active work spans six core disciplines:
          </p>
          <ul className="mt-4 space-y-2.5">
            {ACTIVE_SERVICES.map((svc) => (
              <li key={svc.slug} className="flex items-center justify-between text-sm text-white">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                  {svc.shortTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(svc.path)}
                  className="text-xs font-medium text-[#F97316] hover:underline"
                >
                  Details
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8E96A4] uppercase">
              Planned Roadmap
            </p>
            <FutureExpansionBadge />
          </div>
          <h2 className="mt-2 text-xl font-semibold text-white">
            {CYBERSECURITY_EXPANSION.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A4ACB9]">
            {CYBERSECURITY_EXPANSION.summary}
          </p>
          <div className="mt-6">
            <PrimaryButton onClick={() => onNavigate('/contact')}>
              <span>Enquire About Active Services</span>
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServicesOverviewPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Services
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Six active digital and software disciplines
        </h1>
        <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
          Select any active service below to review deliverables, operational problems solved, key
          benefits, and how to start an enquiry.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ACTIVE_SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div
              key={svc.slug}
              className="flex flex-col justify-between rounded-xl border border-[#22262F] bg-[#0E1013] p-6 transition-colors hover:border-[#363E4D]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262C37] bg-[#14171C] text-[#F97316]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-[#8E96A4]">Active Service</span>
                </div>
                <h2 className="mt-5 text-xl font-semibold text-white">{svc.shortTitle}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB9]">{svc.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[#1E222A] pt-4 text-xs text-[#C5CCD6]">
                  {svc.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F97316]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#1E222A] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(svc.path)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:underline"
                >
                  <span>View Service Page</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', { preselectedService: svc.dropdownLabel })}
                  className="text-xs font-medium text-[#A4ACB9] hover:text-white"
                >
                  Enquire
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Cybersecurity Clearly Labelled Future Expansion / Coming Soon */}
      <section className="rounded-xl border border-[#242933] bg-[#0E1013] p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-semibold text-white">Cybersecurity</h2>
              <FutureExpansionBadge />
            </div>
            <p className="mt-2 max-w-2xl text-sm text-[#A4ACB9]">
              {CYBERSECURITY_EXPANSION.summary}
            </p>
          </div>
          <SecondaryButton onClick={() => onNavigate('/contact')}>
            <span>Contact About Active Services</span>
          </SecondaryButton>
        </div>
      </section>
    </div>
  );
}

function ServiceDetailPage({ service, onNavigate }) {
  const Icon = service.icon;
  const relatedServices = ACTIVE_SERVICES.filter((item) =>
    service.relatedSlugs.includes(item.slug)
  );

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E96A4]">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="hover:text-white"
        >
          Home
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="hover:text-white"
        >
          Services
        </button>
        <span>/</span>
        <span className="text-white">{service.shortTitle}</span>
      </div>

      {/* Dedicated Hero */}
      <section className="rounded-2xl border border-[#22262F] bg-[#0E1013] p-7 sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#282E3B] bg-[#14171C] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#F97316] uppercase">
            <Icon className="h-4 w-4" />
            <span>{service.heroTagline}</span>
          </div>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {service.shortTitle}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
            {service.introduction}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <PrimaryButton
              onClick={() =>
                onNavigate('/contact', { preselectedService: service.dropdownLabel })
              }
            >
              <span>Enquire About {service.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
            <SecondaryButton onClick={() => onNavigate('/process')}>
              <span>See How We Deliver</span>
            </SecondaryButton>
          </div>
        </div>
      </section>

      {/* Deliverables, Problems Solved, Benefits */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-6">
          <h2 className="text-lg font-semibold text-white">Key Offerings & Deliverables</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#A4ACB9]">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-6">
          <h2 className="text-lg font-semibold text-white">Problems Solved</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#A4ACB9]">
            {service.problemsSolved.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-6">
          <h2 className="text-lg font-semibold text-white">Business Benefits</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#A4ACB9]">
            {service.benefits.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Services */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-white">Related Services</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {relatedServices.map((rel) => {
            const RelIcon = rel.icon;
            return (
              <div
                key={rel.slug}
                className="flex flex-col justify-between rounded-xl border border-[#22262F] bg-[#0E1013] p-5"
              >
                <div>
                  <RelIcon className="h-5 w-5 text-[#F97316]" />
                  <h3 className="mt-3 text-base font-semibold text-white">{rel.shortTitle}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A4ACB9]">{rel.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(rel.path)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function SolutionsPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Solutions
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          DIGITAL SOLUTIONS BUILT AROUND YOUR BUSINESS.
        </h1>
        <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
          The categories below represent practical digital systems and solution architectures that
          AUSHIELD can design, develop, or implement around your business requirements rather than
          rigid off-the-shelf proprietary products.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SOLUTION_CATEGORIES.map((sol) => (
          <div
            key={sol.title}
            className="flex flex-col justify-between rounded-xl border border-[#22262F] bg-[#0E1013] p-6"
          >
            <div>
              <span className="inline-block rounded bg-[#14171C] px-2.5 py-1 text-[11px] font-medium text-[#A4ACB9]">
                Solution Category
              </span>
              <h2 className="mt-4 text-lg font-semibold text-white">{sol.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A4ACB9]">{sol.description}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#1E222A] pt-4 text-xs">
              <button
                type="button"
                onClick={() => onNavigate(`/services/${sol.slug}`)}
                className="font-medium text-[#C5CCD6] hover:text-white"
              >
                {sol.relatedService}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1 font-semibold text-[#F97316] hover:underline"
              >
                <span>Request Scope</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function ProcessPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Our Process
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          A transparent eight-stage development lifecycle
        </h1>
        <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
          From initial consultation through post-launch maintenance and support, our process keeps
          requirements clear, milestones structured, and handoffs predictable.
        </p>
      </section>

      <section className="relative">
        <div className="space-y-4">
          {PROCESS_STAGES.map((stage, index) => (
            <div
              key={stage.step}
              className="grid grid-cols-1 gap-4 rounded-xl border border-[#22262F] bg-[#0E1013] p-6 md:grid-cols-12 md:items-center"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2C323F] bg-[#14171C] font-mono text-sm font-bold text-[#F97316]">
                  {stage.step}
                </span>
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-[#8E96A4] uppercase">
                    Stage {index + 1} of {PROCESS_STAGES.length}
                  </p>
                  <h2 className="text-lg font-semibold text-white">{stage.title}</h2>
                </div>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[#A4ACB9]">{stage.summary}</p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span className="inline-block rounded-md border border-[#232832] bg-[#14171C] px-3 py-1.5 text-xs text-[#C5CCD6]">
                  {stage.focus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[#22262F] bg-[#0E1013] p-7 sm:p-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-white">Ready to begin with Stage 01?</h2>
          <p className="mt-1.5 text-sm text-[#A4ACB9]">
            Share your objectives and timeline with AUSHIELD to schedule an initial consultation.
          </p>
        </div>
        <PrimaryButton onClick={() => onNavigate('/contact')}>
          <span>Start Initial Consultation</span>
          <ArrowRight className="h-4 w-4" />
        </PrimaryButton>
      </section>
    </div>
  );
}

function InsightsListPage({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAMPLE_INSIGHTS.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.paragraphs.some((p) => p.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPosts = SAMPLE_INSIGHTS.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Insights & Articles
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Notes on web systems, automation, and digital growth
        </h1>
        <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
          Sample editorial articles illustrating how AUSHIELD thinks about practical digital
          execution. Clearly marked as sample content.
        </p>
      </section>

      {/* Featured Row */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold tracking-[0.15em] text-[#F97316] uppercase">
          Featured Articles
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-xl border border-[#262C37] bg-[#0E1013] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#8E96A4]">
                  <span className="font-semibold text-[#F97316]">{post.category}</span>
                  <span>{post.publishedDate}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A4ACB9]">{post.excerpt}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#1E222A] pt-4">
                <span className="rounded bg-[#14171C] px-2 py-0.5 text-[10px] font-medium text-[#8E96A4]">
                  Sample Content
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/insights/${post.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Search & Category Filter */}
      <section className="space-y-6 rounded-xl border border-[#22262F] bg-[#0E1013] p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8E96A4]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by topic or keyword..."
              aria-label="Search blog articles"
              className="w-full rounded-md border border-[#2A2F3A] bg-[#08090A] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-[#8E96A4]">
            <Filter className="h-3.5 w-3.5 text-[#F97316]" />
            <span>
              Showing {filteredPosts.length} of {SAMPLE_INSIGHTS.length} sample articles
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#F97316] text-[#08090A] font-semibold'
                    : 'border border-[#262C37] bg-[#14171C] text-[#C5CCD6] hover:border-[#3A4150] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Results */}
      <section>
        {filteredPosts.length === 0 ? (
          <div className="rounded-xl border border-[#22262F] bg-[#0E1013] p-10 text-center">
            <p className="text-base font-medium text-white">No matching sample articles found</p>
            <p className="mt-1 text-sm text-[#A4ACB9]">
              Try clearing your search filter or choosing another category.
            </p>
            <div className="mt-4">
              <SecondaryButton
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                <span>Reset Filters</span>
              </SecondaryButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-xl border border-[#22262F] bg-[#0E1013] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E96A4]">
                    <span className="font-semibold text-[#F97316]">{post.category}</span>
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.publishedDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-white">{post.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB9]">{post.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1E222A] pt-4">
                  <span className="text-[11px] text-[#8E96A4]">Sample Content</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/insights/${post.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function InsightArticlePage({ post, onNavigate }) {
  const relatedPosts = SAMPLE_INSIGHTS.filter((item) => post.relatedSlugs.includes(item.slug));

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <button
        type="button"
        onClick={() => onNavigate('/insights')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A4ACB9] hover:text-white"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back to Insights</span>
      </button>

      <article className="rounded-2xl border border-[#22262F] bg-[#0E1013] p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E96A4]">
          <span className="font-semibold text-[#F97316]">{post.category}</span>
          <span>•</span>
          <span>{post.publishedDate}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span className="rounded bg-[#14171C] px-2 py-0.5 text-[10px] font-medium text-[#C5CCD6]">
            Sample Article
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 border-b border-[#1E222A] pb-6 text-base leading-relaxed text-[#C5CCD6]">
          {post.excerpt}
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#A4ACB9] sm:text-base">
          {post.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Related Articles</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedPosts.map((rel) => (
              <div
                key={rel.slug}
                className="rounded-xl border border-[#22262F] bg-[#0E1013] p-5"
              >
                <span className="text-xs font-semibold text-[#F97316]">{rel.category}</span>
                <h3 className="mt-1.5 text-base font-semibold text-white">{rel.title}</h3>
                <button
                  type="button"
                  onClick={() => onNavigate(`/insights/${rel.slug}`)}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#F97316]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ContactPage({ preselectedService }) {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    companyName: '',
    serviceRequired: preselectedService || '',
    projectBudget: '',
    preferredCurrency: 'USD',
    projectDescription: '',
    websiteTrap: '', // Honeypot anti-spam field (must stay empty)
  });

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  function validateForm(values) {
    const nextErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!values.country.trim()) {
      nextErrors.country = 'Country is required.';
    }

    if (!values.serviceRequired) {
      nextErrors.serviceRequired = 'Please select an active service.';
    }

    if (!values.projectDescription.trim()) {
      nextErrors.projectDescription = 'Please provide a brief description of your project.';
    } else if (values.projectDescription.trim().length < 15) {
      nextErrors.projectDescription =
        'Please share a little more detail (at least 15 characters) about your requirements.';
    }

    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Honeypot check
    if (formState.websiteTrap.trim() !== '') {
      setStatus('error');
      setFeedbackMessage('Submission blocked due to spam check.');
      return;
    }

    const validationErrors = validateForm(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      /**
       * PRODUCTION BACKEND INTEGRATION POINT:
       * Replace or pair this endpoint with your server route / serverless function or
       * form delivery service (e.g., `/api/enquiry` or configured endpoint) that sends
       * structured enquiries to `aushield.digitalsolution@gmail.com` without exposing
       * API keys or secret credentials in client code.
       */
      const endpoint = '/api/enquiry';
      const payload = {
        fullName: formState.fullName.trim(),
        email: formState.email.trim(),
        phone: formState.phone.trim(),
        country: formState.country.trim(),
        companyName: formState.companyName.trim(),
        serviceRequired: formState.serviceRequired,
        projectBudget: formState.projectBudget.trim(),
        preferredCurrency: formState.preferredCurrency,
        projectDescription: formState.projectDescription.trim(),
        recipientEmail: OFFICIAL_CONTACT.email,
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Enquiry delivery endpoint returned status ${response.status}`);
      }

      setStatus('success');
      setFeedbackMessage(
        `Thank you. Your enquiry has been prepared for delivery to ${OFFICIAL_CONTACT.email}.`
      );
      setFormState({
        fullName: '',
        email: '',
        phone: '',
        country: '',
        companyName: '',
        serviceRequired: '',
        projectBudget: '',
        preferredCurrency: 'USD',
        projectDescription: '',
        websiteTrap: '',
      });
    } catch (err) {
      // Honest error handling when backend / API endpoint is not yet connected in preview
      setStatus('error');
      setFeedbackMessage(
        `Unable to submit automatically because the backend delivery endpoint (/api/enquiry) is not configured in this preview environment. You can reach AUSHIELD directly at ${OFFICIAL_CONTACT.email} or ${OFFICIAL_CONTACT.phoneDisplay}.`
      );
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* CTA Header */}
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Contact Us
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          LET’S TALK ABOUT YOUR NEXT PROJECT.
        </h1>
        <p className="mx-auto mt-5 w-full max-w-4xl text-center text-base leading-relaxed text-[#A4ACB9] sm:text-lg">
          Have a project in mind or need a technology partner? Get in touch with AUSHIELD. We’d be
          happy to discuss your requirements and explore how we can help.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={`mailto:${OFFICIAL_CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-5 py-3 text-xs font-semibold tracking-wider text-[#08090A] uppercase transition-colors hover:bg-[#EA580C]"
          >
            <Mail className="h-4 w-4" />
            <span>SEND US AN EMAIL</span>
          </a>

          <a
            href={OFFICIAL_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#2A2F3A] bg-[#0E1013] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#3E4656] hover:bg-[#14171C]"
          >
            <MessageSquare className="h-4 w-4 text-[#F97316]" />
            <span>CHAT WITH US ON WHATSAPP</span>
          </a>

          <a
            href={OFFICIAL_CONTACT.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-[#2A2F3A] bg-[#0E1013] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#3E4656] hover:bg-[#14171C]"
          >
            <Phone className="h-4 w-4 text-[#F97316]" />
            <span>CALL AUSHIELD</span>
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Elevated Dark Form Container */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#262C37] bg-[#0E1013] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">Project Enquiry Form</h2>
            <p className="mt-1 text-sm text-[#A4ACB9]">
              Complete the details below. Enquiries are routed to {OFFICIAL_CONTACT.email}.
            </p>

            {status === 'success' && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>{feedbackMessage}</div>
              </div>
            )}

            {status === 'error' && feedbackMessage && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-lg border border-[#F97316]/50 bg-[#1A120B] p-4 text-sm text-[#FED7AA]"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" />
                <div>{feedbackMessage}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="websiteTrap">Website</label>
                <input
                  id="websiteTrap"
                  name="websiteTrap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.websiteTrap}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Full Name <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formState.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#F97316]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Email Address <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#F97316]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Phone Number <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="+234 810 412 3463"
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#F97316]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Country <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={formState.country}
                    onChange={handleChange}
                    placeholder="Your country"
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-[#F97316]">{errors.country}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={formState.companyName}
                    onChange={handleChange}
                    placeholder="Organisation or business name (optional)"
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Service Required <span className="text-[#F97316]">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={formState.serviceRequired}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
                  >
                    <option value="">Select an active service</option>
                    {ACTIVE_SERVICES.map((svc) => (
                      <option key={svc.slug} value={svc.dropdownLabel}>
                        {svc.dropdownLabel}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1 text-xs text-[#F97316]">{errors.serviceRequired}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="projectBudget"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Project Budget (Optional)
                  </label>
                  <input
                    id="projectBudget"
                    name="projectBudget"
                    type="text"
                    value={formState.projectBudget}
                    onChange={handleChange}
                    placeholder="e.g. 2,500 or 1,500,000"
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="preferredCurrency"
                    className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                  >
                    Preferred Currency
                  </label>
                  <select
                    id="preferredCurrency"
                    name="preferredCurrency"
                    value={formState.preferredCurrency}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none"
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
                  className="block text-xs font-medium tracking-wide text-[#C5CCD6]"
                >
                  Project Description <span className="text-[#F97316]">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={5}
                  value={formState.projectDescription}
                  onChange={handleChange}
                  placeholder="Describe what you want to build, automate, or improve, along with any key goals or timelines."
                  className="mt-1.5 w-full rounded-md border border-[#2A2F3A] bg-[#14171C] px-3.5 py-2.5 text-sm text-white placeholder-[#7C8594] focus:border-[#F97316] focus:outline-none"
                />
                {errors.projectDescription && (
                  <p className="mt-1 text-xs text-[#F97316]">{errors.projectDescription}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-[#08090A] transition-colors hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'submitting' ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Direct Official Contact Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-[#22262F] bg-[#0E1013] p-6">
            <h2 className="text-base font-semibold text-white">Direct Contact Details</h2>
            <div className="mt-5 space-y-4 text-sm">
              <div className="rounded-lg border border-[#1E222A] bg-[#14171C] p-3.5">
                <p className="text-xs text-[#8E96A4]">Official Email</p>
                <a
                  href={`mailto:${OFFICIAL_CONTACT.email}`}
                  className="mt-0.5 block font-medium text-white hover:text-[#F97316] break-all"
                >
                  {OFFICIAL_CONTACT.email}
                </a>
              </div>

              <div className="rounded-lg border border-[#1E222A] bg-[#14171C] p-3.5">
                <p className="text-xs text-[#8E96A4]">Official Phone</p>
                <a
                  href={OFFICIAL_CONTACT.phoneHref}
                  className="mt-0.5 block font-medium text-white hover:text-[#F97316]"
                >
                  {OFFICIAL_CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="rounded-lg border border-[#1E222A] bg-[#14171C] p-3.5">
                <p className="text-xs text-[#8E96A4]">Official WhatsApp</p>
                <a
                  href={OFFICIAL_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-[#F97316] hover:underline"
                >
                  <span>{OFFICIAL_CONTACT.phoneDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#22262F] bg-[#0E1013] p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">Cybersecurity</h3>
              <FutureExpansionBadge />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#A4ACB9]">
              Cybersecurity is listed as a future expansion area and is not currently available as an
              active service option in our project enquiry form.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function PrivacyPolicyPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Legal & Governance
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[#8E96A4]">
          Brand: {OFFICIAL_CONTACT.brand} • Parent Company: {OFFICIAL_CONTACT.parentCompany}
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-[#22262F] bg-[#0E1013] p-7 text-sm leading-relaxed text-[#A4ACB9]">
        <section>
          <h2 className="text-base font-semibold text-white">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit a project enquiry or contact AUSHIELD directly via email, phone, or
            WhatsApp, we collect only the contact and project information you voluntarily provide—such
            as your name, email address, phone number, country, company name, selected service,
            optional budget details, and project description.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white">2. How Information Is Used</h2>
          <p className="mt-2">
            We use submitted enquiry details solely to respond to your request, scope potential
            work, prepare proposals or quotations, and communicate regarding your project or
            consultation.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white">3. Data Handling & Contact</h2>
          <p className="mt-2">
            AUSHIELD does not sell personal enquiry details. For privacy questions or requests
            regarding submitted enquiry information, contact{' '}
            <a
              href={`mailto:${OFFICIAL_CONTACT.email}`}
              className="text-[#F97316] hover:underline"
            >
              {OFFICIAL_CONTACT.email}
            </a>
            .
          </p>
        </section>
      </div>

      <div>
        <SecondaryButton onClick={() => onNavigate('/contact')}>
          <span>Contact AUSHIELD</span>
        </SecondaryButton>
      </div>
    </div>
  );
}

function TermsPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-[#F97316] uppercase">
          Legal & Governance
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs text-[#8E96A4]">
          Brand: {OFFICIAL_CONTACT.brand} • Parent Company: {OFFICIAL_CONTACT.parentCompany}
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-[#22262F] bg-[#0E1013] p-7 text-sm leading-relaxed text-[#A4ACB9]">
        <section>
          <h2 className="text-base font-semibold text-white">1. Scope of Information</h2>
          <p className="mt-2">
            Information provided on this website describes AUSHIELD’s active service offerings,
            solution categories, delivery lifecycle, and general insights. Specific project scope,
            timelines, deliverables, and fees are governed by written project proposals or service
            agreements.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white">2. Active Services vs. Future Expansion</h2>
          <p className="mt-2">
            AUSHIELD’s six active service areas are Website Design & Development, E-commerce
            Solutions, Digital Transformation, Business Automation, Software Development, and Social
            Media Management & Digital Marketing. Cybersecurity is designated strictly as a future
            expansion area (coming soon) and is not offered as an active service.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white">3. Enquiries & Communication</h2>
          <p className="mt-2">
            Submitting an enquiry form or initiating a message via email, phone, or WhatsApp does not
            by itself create a binding service contract until confirmed in writing by AUSHIELD.
          </p>
        </section>
      </div>

      <div>
        <SecondaryButton onClick={() => onNavigate('/contact')}>
          <span>Go to Contact Page</span>
        </SecondaryButton>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MAIN APPLICATION WITH SWITCH/CASE ROUTING & SEO METADATA SYNC
// ---------------------------------------------------------------------------

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [currentRoute, setCurrentRoute] = useState('/');
  const [routeState, setRouteState] = useState({});

  function handleNavigate(targetPath, state = {}) {
    const normalized = resolveRoute(targetPath);
    setCurrentRoute(normalized);
    setRouteState(state);
    try {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    } catch {
      window.scrollTo(0, 0);
    }
  }

  // Synchronise document title and meta description cleanly per view
  useEffect(() => {
    const seo = getSeoForRoute(currentRoute);
    document.title = seo.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', seo.description);
  }, [currentRoute]);

  function renderCurrentView() {
    if (currentRoute.startsWith('/services/')) {
      const slug = currentRoute.replace('/services/', '');
      const matchedService = ACTIVE_SERVICES.find((s) => s.slug === slug);
      if (matchedService) {
        return <ServiceDetailPage service={matchedService} onNavigate={handleNavigate} />;
      }
      return <ServicesOverviewPage onNavigate={handleNavigate} />;
    }

    if (currentRoute.startsWith('/insights/')) {
      const slug = currentRoute.replace('/insights/', '');
      const matchedPost = SAMPLE_INSIGHTS.find((p) => p.slug === slug);
      if (matchedPost) {
        return <InsightArticlePage post={matchedPost} onNavigate={handleNavigate} />;
      }
      return <InsightsListPage onNavigate={handleNavigate} />;
    }

    switch (currentRoute) {
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/services':
        return <ServicesOverviewPage onNavigate={handleNavigate} />;
      case '/solutions':
        return <SolutionsPage onNavigate={handleNavigate} />;
      case '/process':
        return <ProcessPage onNavigate={handleNavigate} />;
      case '/insights':
        return <InsightsListPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage preselectedService={routeState.preselectedService || ''} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={handleNavigate} />;
      case '/terms-and-conditions':
        return <TermsPage onNavigate={handleNavigate} />;
      case '/':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  }

  return (
    <div className="min-h-screen bg-[#08090A] text-[#C5CCD6] antialiased selection:bg-[#F97316] selection:text-[#08090A]">
      <DarkTechBackdrop reducedMotion={reducedMotion} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

        <main id="main-content" className="flex-1">
          {renderCurrentView()}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <FloatingWhatsAppButton />
    </div>
  );
}