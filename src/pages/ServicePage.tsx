import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Phone, Clock, Shield, Star } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData } from "@/components/StructuredData";

const servicesData: Record<string, {
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  price: string;
  duration: string;
  subServices?: { name: string; href: string }[];
  keywords: string;
}> = {
  "income-tax-solutions": {
    title: "Income Tax Solutions",
    subtitle: "Comprehensive Tax Planning & Filing Services for Individuals & Corporates",
    description: "Expert income tax return filing, NTN registration, tax notice handling, and tax planning advisory. Our specialists help individuals, freelancers, and corporates optimize their tax liability.",
    longDescription: "Income tax compliance is critical for individuals and businesses in Pakistan. Whether you're a salaried professional, freelancer earning from international clients, property owner with rental income, or corporate entity, TaxEase's income tax solutions ensure accurate filing and maximum tax optimization. Our FBR-registered consultants handle all aspects of income tax, from initial assessment to filing with the Federal Board of Revenue, ensuring complete compliance with Pakistani tax laws. We specialize in helping overseas Pakistanis, expats, and businesses navigate complex tax scenarios.",
    benefits: [
      "Accurate income tax return filing for individuals & corporations",
      "Multi-source income calculation (salary, rental, capital gains, freelance)",
      "Maximum tax deductions and exemptions identification",
      "Overseas income declarations and foreign asset reporting",
      "Tax planning advisory for tax optimization",
      "Professional handling of tax notices and assessments",
    ],
    process: [
      { step: 1, title: "Income Assessment", description: "Comprehensive review of all income sources" },
      { step: 2, title: "Tax Calculation", description: "Calculate tax liability with maximum deductions" },
      { step: 3, title: "Documentation", description: "Prepare complete tax filing documentation" },
      { step: 4, title: "FBR Filing & Follow-up", description: "File with FBR and handle all correspondence" },
    ],
    price: "Starting from PKR 4,500",
    duration: "3-5 business days",
    subServices: [
      { name: "Income Tax Return Filing (Individual & Corporate)", href: "/services/income-tax-solutions" },
      { name: "NTN Registration", href: "/services/ntn-registration" },
      { name: "Handling Tax Notices & Assessments", href: "/services/tax-notices" },
      { name: "Tax Planning & Advisory", href: "/services/tax-planning" },
    ],
    keywords: "income tax solutions, tax return filing Pakistan, corporate tax filing, income tax planning, tax advisory",
  },
  "bookkeeping-financial-reporting": {
    title: "Bookkeeping & Financial Reporting",
    subtitle: "Professional Day-to-Day Bookkeeping & Complete Financial Accounts",
    description: "Expert bookkeeping services including daily transaction recording, financial account preparation, ledger maintenance, and complete financial statements for SMEs and startups.",
    longDescription: "Accurate bookkeeping is the backbone of every successful business. TaxEase provides comprehensive bookkeeping and financial reporting services for Pakistani SMEs, startups, and businesses. Our qualified accountants handle daily transaction recording, monthly reconciliations, financial statement preparation, and complete accounting package. We use modern accounting software to maintain real-time financial records, giving you complete visibility into your business finances. Our services include ledger maintenance, trial balance preparation, and complete financial statements (profit & loss, balance sheet, cash flow) to support better business decisions.",
    benefits: [
      "Daily transaction recording and data entry",
      "Complete ledger maintenance and account reconciliation",
      "Monthly trial balance and financial reconciliation",
      "Professional preparation of financial statements",
      "Profit & loss statements and balance sheet",
      "Cash flow analysis and financial health reporting",
    ],
    process: [
      { step: 1, title: "System Setup", description: "Establish accounting system and chart of accounts" },
      { step: 2, title: "Daily Recording", description: "Record all business transactions accurately" },
      { step: 3, title: "Monthly Reconciliation", description: "Bank and account reconciliations" },
      { step: 4, title: "Financial Reporting", description: "Generate complete financial statements" },
    ],
    price: "Starting from PKR 12,000/month",
    duration: "Ongoing service",
    subServices: [
      { name: "Day-to-Day Bookkeeping", href: "/services/bookkeeping" },
      { name: "Preparation of Financial Accounts", href: "/services/financial-accounts" },
      { name: "Ledger Maintenance and Reconciliation", href: "/services/ledger-maintenance" },
      { name: "Trial Balance and Financial Statements", href: "/services/financial-statements" },
    ],
    keywords: "bookkeeping services Pakistan, financial reporting, accounting services, ledger maintenance, financial statements",
  },
  "company-incorporation-secp": {
    title: "Company Incorporation & SECP Compliance",
    subtitle: "Complete Business Registration, Company Formation & Corporate Compliance",
    description: "Professional company incorporation services including private limited company registration, AOP formation, and complete SECP compliance documentation.",
    longDescription: "Starting a formal business structure in Pakistan requires proper registration with SECP and other regulatory bodies. TaxEase provides end-to-end company incorporation services for private limited companies, associations of persons (AOPs), partnerships, and sole proprietorships. We handle all documentation, regulatory filings, and compliance requirements. Our team ensures your business is properly registered and compliant with all SECP requirements, enabling you to access formal banking, government contracts, and investment opportunities.",
    benefits: [
      "Private limited company incorporation with SECP",
      "AOP (Association of Persons) registration",
      "Complete MOA and AOA preparation",
      "CNIC verification and director documentation",
      "SECP annual accounts filing support",
      "Corporate governance and compliance documentation",
    ],
    process: [
      { step: 1, title: "Consultation & Planning", description: "Advise on best business structure for your needs" },
      { step: 2, title: "Name Reservation", description: "Check availability and reserve company name" },
      { step: 3, title: "Document Preparation", description: "Prepare MOA, AOA, and all required documents" },
      { step: 4, title: "SECP Registration", description: "Complete SECP registration and obtain CoI" },
    ],
    price: "Starting from PKR 35,000",
    duration: "10-15 business days",
    subServices: [
      { name: "Company Incorporation (Private Ltd, AOP, etc.)", href: "/services/company-incorporation" },
      { name: "AOP (Association of Persons) Registration", href: "/services/aop-registration" },
      { name: "Filing of SECP Annual Accounts", href: "/services/secp-annual-accounts" },
      { name: "Corporate Compliance Documentation", href: "/services/corporate-compliance" },
    ],
    keywords: "company incorporation Pakistan, SECP registration, private limited company, AOP registration, corporate compliance",
  },
  "sales-tax-provincial-services": {
    title: "Sales Tax & Provincial Services",
    subtitle: "Complete GST Registration & Provincial Compliance Services",
    description: "Federal sales tax registration with FBR, provincial registration (SRB, PRA, KPRA), monthly GST return filing, and complete sales tax compliance management.",
    longDescription: "Sales tax compliance is mandatory for businesses exceeding turnover thresholds or dealing in taxable goods and services in Pakistan. TaxEase provides comprehensive sales tax services including registration with FBR and provincial revenue authorities (SRB for Sindh, PRA for Punjab, KPRA for Khyber Pakhtunkhwa). We handle monthly GST return filing, input tax credit optimization, and complete compliance management. Our team stays updated with latest GST rates, exemptions, and regulatory changes to ensure your business avoids penalties and maximizes tax credits.",
    benefits: [
      "FBR sales tax registration and activation",
      "Provincial sales tax registration (SRB, PRA, KPRA, BRA)",
      "Monthly sales tax and services tax return filing",
      "Input tax credit optimization and adjustments",
      "Withholding tax management and compliance",
      "Sales tax audit support and representation",
    ],
    process: [
      { step: 1, title: "Eligibility Assessment", description: "Assess sales tax registration requirements" },
      { step: 2, title: "Documentation", description: "Gather all required business and tax documents" },
      { step: 3, title: "Multi-Channel Registration", description: "Register with FBR and relevant provincial authorities" },
      { step: 4, title: "Monthly Compliance", description: "Ongoing GST filing and compliance management" },
    ],
    price: "Starting from PKR 8,000/month",
    duration: "7-10 business days for registration",
    subServices: [
      { name: "Sales Tax Registration (FBR)", href: "/services/sales-tax-registration" },
      { name: "SRB Registration (Sindh Revenue Board)", href: "/services/srb-registration" },
      { name: "Monthly Sales/Services Tax Return Filing", href: "/services/monthly-gst-filing" },
      { name: "Withholding and Input Adjustments", href: "/services/withholding-tax" },
    ],
    keywords: "sales tax registration Pakistan, GST filing, SRB registration, provincial tax services, sales tax compliance",
  },
  "ntn-registration": {
    title: "NTN Registration",
    subtitle: "Get Your National Tax Number from FBR",
    description: "Quick and hassle-free NTN registration service. Essential for property transactions, banking, and becoming an active tax filer in Pakistan.",
    longDescription: "A National Tax Number (NTN) is your unique identification for all tax matters in Pakistan. Whether you're a resident or overseas Pakistani, having an NTN is essential for property purchases, opening bank accounts, government tenders, and demonstrating your status as an active taxpayer. TaxEase provides fast NTN registration services, handling all the paperwork and FBR procedures on your behalf. Our process is streamlined for overseas Pakistanis, requiring minimal documentation and no physical presence at FBR offices.",
    benefits: [
      "NTN registration within 48 hours",
      "No physical visit to FBR required",
      "Both individual and business NTN available",
      "Complete documentation support",
      "CNIC verification and IRIS registration",
      "Active filer status confirmation",
    ],
    process: [
      { step: 1, title: "Submit CNIC Copy", description: "Provide your CNIC front and back copy" },
      { step: 2, title: "Fill Application", description: "We prepare your NTN application form" },
      { step: 3, title: "FBR Registration", description: "Registration with FBR IRIS portal" },
      { step: 4, title: "NTN Certificate", description: "Receive your NTN certificate via email" },
    ],
    price: "Starting from PKR 2,500",
    duration: "24-48 hours",
    keywords: "NTN registration Pakistan, national tax number, FBR NTN, active filer registration",
  },
  "tax-notices": {
    title: "Handling Tax Notices & Assessments",
    subtitle: "Professional Representation for FBR Notices and Assessments",
    description: "Respond to tax notices, manage assessments, and represent you before tax authorities with experienced tax consultants.",
    longDescription: "Tax notices and assessments from FBR can be complex and time-sensitive. TaxEase offers professional representation, prepares responses, coordinates with tax officers, and manages appeals where required. We protect your interests and ensure correct documentation and timely replies to minimize penalties and disputes.",
    benefits: [
      "Timely response to tax notices",
      "Professional representation before tax authorities",
      "Assessment review and correction",
      "Penalty mitigation and appeals support",
    ],
    process: [
      { step: 1, title: "Notice Review", description: "Assess the notice and required documentation" },
      { step: 2, title: "Prepare Response", description: "Compile supporting documents and prepare reply" },
      { step: 3, title: "Representation", description: "Coordinate with FBR officers and attend hearings" },
      { step: 4, title: "Resolution", description: "Negotiate outcomes and finalize settlement" },
    ],
    price: "Starting from PKR 6,000",
    duration: "Depends on case complexity",
    keywords: "tax notices Pakistan, FBR assessment, tax representation, tax appeals",
  },
  "tax-planning": {
    title: "Tax Planning & Advisory",
    subtitle: "Strategic Tax Planning to Minimize Liability",
    description: "Personalized tax planning and advisory services to optimize tax outcomes while ensuring full compliance.",
    longDescription: "Our tax planning service helps individuals and businesses structure transactions and finances to lawfully reduce tax liability. We provide year-round advisory, tax-efficient structuring, and proactive guidance aligned with the latest tax laws and incentives in Pakistan.",
    benefits: [
      "Personalized tax strategies",
      "Year-round advisory support",
      "Optimization of deductions and credits",
      "Cross-border and expatriate tax planning",
    ],
    process: [
      { step: 1, title: "Initial Review", description: "Understand your financial situation and objectives" },
      { step: 2, title: "Strategy", description: "Recommend tax-efficient structures and actions" },
      { step: 3, title: "Implementation", description: "Assist with paperwork and tax filings" },
      { step: 4, title: "Monitoring", description: "Ongoing review and updates based on law changes" },
    ],
    price: "Consultation from PKR 3,000",
    duration: "Ongoing / per-engagement",
    keywords: "tax planning Pakistan, tax advisory, tax optimization, expatriate tax planning",
  },
  "bookkeeping": {
    title: "Day-to-Day Bookkeeping",
    subtitle: "Daily Transaction Recording & Ledger Management",
    description: "Accurate daily bookkeeping to keep your accounts up-to-date and compliant.",
    longDescription: "TaxEase manages daily bookkeeping tasks including sales, purchases, receipts, and payments recording. We maintain ledgers, reconcile accounts, and ensure your bookkeeping feeds cleanly into monthly and annual financial reporting.",
    benefits: [
      "Accurate daily record-keeping",
      "Reduced accounting errors",
      "Timely bank and ledger reconciliations",
      "Software-based bookkeeping options",
    ],
    process: [
      { step: 1, title: "Setup", description: "Chart of accounts and bookkeeping process setup" },
      { step: 2, title: "Recording", description: "Daily transaction entry and categorization" },
      { step: 3, title: "Reconciliation", description: "Monthly bank and ledger reconciliations" },
      { step: 4, title: "Reporting", description: "Provide periodic bookkeeping reports" },
    ],
    price: "From PKR 8,000/month",
    duration: "Monthly service",
    keywords: "bookkeeping Pakistan, daily bookkeeping, ledger maintenance",
  },
  "financial-accounts": {
    title: "Preparation of Financial Accounts",
    subtitle: "Complete Financial Statement Preparation",
    description: "Preparation of profit & loss, balance sheet, and cash flow statements for statutory and management reporting.",
    longDescription: "We prepare formal financial accounts suitable for SECP filings, bank requirements, and stakeholder reporting. Our accountants ensure that accounts follow accepted accounting principles and include reconciliations and disclosures as required.",
    benefits: ["Statutory-ready financial statements", "Accurate P&L and balance sheet", "Supporting schedules and reconciliations"],
    process: [
      { step: 1, title: "Data Collection", description: "Gather trial balance and supporting schedules" },
      { step: 2, title: "Preparation", description: "Prepare financial statements and notes" },
      { step: 3, title: "Review", description: "Management review and adjustments" },
      { step: 4, title: "Finalization", description: "Issue finalized accounts for filing" },
    ],
    price: "From PKR 15,000",
    duration: "3-7 business days",
    keywords: "financial accounts preparation, statutory accounts, financial statements Pakistan",
  },
  "ledger-maintenance": {
    title: "Ledger Maintenance and Reconciliation",
    subtitle: "Maintaining Ledgers & Monthly Reconciliations",
    description: "Precise ledger upkeep and reconciliation to ensure your books are audit-ready.",
    longDescription: "We maintain ledgers, perform periodic reconciliations, and resolve discrepancies to give you accurate, reconciled records for decision-making and compliance.",
    benefits: ["Clean ledgers", "Timely reconciliations", "Reduced audit risk"],
    process: [
      { step: 1, title: "Ledger Setup", description: "Create and organize ledgers based on chart of accounts" },
      { step: 2, title: "Posting", description: "Post transactions and tag appropriately" },
      { step: 3, title: "Reconcile", description: "Monthly reconciliations and discrepancy resolution" },
    ],
    price: "From PKR 6,000/month",
    duration: "Ongoing",
    keywords: "ledger maintenance, reconciliation, bookkeeping Pakistan",
  },
  "financial-statements": {
    title: "Trial Balance and Financial Statements",
    subtitle: "Trial Balance, P&L, Balance Sheet & Cash Flow",
    description: "Complete trial balance preparation and conversion into formal financial statements.",
    longDescription: "We convert the trial balance into formal financial statements with required disclosures and reconciliations to support tax filing and management decisions.",
    benefits: ["Accurate trial balance", "Formal financial statements", "Supporting notes and reconciliations"],
    process: [
      { step: 1, title: "Trial Balance Review", description: "Verify trial balance and adjust entries" },
      { step: 2, title: "Statement Preparation", description: "Prepare P&L, balance sheet, cash flows" },
      { step: 3, title: "Delivery", description: "Deliver statements with schedules" },
    ],
    price: "From PKR 10,000",
    duration: "3-5 business days",
    keywords: "trial balance, financial statements Pakistan, P&L balance sheet",
  },
  "company-incorporation": {
    title: "Company Incorporation (Private Ltd, AOP, etc.)",
    subtitle: "End-to-end Company Registration & Formation",
    description: "Company incorporation services for private limited, AOPs, and other business structures with SECP compliance.",
    longDescription: "TaxEase helps clients choose the right business structure, prepare MOA/AOA, reserve company names, and complete SECP registration to obtain Certificate of Incorporation.",
    benefits: ["Name reservation", "MOA/AOA drafting", "SECP submission and follow-up"],
    process: [
      { step: 1, title: "Consultation", description: "Advise on structure and documentation" },
      { step: 2, title: "Document Prep", description: "Prepare MOA/AOA and supporting documents" },
      { step: 3, title: "SECP Filing", description: "File and obtain CoI" },
    ],
    price: "From PKR 35,000",
    duration: "10-15 business days",
    keywords: "company incorporation Pakistan, private limited registration, AOP registration",
  },
  "aop-registration": {
    title: "AOP (Association of Persons) Registration",
    subtitle: "Register an AOP for Partnership & Group Ventures",
    description: "AOP registration and documentation for partnerships and joint ventures.",
    longDescription: "We assist with AOP registration, documentation, and tax setup to ensure correct tax treatment and compliance for partnerships and associations.",
    benefits: ["Proper AOP registration", "Documentation support", "Tax setup guidance"],
    process: [
      { step: 1, title: "Consult", description: "Assess AOP requirements" },
      { step: 2, title: "Prepare Docs", description: "Draft registration documents" },
      { step: 3, title: "Register", description: "Submit and confirm registration" },
    ],
    price: "From PKR 12,000",
    duration: "7-10 business days",
    keywords: "AOP registration Pakistan, partnership registration",
  },
  "secp-annual-accounts": {
    title: "Filing of SECP Annual Accounts",
    subtitle: "Prepare & File SECP Annual Accounts",
    description: "Prepare annual accounts and filings required by SECP for companies and registered entities.",
    longDescription: "We prepare SECP-compliant annual accounts, board reports, and necessary documentation to file your annual returns with SECP on time.",
    benefits: ["SECP-compliant accounts", "Timely filing", "Complete supporting schedules"],
    process: [
      { step: 1, title: "Collect Data", description: "Gather trial balance and reports" },
      { step: 2, title: "Prepare Accounts", description: "Draft accounts and disclosures" },
      { step: 3, title: "File", description: "Submit to SECP and obtain confirmation" },
    ],
    price: "From PKR 20,000",
    duration: "5-10 business days",
    keywords: "SECP annual accounts filing, company annual accounts Pakistan",
  },
  "corporate-compliance": {
    title: "Corporate Compliance Documentation",
    subtitle: "Governance, Minutes & Compliance Packages",
    description: "Prepare corporate compliance documentation including minutes, resolutions, and statutory records required by SECP.",
    longDescription: "We prepare governance documents, board minutes, statutory registers and compliance checklists to keep your company in good standing with regulators.",
    benefits: ["Complete compliance packs", "Statutory minutes and resolutions", "Regulator-ready documentation"],
    process: [
      { step: 1, title: "Assess", description: "Review compliance needs" },
      { step: 2, title: "Prepare", description: "Draft minutes, resolutions, and registers" },
      { step: 3, title: "Deliver", description: "Provide finalized compliance documents" },
    ],
    price: "From PKR 8,000",
    duration: "3-7 business days",
    keywords: "corporate compliance Pakistan, SECP compliance documentation",
  },
  "sales-tax-registration": {
    title: "Sales Tax Registration (FBR)",
    subtitle: "FBR Sales Tax / GST Registration",
    description: "Register your business for federal sales tax with FBR and obtain necessary registration certificates.",
    longDescription: "We handle federal sales tax registration workflows with FBR, ensuring correct business classification, documentation and timely registration for taxable businesses.",
    benefits: ["FBR registration", "Document preparation", "Post-registration support"],
    process: [
      { step: 1, title: "Eligibility Check", description: "Assess registration requirement" },
      { step: 2, title: "Prepare Docs", description: "Collect required documents" },
      { step: 3, title: "Register", description: "Submit application to FBR" },
    ],
    price: "From PKR 7,500",
    duration: "7-10 business days",
    keywords: "sales tax registration Pakistan, FBR GST registration",
  },
  "srb-registration": {
    title: "SRB Registration (Sindh Revenue Board)",
    subtitle: "Provincial Sales Tax Registration for Sindh",
    description: "Registration with SRB for businesses operating in Sindh province requiring provincial sales tax registration.",
    longDescription: "TaxEase assists with SRB registration procedures, documentation, and compliance setup required for Sindh provincial sales tax.",
    benefits: ["SRB registration", "Provincial compliance advice", "Monthly filing support"],
    process: [
      { step: 1, title: "Assess", description: "Determine provincial registration needs" },
      { step: 2, title: "Register", description: "Complete provincial registration with SRB" },
      { step: 3, title: "Ongoing", description: "Support monthly returns and compliance" },
    ],
    price: "From PKR 6,500",
    duration: "7-10 business days",
    keywords: "SRB registration Sindh, provincial sales tax Sindh",
  },
  "monthly-gst-filing": {
    title: "Monthly Sales/Services Tax Return Filing",
    subtitle: "Timely Monthly GST & Services Tax Filing",
    description: "Prepare and file monthly sales and services tax returns with FBR and provincial authorities.",
    longDescription: "Our team files monthly GST and services tax returns, ensures correct input tax adjustments, and reconciles sales and purchases to minimize errors and penalties.",
    benefits: ["Timely filing", "Accurate input tax adjustments", "Monthly reconciliations"],
    process: [
      { step: 1, title: "Collect Data", description: "Gather sales and purchase records" },
      { step: 2, title: "Prepare Return", description: "Prepare monthly GST return and input adjustments" },
      { step: 3, title: "File", description: "Submit returns to FBR/provincial portals" },
    ],
    price: "From PKR 4,500/month",
    duration: "Monthly",
    keywords: "monthly GST filing Pakistan, sales tax returns",
  },
  "withholding-tax": {
    title: "Withholding and Input Adjustments",
    subtitle: "Manage Withholding Tax & Input Credits",
    description: "Optimize withholding treatments and ensure correct input tax adjustments on GST returns.",
    longDescription: "We manage withholding tax obligations, reconcile withholding statements, and claim input tax credits correctly to improve cash flow and compliance.",
    benefits: ["Withholding reconciliation", "Input tax optimization", "Reduced tax leakage"],
    process: [
      { step: 1, title: "Review", description: "Assess withholding obligations" },
      { step: 2, title: "Reconcile", description: "Match withholding to supplier statements" },
      { step: 3, title: "Adjust", description: "Apply input adjustments where eligible" },
    ],
    price: "From PKR 5,000",
    duration: "Per filing cycle",
    keywords: "withholding tax Pakistan, input tax adjustments, GST input credit",
  },
};

const ServicePage = () => {
  const { service } = useParams<{ service: string }>();
  const serviceInfo = service ? servicesData[service.toLowerCase()] : null;

  if (!serviceInfo) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">We couldn't find this service.</p>
          <Button asChild>
            <Link to="/">Go Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>{serviceInfo.title} - TaxEase Pakistan Tax Services</title>
        <meta name="description" content={serviceInfo.description} />
        <meta name="keywords" content={serviceInfo.keywords} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://taxease.pk/services/${service}`} />
      </Helmet>
      <StructuredData 
        type="service"
        pageTitle={`${serviceInfo.title} - TaxEase Pakistan Tax Services`}
        pageDescription={serviceInfo.description}
        pageUrl={`https://taxease.pk/services/${service}`}
        serviceName={serviceInfo.title}
      />

      {/* Hero */}
      <section className="hero-gradient py-20">
        <div className="container">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              {serviceInfo.title}
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-4">{serviceInfo.subtitle}</p>
            <p className="text-lg text-primary-foreground/70 mb-8">{serviceInfo.description}</p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Get Started</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="tel:+923001234567">
                  <Phone className="w-4 h-4" /> Call for Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                About This Service
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                {serviceInfo.longDescription}
              </p>

              {/* Benefits */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                What's Included
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-12">
                {serviceInfo.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Process */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Process
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {serviceInfo.process.map((step) => (
                  <div key={step.step} className="bg-card rounded-xl p-6 shadow-soft border border-border">
                    <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                      <span className="text-primary-foreground font-bold">{step.step}</span>
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>

              {/* Sub-Services */}
              {serviceInfo.subServices && (
                <>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                    Sub-Services
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4 mb-12">
                    {serviceInfo.subServices.map((subService, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground">{subService.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-accent rounded-2xl p-8 sticky top-24">
                <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                  Service Details
                </h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Starting Price</p>
                      <p className="font-semibold text-foreground">{serviceInfo.price}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Turnaround Time</p>
                      <p className="font-semibold text-foreground">{serviceInfo.duration}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Guarantee</p>
                      <p className="font-semibold text-foreground">100% Accuracy</p>
                    </div>
                  </li>
                </ul>
                <div className="space-y-4">
                  <Button variant="default" className="w-full" asChild>
                    <Link to="/contact">
                      Get Started <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="https://wa.me/923001234567">WhatsApp Us</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default ServicePage;
