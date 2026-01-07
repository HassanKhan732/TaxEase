import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Phone, Clock, Shield, Star, DollarSign } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData } from "@/components/StructuredData";

const BookkeepingFinancialReporting = () => {
  return (
    <Layout>
      <Helmet>
        <title>Bookkeeping & Financial Reporting Services - TaxEase Pakistan</title>
        <meta 
          name="description" 
          content="Professional bookkeeping services, day-to-day transaction recording, financial account preparation, ledger maintenance, and complete financial statements for Pakistani businesses."
        />
        <meta name="keywords" content="bookkeeping services Pakistan, financial reporting, accounting services, ledger maintenance, financial statements, business accounting" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://taxease.pk/services/bookkeeping-financial-reporting" />
      </Helmet>
      <StructuredData 
        type="service"
        pageTitle="Bookkeeping & Financial Reporting - TaxEase Pakistan"
        pageDescription="Expert bookkeeping services including daily transaction recording, financial account preparation, and complete financial statements."
        pageUrl="https://taxease.pk/services/bookkeeping-financial-reporting"
        serviceName="Bookkeeping & Financial Reporting"
      />

      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              OUR SERVICES
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Bookkeeping & Financial Reporting
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-4">
              Professional Day-to-Day Bookkeeping & Complete Financial Accounts
            </p>
            <p className="text-lg text-primary-foreground/70 mb-8">
              Expert bookkeeping services including daily transaction recording, financial account preparation, ledger maintenance, and complete financial statements for SMEs and startups.
            </p>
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
                About Bookkeeping & Financial Reporting
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                Accurate bookkeeping is the backbone of every successful business. TaxEase provides comprehensive bookkeeping and financial reporting services for Pakistani SMEs, startups, and businesses. Our qualified accountants handle daily transaction recording, monthly reconciliations, financial statement preparation, and complete accounting package. We use modern accounting software to maintain real-time financial records, giving you complete visibility into your business finances. Our services include ledger maintenance, trial balance preparation, and complete financial statements (profit & loss, balance sheet, cash flow) to support better business decisions.
              </p>

              {/* What's Included */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                What's Included
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-12">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Daily transaction recording and data entry</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Complete ledger maintenance and account reconciliation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Monthly trial balance and financial reconciliation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Professional preparation of financial statements</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Profit & loss statements and balance sheet</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Cash flow analysis and financial health reporting</span>
                </li>
              </ul>

              {/* Sub-Services */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Bookkeeping Services
              </h3>
              <div className="space-y-4 mb-12">
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Day-to-Day Bookkeeping
                  </h4>
                  <p className="text-muted-foreground text-sm">Regular recording of all business transactions with complete accuracy and detail.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Preparation of Financial Accounts
                  </h4>
                  <p className="text-muted-foreground text-sm">Professional preparation of complete financial accounts following accounting standards.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Ledger Maintenance and Reconciliation
                  </h4>
                  <p className="text-muted-foreground text-sm">Complete maintenance of general and subsidiary ledgers with regular reconciliations.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Trial Balance and Financial Statements
                  </h4>
                  <p className="text-muted-foreground text-sm">Monthly and annual trial balance preparation with complete financial statement generation.</p>
                </div>
              </div>

              {/* Our Process */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Bookkeeping Process
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">System Setup</h4>
                  <p className="text-sm text-muted-foreground">Establish your accounting system and create comprehensive chart of accounts.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Daily Recording</h4>
                  <p className="text-sm text-muted-foreground">Record all business transactions accurately and timely in accounting software.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Monthly Reconciliation</h4>
                  <p className="text-sm text-muted-foreground">Bank and account reconciliations with complete monthly reviews.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">4</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Financial Reporting</h4>
                  <p className="text-sm text-muted-foreground">Generate complete financial statements with analysis and insights.</p>
                </div>
              </div>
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
                      <DollarSign className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Starting Price</p>
                      <p className="font-semibold text-foreground">PKR 12,000/month</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Service Type</p>
                      <p className="font-semibold text-foreground">Ongoing Service</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                      <p className="font-semibold text-foreground">100% Verified</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Reporting</p>
                      <p className="font-semibold text-foreground">Monthly Reports</p>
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

export default BookkeepingFinancialReporting;
