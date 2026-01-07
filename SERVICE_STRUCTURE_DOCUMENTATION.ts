// Service Structure Documentation
// This file documents all the new service pages added to the Befiller website

export const serviceStructure = {
  mainServices: [
    {
      id: "income-tax-solutions",
      name: "Income Tax Solutions",
      path: "/services/income-tax-solutions",
      component: "IncomeTaxSolutions.tsx",
      description: "Expert income tax return filing, NTN registration, tax notice handling, and tax planning advisory",
      keywords: "income tax solutions, tax return filing Pakistan, corporate tax filing, tax advisory, NTN registration, tax planning",
      subServices: [
        "Income Tax Return Filing (Individual & Corporate)",
        "NTN Registration",
        "Handling Tax Notices & Assessments",
        "Tax Planning & Advisory"
      ],
      seoMeta: {
        title: "Income Tax Solutions for Individuals & Corporates - Befiller Pakistan",
        description: "Expert income tax return filing, NTN registration, tax notice handling, and tax planning advisory. Professional tax solutions for individuals, corporates, and overseas Pakistanis.",
      }
    },
    {
      id: "bookkeeping-financial-reporting",
      name: "Bookkeeping & Financial Reporting",
      path: "/services/bookkeeping-financial-reporting",
      component: "BookkeepingFinancialReporting.tsx",
      description: "Professional day-to-day bookkeeping, financial account preparation, ledger maintenance, and complete financial statements",
      keywords: "bookkeeping services Pakistan, financial reporting, accounting services, ledger maintenance, financial statements, business accounting",
      subServices: [
        "Day-to-Day Bookkeeping",
        "Preparation of Financial Accounts",
        "Ledger Maintenance and Reconciliation",
        "Trial Balance and Financial Statements"
      ],
      seoMeta: {
        title: "Bookkeeping & Financial Reporting Services - Befiller Pakistan",
        description: "Professional bookkeeping services, day-to-day transaction recording, financial account preparation, ledger maintenance, and complete financial statements for Pakistani businesses.",
      }
    },
    {
      id: "company-incorporation-secp",
      name: "Company Incorporation & SECP Compliance",
      path: "/services/company-incorporation-secp",
      component: "CompanyIncorporationSECP.tsx",
      description: "Professional company incorporation services including private limited company registration, AOP formation, and complete SECP compliance",
      keywords: "company incorporation Pakistan, SECP registration, private limited company, AOP registration, corporate compliance, business registration",
      subServices: [
        "Company Incorporation (Private Ltd, AOP, etc.)",
        "AOP (Association of Persons) Registration",
        "Filing of SECP Annual Accounts",
        "Corporate Compliance Documentation"
      ],
      seoMeta: {
        title: "Company Incorporation & SECP Compliance - Befiller Pakistan",
        description: "Professional company incorporation services including private limited company registration, AOP formation, and complete SECP compliance documentation for Pakistani businesses.",
      }
    },
    {
      id: "sales-tax-provincial-services",
      name: "Sales Tax & Provincial Services",
      path: "/services/sales-tax-provincial-services",
      component: "SalesTaxProvincialServices.tsx",
      description: "Federal sales tax registration, provincial registration (SRB, PRA, KPRA), monthly GST filing, and complete compliance",
      keywords: "sales tax registration Pakistan, GST filing, SRB registration, provincial tax services, sales tax compliance, FBR sales tax",
      subServices: [
        "Sales Tax Registration (FBR)",
        "SRB Registration (Sindh Revenue Board)",
        "Monthly Sales/Services Tax Return Filing",
        "Withholding and Input Adjustments"
      ],
      seoMeta: {
        title: "Sales Tax & Provincial Services - Befiller Pakistan",
        description: "Federal and provincial sales tax registration, GST filing, input tax optimization, and complete compliance management for Pakistani businesses.",
      }
    },
    {
      id: "ntn-registration",
      name: "NTN Registration",
      path: "/services/ntn-registration",
      component: "ServicePage.tsx (dynamic)",
      description: "Quick NTN registration from FBR. Essential for property transactions and banking",
      keywords: "NTN registration Pakistan, national tax number, FBR NTN, active filer registration",
      subServices: [],
      seoMeta: {
        title: "NTN Registration - Befiller Pakistan Tax Services",
        description: "Quick and hassle-free NTN registration service. Essential for property transactions, banking, and becoming an active tax filer in Pakistan.",
      }
    }
  ],
  
  fileStructure: {
    pages: {
      services: [
        "src/pages/services/IncomeTaxSolutions.tsx",
        "src/pages/services/BookkeepingFinancialReporting.tsx",
        "src/pages/services/CompanyIncorporationSECP.tsx",
        "src/pages/services/SalesTaxProvincialServices.tsx"
      ]
    },
    components: {
      updated: [
        "src/components/layout/Header.tsx - Updated with new service navigation",
        "src/components/home/ServicesSection.tsx - Updated with new services display"
      ]
    }
  },

  seoOptimizations: {
    implemented: [
      "Unique title tags for each service page",
      "Comprehensive meta descriptions (150-160 characters)",
      "Targeted keywords for each service",
      "Canonical tags for duplicate prevention",
      "Schema.org structured data markup",
      "Robot directives (index, follow)",
      "SEO-optimized sub-service descriptions",
      "Internal linking between related services",
      "Mobile-responsive design for SEO",
      "Page speed optimization ready"
    ]
  },

  navigationUpdates: {
    headerDropdown: [
      "Income Tax Solutions",
      "Bookkeeping & Financial Reporting",
      "Company Incorporation & SECP",
      "Sales Tax & Provincial Services",
      "NTN Registration"
    ],
    mobileMenu: "All services included with proper structure"
  },

  routing: {
    app: "src/App.tsx",
    updates: [
      "Added dedicated routes for each main service",
      "Maintained generic ServicePage.tsx as fallback",
      "All routes configured with proper path segments"
    ]
  },

  features: {
    eachServicePage: [
      "Professional hero section with gradient background",
      "Comprehensive service description",
      "Benefits list with checkmarks",
      "Sub-services breakdown",
      "Step-by-step process visualization",
      "Sticky sidebar with service details",
      "Pricing information",
      "Turnaround time",
      "Guarantee/assurance",
      "Call-to-action buttons",
      "WhatsApp integration",
      "CTASection at bottom",
      "Full SEO meta tags and structured data"
    ]
  }
};

// Migration Notes for Future Updates
export const migrationNotes = {
  staticServicePage: {
    description: "ServicePage.tsx remains as generic fallback",
    purpose: "Handles any unmapped service routes",
    contains: "Original 5 service definitions (tax-filing, ntn-registration, etc.)"
  },
  
  newDedicatedPages: {
    description: "Individual component pages for main services",
    purpose: "Better SEO, faster load times, improved UX",
    benefits: [
      "Separate HTML pages for each service",
      "Optimized meta tags per service",
      "Faster route changes",
      "Better crawlability",
      "Improved conversion tracking"
    ]
  },

  seoBenefits: [
    "Better keyword targeting with dedicated pages",
    "Improved click-through rates from search results",
    "Faster page load times",
    "Better mobile experience",
    "Structured data markup per page",
    "Individual sitemap entries",
    "Better tracking of user engagement per service"
  ]
};
