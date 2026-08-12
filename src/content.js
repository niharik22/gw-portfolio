export const portfolio = {
  labels: {
    skipToContent: "Skip to main content",
    primaryNavigation: "Primary navigation",
    toggleNavigation: "Toggle navigation",
    professionalPortrait: "Professional portrait",
    capabilities: "Capabilities",
    context: "Context",
    leadershipContribution: "Leadership contribution",
    engineeringApproach: "Engineering approach",
    selectedEvidence: "Selected evidence",
    careerHistory: "Career history",
    backToTop: "Back to the top",
    basedIn: "Based in",
    home: "Home",
  },
  meta: {
    title: "Niharik Kalpam · Guidewire Integration Technical Lead",
    description:
      "Niharik Kalpam is a Guidewire Integration Technical Lead specializing in P&C insurance-platform modernization, production reliability, and AI-enabled delivery accelerators.",
    socialDescription:
      "Guidewire integration leadership across PolicyCenter, ClaimCenter, BillingCenter, production reliability, and applied AI for engineering delivery.",
  },
  identity: {
    name: "Niharik Kalpam",
    initials: "NK",
    role: "Guidewire Integration Technical Lead",
    eyebrow: "EY · Supporting Alfa Insurance",
    introduction:
      "I lead the design and modernization of PolicyCenter, ClaimCenter, and BillingCenter integrations for P&C insurance platforms. I pair production engineering with AI-enabled delivery accelerators that make complex systems easier to understand, diagnose, and evolve.",
    credential: "Guidewire Certified Ace · Palisades · Cloud Integration",
    location: "Texas, United States",
    expertiseLine: "Architecture · Delivery · Mentoring",
    portraitLabel: {
      eyebrow: "Technical lead",
      value: "Insurance platforms",
    },
    headshot: {
      src: "./assets/niharik-kalpam.png",
      alt: "Niharik Kalpam, Guidewire Integration Technical Lead",
    },
  },
  sections: [
    {
      key: "hero",
      id: "home",
      scrollLabel: "Selected work",
      scrollTarget: "work",
    },
    {
      key: "work",
      id: "work",
      navigation: { label: "Work" },
      kicker: "Selected work",
      heading: ["Engineering leadership,", "made tangible."],
      description:
        "Three capability-led narratives showing how I modernize platforms, strengthen reliability, and make delivery knowledge reusable.",
    },
    {
      key: "accelerators",
      id: "accelerators",
      navigation: { label: "Accelerators" },
      kicker: "AI Delivery Accelerators",
      heading: ["Better context.", "Stronger engineering judgment."],
      description:
        "Concepts I own and shape within EY’s delivery-excellence pilot. Each keeps engineers in control and grounds assistance in approved project knowledge.",
      note:
        "These initiatives are presented as design and pilot work—not delivered client systems.",
    },
    {
      key: "focus",
      id: "focus",
      navigation: { label: "Focus" },
      kicker: "Technical focus",
      heading: ["Depth where insurance", "platforms connect."],
      description:
        "A focused capability set spanning core Guidewire engineering, dependable integration, and governed AI assistance.",
    },
    {
      key: "career",
      id: "career",
      navigation: { label: "Career" },
      kicker: "Career & credentials",
      heading: ["A career built around", "complex systems."],
      description:
        "Progressive Guidewire delivery experience, reinforced by current cloud-integration certification and a broader backend foundation.",
      credentialsLabel: "Selected credentials",
    },
    {
      key: "contact",
      id: "contact",
      navigation: { label: "Let’s talk", appearance: "contact" },
      kicker: "Start a conversation",
      heading: [
        "Building dependable insurance",
        "platforms takes good dialogue.",
      ],
      description:
        "If you’re hiring for Guidewire integration leadership, platform modernization, or applied AI in engineering delivery, I’d be glad to compare notes.",
    },
  ],
  contacts: [
    {
      label: "Email Niharik",
      shortLabel: "Email",
      href: "mailto:niharikofficial@gmail.com",
      channel: "email",
      appearance: "primary",
      external: false,
    },
    {
      label: "GitHub",
      shortLabel: "GitHub",
      href: "https://github.com/niharik22",
      channel: "github",
      appearance: "secondary",
      external: true,
    },
    {
      label: "LinkedIn",
      shortLabel: "LinkedIn",
      href: "https://www.linkedin.com/in/niharik-kalpam/",
      channel: "linkedin",
      appearance: "secondary",
      external: true,
    },
  ],
  caseStudies: [
    {
      number: "01",
      title: "Guidewire Platform Modernization",
      summary:
        "Leading core-platform change across configuration, integrations, data movement, and operational readiness.",
      context:
        "A mature P&C platform needed to move forward without losing the reliability built into years of business rules, integrations, and operational workflows.",
      contribution:
        "Led modernization across Guidewire configuration and integration concerns, translating platform-change risk into coordinated engineering decisions and release-ready work.",
      approach:
        "Connected Gosu configuration, batch and messaging patterns, data movement, test strategy, and deployment planning so that technical changes could be reviewed as one system rather than isolated components.",
      evidence: [
        "Led a Guidewire PolicyCenter upgrade from version 7 to Flaine.",
        "Built and maintained 20+ custom batch jobs and message destinations.",
      ],
      capabilities: [
        "PolicyCenter",
        "Gosu",
        "Batch Processing",
        "Messaging",
        "Release Readiness",
      ],
      status: "Verified contribution",
    },
    {
      number: "02",
      title: "Production Reliability & Root-Cause Engineering",
      summary:
        "Turning ambiguous integration failures into evidence, ownership, and proportionate remediation.",
      context:
        "Insurance workflows often cross application logic, data, messaging, vendor boundaries, and operational processes—making the first visible symptom an unreliable guide to the real cause.",
      contribution:
        "Led structured investigation and technical review across Guidewire applications and dependent services, giving engineering and business partners a shared explanation of what failed and what should happen next.",
      approach:
        "Correlated application behavior, logs, data state, requirements, and dependent-system responses; separated symptoms from causes; and framed fixes around the smallest safe change with clear validation evidence.",
      evidence: [
        "Designed and deployed 30+ REST and SOAP APIs across Guidewire delivery.",
        "Built 5+ integration plugins for high-volume billing workflows.",
      ],
      capabilities: [
        "ClaimCenter",
        "BillingCenter",
        "Integration Architecture",
        "Observability",
        "Code Review",
      ],
      status: "Verified contribution",
    },
    {
      number: "03",
      title: "Delivery Intelligence & Knowledge Systems",
      summary:
        "Making complex technical context reusable, navigable, and easier for delivery teams to act on.",
      context:
        "Critical integration knowledge was distributed across code, conversations, requirements, and individual experience, slowing triage and making technical decisions harder to reuse.",
      contribution:
        "Shaped delivery-intelligence practices that turned technical discussions and system knowledge into clearer ownership, reusable context, and more actionable engineering work.",
      approach:
        "Structured integration knowledge around system flows, decision points, root-cause categories, and traceable source context while preserving the detail engineers need to review conclusions.",
      evidence: [
        "Created a structured integration knowledge base and root-cause taxonomy.",
        "Designed reusable process-flow and traceability approaches for engineering teams.",
      ],
      capabilities: [
        "Technical Leadership",
        "Knowledge Architecture",
        "Integration Design",
        "Operational Readiness",
      ],
      status: "Verified contribution",
    },
  ],
  accelerators: [
    {
      number: "A1",
      title: "Defect Root Cause & Fix Advisor",
      status: "In design / pilot",
      role: "Initiative Owner and Solution Architect within EY’s delivery-excellence pilot",
      description:
        "A guided engineering workflow that connects defect context, requirements, reproduction steps, and relevant Guidewire or middleware code to help teams identify an implementation gap, isolate a likely root cause, and prepare a proposed next step.",
      principles: [
        "Human review required for conclusions and changes",
        "Grounded in approved project sources",
        "Assists investigation; never deploys a fix",
      ],
    },
    {
      number: "A2",
      title: "Cognitus AI Fabric",
      status: "In design / pilot",
      role: "Initiative Owner and Solution Architect within EY’s delivery-excellence pilot",
      description:
        "A concept for turning Guidewire code, business rules, integrations, and architectural decisions into a structured, queryable knowledge layer intended to support explanation, traceability, impact analysis, and stronger engineering context.",
      principles: [
        "Code and configuration knowledge extraction",
        "Business-rule and integration traceability",
        "Governed, context-aware engineering assistance",
      ],
    },
  ],
  focusAreas: [
    {
      number: "01",
      title: "Guidewire Platforms",
      description:
        "Core insurance-platform engineering across product configuration, workflows, and extension points.",
      capabilities: [
        "PolicyCenter",
        "ClaimCenter",
        "BillingCenter",
        "Gosu",
        "Configuration",
        "Business rules",
        "Plugins",
      ],
    },
    {
      number: "02",
      title: "Integration & Reliability",
      description:
        "Interfaces and operating patterns that keep high-stakes insurance workflows observable and dependable.",
      capabilities: [
        "REST & SOAP APIs",
        "Messaging",
        "Batch processing",
        "Data flow",
        "CI/CD",
        "Observability",
        "Root-cause analysis",
      ],
    },
    {
      number: "03",
      title: "Applied AI for Delivery",
      description:
        "Governed assistance for navigating engineering context, traceability, and investigation workflows.",
      capabilities: [
        "Tool calling",
        "Model Context Protocol",
        "Knowledge systems",
        "RAG patterns",
        "Agent workflows",
        "Human-in-the-loop guardrails",
      ],
    },
  ],
  career: [
    {
      company: "EY",
      role: "Technology Consulting Senior · FSO Insurance Guidewire",
      period: "Sep 2025 — Present",
      description:
        "Supports Alfa Insurance delivery and shapes delivery-excellence accelerator initiatives.",
      current: true,
    },
    {
      company: "Bright Mind Enrichment & Schooling",
      role: "Software Engineer",
      period: "Jun 2025 — Sep 2025",
      description:
        "Built a responsive React and Next.js volunteer issue-reporting experience.",
    },
    {
      company: "Wipro",
      role: "Senior Technical Consultant · Guidewire Technical Lead",
      period: "Oct 2022 — Aug 2023",
      description:
        "Led Guidewire billing and policy integration delivery and platform modernization.",
    },
    {
      company: "Technumen",
      role: "Software Consultant",
      period: "Oct 2021 — Oct 2022",
      description:
        "Delivered PolicyCenter and BillingCenter development and integration work.",
    },
    {
      company: "Capgemini",
      role: "Senior Software Engineer · Associate Consultant",
      period: "Aug 2019 — Oct 2021",
      description: "Built and supported ClaimCenter integration capabilities.",
    },
  ],
  credentials: [
    {
      name: "Guidewire Certified Ace - InsuranceSuite Cloud Integration - Palisades",
      issuer: "Guidewire",
      featured: true,
    },
    {
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services",
    },
    {
      name: "Oracle Certified Java Developer",
      issuer: "Oracle",
    },
    {
      name: "HackerRank Advanced SQL Certification",
      issuer: "HackerRank",
    },
  ],
  footer: {
    description: "Guidewire integration leadership · Texas",
    backToTop: "Back to top",
  },
};
