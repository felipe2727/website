// ========================================
// SITE DATA - Edit this file to customize content
// ========================================

export const siteConfig = {
  name: "PowerStack Consulting",
  tagline: "Transform Your Business with Microsoft Power Platform",
  description: "Expert Power Platform consultants delivering custom apps, workflow automation, and business intelligence solutions.",
  url: "https://powerstack.com",
  email: "hello@powerstack.com",
  phone: "+1 (555) 123-4567",
  social: {
    linkedin: "https://linkedin.com/company/powerstack",
    twitter: "https://twitter.com/powerstack",
  }
};

export const services = [
  {
    id: "power-apps",
    name: "Power Apps",
    shortDescription: "Build custom apps fast",
    description: "Create professional-grade applications without extensive coding. From simple data collection to complex business processes, we build apps that work on any device.",
    icon: "power-apps",
    color: "#742774",
    useCases: [
      "Employee onboarding portals",
      "Field service mobile apps",
      "Inventory management systems",
      "Customer self-service portals",
      "Approval workflow apps"
    ],
    outcomes: [
      "70% faster app development",
      "Reduced IT backlog",
      "Improved user adoption",
      "Lower total cost of ownership"
    ]
  },
  {
    id: "power-automate",
    name: "Power Automate",
    shortDescription: "Automate workflows",
    description: "Eliminate manual tasks and streamline operations with intelligent automation. Connect apps, sync data, and create automated workflows that run 24/7.",
    icon: "power-automate",
    color: "#0066FF",
    useCases: [
      "Document approval workflows",
      "Email notifications & alerts",
      "Data synchronization",
      "Report generation & distribution",
      "Lead nurturing sequences"
    ],
    outcomes: [
      "85% reduction in manual tasks",
      "Zero human errors in processes",
      "24/7 automated operations",
      "Faster response times"
    ]
  },
  {
    id: "power-bi",
    name: "Power BI",
    shortDescription: "Turn data into insights",
    description: "Transform raw data into stunning visualizations and actionable insights. Make data-driven decisions with real-time dashboards and comprehensive reports.",
    icon: "power-bi",
    color: "#F2C811",
    useCases: [
      "Executive dashboards",
      "Sales performance tracking",
      "Financial reporting",
      "Operational analytics",
      "Customer behavior analysis"
    ],
    outcomes: [
      "Single source of truth",
      "Real-time decision making",
      "Reduced reporting time by 90%",
      "Self-service analytics"
    ]
  },
  {
    id: "sharepoint",
    name: "SharePoint",
    shortDescription: "Collaboration platforms",
    description: "Build modern intranets and collaboration hubs that connect your organization. Manage content, automate processes, and foster teamwork.",
    icon: "sharepoint",
    color: "#038387",
    useCases: [
      "Modern intranet portals",
      "Document management systems",
      "Team collaboration sites",
      "Knowledge bases",
      "Project management hubs"
    ],
    outcomes: [
      "Centralized information",
      "Improved collaboration",
      "Reduced email overload",
      "Better document control"
    ]
  },
  {
    id: "dataverse",
    name: "Dataverse",
    shortDescription: "Secure data foundation",
    description: "Build on a enterprise-grade data platform. Dataverse provides secure, scalable storage with built-in business logic and AI capabilities.",
    icon: "dataverse",
    color: "#00A551",
    useCases: [
      "Centralized data storage",
      "Business rules automation",
      "Data modeling & relationships",
      "Security & compliance",
      "Integration hub"
    ],
    outcomes: [
      "Enterprise-grade security",
      "Scalable architecture",
      "Consistent data model",
      "Reduced integration complexity"
    ]
  },
  {
    id: "copilot",
    name: "Copilot",
    shortDescription: "AI-powered experiences",
    description: "Leverage the power of AI across Microsoft 365 and Power Platform. Build intelligent chatbots, automate with AI, and enhance productivity.",
    icon: "copilot",
    color: "#6264A7",
    useCases: [
      "AI-powered chatbots",
      "Intelligent document processing",
      "Natural language automation",
      "AI-assisted development",
      "Smart recommendations"
    ],
    outcomes: [
      "Reduced support tickets",
      "Faster content creation",
      "Intelligent automation",
      "Enhanced user experiences"
    ]
  }
];

export const stats = [
  { label: "Automations Delivered", value: 500, suffix: "+" },
  { label: "Apps Built", value: 150, suffix: "+" },
  { label: "Dashboards Created", value: 300, suffix: "+" },
  { label: "Hours Saved Monthly", value: 10000, suffix: "+" },
  { label: "Active Clients", value: 50, suffix: "+" }
];

export const team = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Founder & Lead Architect",
    bio: "15+ years transforming enterprises with Microsoft technologies. Former Microsoft MVP and Power Platform architect.",
    image: "/team/sarah.jpg",
    linkedin: "https://linkedin.com/in/sarahchen",
    skills: ["power-apps", "dataverse", "copilot"],
    certifications: ["PL-400", "PL-600", "AZ-104"]
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Senior Power Platform Developer",
    bio: "Automation specialist with a passion for eliminating manual work. Built 200+ production workflows.",
    image: "/team/marcus.jpg",
    linkedin: "https://linkedin.com/in/marcusjohnson",
    skills: ["power-automate", "power-apps", "sharepoint"],
    certifications: ["PL-500", "PL-200"]
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Business Intelligence Lead",
    bio: "Data storyteller turning complex datasets into executive insights. Specialized in enterprise BI solutions.",
    image: "/team/elena.jpg",
    linkedin: "https://linkedin.com/in/elenarodriguez",
    skills: ["power-bi", "dataverse", "copilot"],
    certifications: ["PL-300", "DP-500"]
  },
  {
    id: 4,
    name: "James Park",
    role: "SharePoint & Collaboration Expert",
    bio: "Modern workplace architect creating connected, productive organizations through intelligent intranets.",
    image: "/team/james.jpg",
    linkedin: "https://linkedin.com/in/jamespark",
    skills: ["sharepoint", "power-automate", "power-apps"],
    certifications: ["MS-700", "MS-600"]
  }
];

export const clients = [
  { name: "Contoso", logo: "/clients/contoso.svg" },
  { name: "Fabrikam", logo: "/clients/fabrikam.svg" },
  { name: "Northwind", logo: "/clients/northwind.svg" },
  { name: "Adventure Works", logo: "/clients/adventure-works.svg" },
  { name: "Wide World", logo: "/clients/wide-world.svg" },
  { name: "Tailspin", logo: "/clients/tailspin.svg" }
];

export const testimonials = [
  {
    quote: "PowerStack transformed our operations. What used to take days now happens in minutes.",
    author: "Jennifer Martinez",
    role: "COO",
    company: "Contoso Industries"
  },
  {
    quote: "The dashboards they built give us real-time visibility we never had before. Game-changing.",
    author: "Michael Thompson",
    role: "VP of Sales",
    company: "Fabrikam Corp"
  },
  {
    quote: "Their team understood our business immediately. The apps they delivered exceeded expectations.",
    author: "Amanda Foster",
    role: "Director of IT",
    company: "Northwind Traders"
  }
];

export const navigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Team", href: "/team" },
    { name: "Contact", href: "/contact" }
  ],
  services: services.map(s => ({ name: s.name, href: `/services#${s.id}` })),
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" }
  ]
};
