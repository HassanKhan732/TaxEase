import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Building2, 
  Calculator, 
  Receipt, 
  BarChart3,
  ArrowRight,
  Zap,
  Briefcase 
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Income Tax Solutions",
    description: "Complete tax return filing, NTN registration, tax notice handling, and tax planning advisory for individuals and corporates.",
    href: "/services/income-tax-solutions",
    features: ["Individual & Corporate Returns", "Tax Planning", "Tax Notice Handling"],
    subServices: [
      { name: "Income Tax Return Filing (Individual & Corporate)", href: "/services/income-tax-solutions" },
      { name: "NTN Registration", href: "/services/ntn-registration" },
      { name: "Handling Tax Notices & Assessments", href: "/services/tax-notices" },
      { name: "Tax Planning & Advisory", href: "/services/tax-planning" },
    ],
  },
  {
    icon: BarChart3,
    title: "Bookkeeping & Financial Reporting",
    description: "Professional day-to-day bookkeeping, financial account preparation, ledger maintenance, and complete financial statements.",
    href: "/services/bookkeeping-financial-reporting",
    features: ["Daily Bookkeeping", "Financial Statements", "Account Reconciliation"],
    subServices: [
      { name: "Day-to-Day Bookkeeping", href: "/services/bookkeeping" },
      { name: "Preparation of Financial Accounts", href: "/services/financial-accounts" },
      { name: "Ledger Maintenance and Reconciliation", href: "/services/ledger-maintenance" },
      { name: "Trial Balance and Financial Statements", href: "/services/financial-statements" },
    ],
  },
  {
    icon: Building2,
    title: "Company Incorporation & SECP",
    description: "Complete company formation, AOP registration, SECP compliance, and corporate documentation for all business types.",
    href: "/services/company-incorporation-secp",
    features: ["Company Incorporation", "SECP Compliance", "Corporate Documentation"],
    subServices: [
      { name: "Company Incorporation (Private Ltd, AOP, etc.)", href: "/services/company-incorporation" },
      { name: "AOP (Association of Persons) Registration", href: "/services/aop-registration" },
      { name: "Filing of SECP Annual Accounts", href: "/services/secp-annual-accounts" },
      { name: "Corporate Compliance Documentation", href: "/services/corporate-compliance" },
    ],
  },
  {
    icon: Receipt,
    title: "Sales Tax & Provincial Services",
    description: "FBR sales tax registration, provincial registration (SRB, PRA, KPRA), GST filing, and complete compliance management.",
    href: "/services/sales-tax-provincial-services",
    features: ["GST Registration", "Monthly Filing", "Provincial Compliance"],
    subServices: [
      { name: "Sales Tax Registration (FBR)", href: "/services/sales-tax-registration" },
      { name: "SRB Registration (Sindh Revenue Board)", href: "/services/srb-registration" },
      { name: "Monthly Sales/Services Tax Return Filing", href: "/services/monthly-gst-filing" },
      { name: "Withholding and Input Adjustments", href: "/services/withholding-tax" },
    ],
  },
  {
    icon: Zap,
    title: "NTN Registration",
    description: "Quick NTN registration from FBR. Essential for property transactions, banking, and demonstrating active tax filer status.",
    href: "/services/ntn-registration",
    features: ["Fast Processing (48hrs)", "Individual & Business NTN", "Online Application"],
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold mb-4">OUR SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            Comprehensive Tax & Business Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From income tax solutions and bookkeeping to company incorporation and sales tax compliance, we provide end-to-end solutions for Pakistani citizens worldwide. Our expert team ensures compliance and maximizes your tax benefits.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-300 border border-border hover:border-primary/30"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Sub-Services Links */}
              {service.subServices && (
                <div className="mb-4">
                  <div className="grid gap-2">
                    {service.subServices.map((sub, si) => (
                      <Link key={si} to={sub.href} className="text-sm text-primary hover:underline">
                        - {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Link */}
              <Link
                to={service.href}
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button variant="default" size="lg" asChild>
            <Link to="/contact">
              Get a Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
