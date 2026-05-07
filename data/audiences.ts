export type Capability = {
  name: string;
  blurb: string;
  iconKey:
    | "users"
    | "groups"
    | "dashboard"
    | "ai"
    | "grade"
    | "certificate"
    | "admin"
    | "cohort"
    | "email"
    | "chat"
    | "voice"
    | "slides"
    | "builder"
    | "cart"
    | "notify"
    | "track"
    | "tailored"
    | "currency";
};

export type UseCase = {
  title: string;
  description: string;
};

export type PainQuote = {
  role: string;
  quote: string;
  body: string;
};

export type Audience = {
  slug: string;
  navTitle: string;
  navBlurb: string;
  iconKey: "employee" | "outsource" | "customer" | "enterprise";
  eyebrow: string;
  h1Lead: string;
  h1Highlight: string;
  h1Tail: string;
  sub: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  painEyebrow: string;
  painHeadingLead: string;
  painHeadingTail: string;
  painQuotes: PainQuote[];
  useCaseHeading: string;
  useCaseSub: string;
  useCases: UseCase[];
  capabilityHeading: string;
  capabilities: Capability[];
  socialProofQuote: string;
  socialProofAuthor: string;
  socialProofTitle: string;
  finalCtaHeadingLead: string;
  finalCtaHeadingHighlight: string;
  finalCtaHeadingTail: string;
  finalCtaSub: string;
};

export const audiences: Record<string, Audience> = {
  employee: {
    slug: "employee-training",
    navTitle: "Employee Training",
    navBlurb: "Onboard & upskill your team at scale.",
    iconKey: "employee",
    eyebrow: "FOR HR & L&D LEADERS",
    h1Lead: "Onboard, train, and grow",
    h1Highlight: "every employee",
    h1Tail: "without the admin overhead.",
    sub: "Eduqat gives HR and L&D teams everything to launch internal training that employees actually finish.",
    primaryCta: { label: "Start free trial →", href: "https://app.eduqat.com/signup" },
    secondaryCta: { label: "Book a demo", href: "mailto:sales@eduqat.com" },
    painEyebrow: "THE PROBLEM WE SOLVE",
    painHeadingLead: "The hard truth most",
    painHeadingTail: "HR platforms won't tell you.",
    painQuotes: [
      {
        role: "HR LEADER",
        quote: "“You hired 40 people last quarter. None remember the SOPs.”",
        body: "Onboarding decks get a single watch and forgotten. Spreadsheet trackers don't tell you who actually understood. By month two, you're answering the same five questions for the tenth time.",
      },
      {
        role: "L&D MANAGER",
        quote: "“Compliance is overdue and you're chasing 200 people on Slack.”",
        body: "Mandatory training has deadlines, but no audit trail. Reminders go unread. When the auditor asks for proof, you stitch screenshots together and hope it holds.",
      },
      {
        role: "TEAM LEAD",
        quote: "“My team needs role-specific skills, not a generic library.”",
        body: "Sales doesn't need engineering training. Engineering doesn't need sales playbooks. Yet everyone gets the same one-size-fits-all course catalogue — and nobody finishes it.",
      },
    ],
    useCaseHeading: "Built for the way real teams train.",
    useCaseSub: "From day one onboarding to ongoing skill development — Eduqat fits how your people actually learn.",
    useCases: [
      {
        title: "New hire onboarding",
        description:
          "Take every new employee from Day 0 to fully ramped in 30 days — without scheduling another welcome call.",
      },
      {
        title: "Annual compliance training",
        description:
          "Roll out mandatory training across the company with auditable proof every employee completed it on time.",
      },
      {
        title: "Department-specific upskilling",
        description:
          "Sales, engineering, ops — each team gets its own learning track without juggling multiple tools.",
      },
    ],
    capabilityHeading: "Built for HR and L&D teams.",
    capabilities: [
      { name: "Quick Enrollment", blurb: "Add new hires in seconds — no signup form required.", iconKey: "users" },
      { name: "User Groups", blurb: "Organize by department, role, or office.", iconKey: "groups" },
      { name: "Group Progress Dashboard", blurb: "See who's on track at a glance.", iconKey: "dashboard" },
      { name: "AI Course Creator", blurb: "Build courses without staring at a blank page.", iconKey: "ai" },
      { name: "AI Assignment Grading", blurb: "Score and feedback at scale.", iconKey: "grade" },
      { name: "Certificate", blurb: "Auto-issued, branded completion proof.", iconKey: "certificate" },
    ],
    socialProofQuote:
      "We onboarded 120 new hires last quarter without adding a single L&D headcount. Eduqat just runs.",
    socialProofAuthor: "Head of People Operations",
    socialProofTitle: "Mid-sized tech company",
    finalCtaHeadingLead: "Your team needs training",
    finalCtaHeadingHighlight: "they'll actually finish.",
    finalCtaHeadingTail: "Stop sending more PDFs.",
    finalCtaSub: "Eduqat gives HR & L&D the tools to onboard, train, and prove it — without the admin grind.",
  },

  outsource: {
    slug: "outsource-training",
    navTitle: "Outsource Training",
    navBlurb: "Equip partners, vendors, and agencies.",
    iconKey: "outsource",
    eyebrow: "FOR OPERATIONS & PARTNER TEAMS",
    h1Lead: "Train every partner with",
    h1Highlight: "the same playbook",
    h1Tail: "you give your own employees.",
    sub: "Roll out consistent training to your extended workforce — and prove they completed it.",
    primaryCta: { label: "Start free trial →", href: "https://app.eduqat.com/signup" },
    secondaryCta: { label: "Book a demo", href: "mailto:sales@eduqat.com" },
    painEyebrow: "THE PROBLEM WE SOLVE",
    painHeadingLead: "The hard truth about",
    painHeadingTail: "training your extended workforce.",
    painQuotes: [
      {
        role: "OPERATIONS LEAD",
        quote: "“Your partners aren't on your LMS. So you ship PDFs and pray.”",
        body: "Channel partners and vendors live outside your single sign-on. Training arrives as email attachments and never gets opened. You can't track engagement, completion, or comprehension — and that's a problem.",
      },
      {
        role: "CHANNEL MANAGER",
        quote: "“Each partner wants their own admin view. You can't give them yours.”",
        body: "Partner managers need visibility into their team's training without seeing your other partners. Building separate workspaces per partner in your existing LMS is impossible — so you don't.",
      },
      {
        role: "COMPLIANCE OFFICER",
        quote: "“Auditors want proof of partner training. You have screenshots.”",
        body: "Spreadsheets and Slack threads are not an audit trail. When the regulator asks who completed what and when, you can't produce it cleanly. The risk falls on you.",
      },
    ],
    useCaseHeading: "One platform for every external team you train.",
    useCaseSub:
      "Whether they sell for you, service your customers, or build with you — give them the same playbook.",
    useCases: [
      {
        title: "Channel partner certification",
        description:
          "Certify reseller and distributor staff on your products — and revoke access if they don't recertify.",
      },
      {
        title: "Vendor SOP & compliance",
        description:
          "Train every contractor on your standard operating procedures with a paper trail compliance teams accept.",
      },
      {
        title: "Agency staff enablement",
        description:
          "Onboard creative, marketing, and BPO agency staff without giving them access to your internal tools.",
      },
    ],
    capabilityHeading: "Built for partner and vendor enablement.",
    capabilities: [
      { name: "User Groups", blurb: "One workspace per partner company.", iconKey: "groups" },
      { name: "Group Admin Role", blurb: "Delegate management to partner managers.", iconKey: "admin" },
      { name: "Cohort Classes", blurb: "Run batch intakes for new partners.", iconKey: "cohort" },
      { name: "Certificate", blurb: "Auditable proof of completion.", iconKey: "certificate" },
      { name: "Group Progress Dashboard", blurb: "Per-partner visibility, no spreadsheets.", iconKey: "dashboard" },
      { name: "Email Invitations", blurb: "Bulk-invite partner staff in one click.", iconKey: "email" },
    ],
    socialProofQuote:
      "Our 30 channel partners now run on the same training. The compliance audit took an afternoon, not a quarter.",
    socialProofAuthor: "VP, Channel Partnerships",
    socialProofTitle: "Industrial equipment distributor",
    finalCtaHeadingLead: "Your partners deserve",
    finalCtaHeadingHighlight: "the same training",
    finalCtaHeadingTail: "your employees get.",
    finalCtaSub:
      "Give every partner, vendor, and contractor a consistent training experience — and a paper trail you can hand auditors.",
  },

  customer: {
    slug: "customer-training",
    navTitle: "Customer Training",
    navBlurb: "Educate customers, drive retention.",
    iconKey: "customer",
    eyebrow: "FOR CUSTOMER SUCCESS & MARKETING",
    h1Lead: "Turn your product into",
    h1Highlight: "the best teacher",
    h1Tail: "your customers have.",
    sub: "Educate customers at every stage — from onboarding to power user — with branded, AI-powered learning.",
    primaryCta: { label: "Start free trial →", href: "https://app.eduqat.com/signup" },
    secondaryCta: { label: "Book a demo", href: "mailto:sales@eduqat.com" },
    painEyebrow: "THE PROBLEM WE SOLVE",
    painHeadingLead: "The hard truth about",
    painHeadingTail: "customer education today.",
    painQuotes: [
      {
        role: "CUSTOMER SUCCESS",
        quote: "“They didn't churn because of price. They churned because they never learned the product.”",
        body: "The customers who get value renew. The customers who never figure it out vanish. Onboarding calls don't scale. Documentation gets ignored. By the time you notice, the renewal email has bounced.",
      },
      {
        role: "SUPPORT LEAD",
        quote: "“We're answering the same 'how do I' question 40 times a day.”",
        body: "Knowledge bases get less than one click per ten visitors. Webinars are watched live, then forgotten. Your support team becomes a human FAQ — for features your customers could learn on their own.",
      },
      {
        role: "MARKETING",
        quote: "“Power users could be advocates. We just don't have a path for them.”",
        body: "Without a structured education program, customer expertise tops out at 'good enough.' The advocates, the case studies, the certifications worth charging for — they never happen because the path isn't built.",
      },
    ],
    useCaseHeading: "From onboarding to power users — at scale.",
    useCaseSub:
      "Replace one-off webinars and dusty docs with a living, on-demand customer academy.",
    useCases: [
      {
        title: "Customer onboarding academy",
        description:
          "Replace your manual onboarding calls with a self-serve academy customers actually finish.",
      },
      {
        title: "Product certification programs",
        description:
          "Sell paid certifications that turn power users into advocates — and a new revenue stream for you.",
      },
      {
        title: "Self-serve learning hub",
        description:
          "Give customers a searchable, branded library where they can find answers without opening a ticket.",
      },
    ],
    capabilityHeading: "Built for customer education teams.",
    capabilities: [
      { name: "AI Chat", blurb: "24/7 product support inside every lesson.", iconKey: "chat" },
      { name: "AI Voice", blurb: "Voice-led product walkthroughs.", iconKey: "voice" },
      { name: "AI Voice Slides", blurb: "Turn your existing decks into courses.", iconKey: "slides" },
      { name: "Page Builder", blurb: "A branded customer academy you control.", iconKey: "builder" },
      { name: "Shopping Cart & Coupons", blurb: "Monetize advanced certifications.", iconKey: "cart" },
      { name: "Automated Notifications", blurb: "Re-engage learners automatically.", iconKey: "notify" },
    ],
    socialProofQuote:
      "Our support tickets dropped 38% in the first quarter after launching the customer academy on Eduqat.",
    socialProofAuthor: "Director of Customer Success",
    socialProofTitle: "B2B SaaS company",
    finalCtaHeadingLead: "Your customers want",
    finalCtaHeadingHighlight: "to learn faster.",
    finalCtaHeadingTail: "Give them a place to.",
    finalCtaSub:
      "Launch a branded customer academy in days — and watch churn, tickets, and time-to-value drop together.",
  },

  enterprise: {
    slug: "enterprise-training",
    navTitle: "Enterprise Training",
    navBlurb: "A full L&D platform for large organizations.",
    iconKey: "enterprise",
    eyebrow: "FOR ENTERPRISE L&D",
    h1Lead: "One L&D platform for",
    h1Highlight: "thousands of employees,",
    h1Tail: "across every region.",
    sub: "Eduqat scales from 100 to 100,000 learners with the controls, integrations, and reporting your enterprise needs.",
    primaryCta: { label: "Talk to enterprise →", href: "mailto:enterprise@eduqat.com" },
    secondaryCta: { label: "Book a demo", href: "mailto:sales@eduqat.com" },
    painEyebrow: "THE PROBLEM WE SOLVE",
    painHeadingLead: "The hard truth about",
    painHeadingTail: "enterprise training programs.",
    painQuotes: [
      {
        role: "HEAD OF L&D",
        quote: "“Three regions. Four LMS platforms. Zero unified reporting.”",
        body: "Each region picked their own tool. Now leadership wants one number for global completion — and it doesn't exist. Every quarterly report turns into a manual reconciliation.",
      },
      {
        role: "COMPLIANCE",
        quote: "“The audit is in three weeks and I have a spreadsheet.”",
        body: "When regulators ask who completed mandatory training, you need an answer in minutes, not weeks. Manual tracking across thousands of employees and dozens of business units doesn't scale.",
      },
      {
        role: "CHRO",
        quote: "“We invest millions in L&D and can't tie it to outcomes.”",
        body: "Without consolidated data, you can't prove that training drives performance, retention, or revenue. Leadership starts asking why the budget is so big when the impact story is so thin.",
      },
    ],
    useCaseHeading: "Built for the scale your organization actually operates at.",
    useCaseSub:
      "Whether you have 1,000 or 100,000 learners — across every region — Eduqat keeps L&D unified.",
    useCases: [
      {
        title: "Global onboarding",
        description:
          "Roll out a consistent onboarding experience across every region, in every language your employees speak.",
      },
      {
        title: "Compliance & certification",
        description:
          "Track mandatory training across the entire org with audit-ready reports auditors actually accept.",
      },
      {
        title: "Leadership development",
        description:
          "Run cohort-based leadership programs with live sessions, mentorship, and measurable progression.",
      },
    ],
    capabilityHeading: "Built for enterprise L&D.",
    capabilities: [
      { name: "Corporate Training Dashboard", blurb: "Org-wide visibility for L&D leaders.", iconKey: "dashboard" },
      { name: "Group Admin Role", blurb: "Delegate management by region or division.", iconKey: "admin" },
      { name: "Cohort Classes", blurb: "Run programs at scale, in waves.", iconKey: "cohort" },
      { name: "AI Course Creator", blurb: "Build content 10× faster.", iconKey: "ai" },
      { name: "Attendance Tracking", blurb: "Audit-ready reporting your auditors accept.", iconKey: "track" },
      { name: "Tailored B2B Experience", blurb: "An interface built for corporate use.", iconKey: "tailored" },
    ],
    socialProofQuote:
      "We consolidated four LMS platforms into one. Reporting that took weeks now takes a click.",
    socialProofAuthor: "Head of Global Learning",
    socialProofTitle: "Fortune 500 enterprise",
    finalCtaHeadingLead: "Stop running L&D",
    finalCtaHeadingHighlight: "across four platforms.",
    finalCtaHeadingTail: "Consolidate to one.",
    finalCtaSub:
      "Custom pricing, dedicated success management, and migration support included. Talk to our enterprise team today.",
  },
};

export const audienceOrder: (keyof typeof audiences)[] = [
  "employee",
  "outsource",
  "customer",
  "enterprise",
];
