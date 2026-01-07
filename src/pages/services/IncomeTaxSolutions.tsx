import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Phone, Clock, Shield, Star, TrendingUp } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData } from "@/components/StructuredData";

const IncomeTaxSolutions = () => {
  return (
    <Layout>
      <Helmet>
        <title>Income Tax Solutions for Individuals & Corporates - TaxEase Pakistan</title>
        <meta 
          name="description" 
          content="Expert income tax return filing, NTN registration, tax notice handling, and tax planning advisory. Professional tax solutions for individuals, corporates, and overseas Pakistanis."
        />
        <meta name="keywords" content="income tax solutions, tax return filing Pakistan, corporate tax filing, tax advisory, NTN registration, tax planning" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://taxease.pk/services/income-tax-solutions" />
      </Helmet>
      <StructuredData 
        type="service"
        pageTitle="Income Tax Solutions - TaxEase Pakistan Tax Services"
        pageDescription="Expert income tax return filing, NTN registration, tax notice handling, and tax planning advisory for individuals and corporates."
        pageUrl="https://taxease.pk/services/income-tax-solutions"
        serviceName="Income Tax Solutions"
      />

      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              OUR SERVICES
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Income Tax Solutions
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-4">
              Comprehensive Tax Planning & Filing Services for Individuals & Corporates
            </p>
            <p className="text-lg text-primary-foreground/70 mb-8">
              Expert income tax return filing, NTN registration, tax notice handling, and tax planning advisory. Our specialists help individuals, freelancers, and corporates optimize their tax liability.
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
                About Income Tax Solutions
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                Income tax compliance is critical for individuals and businesses in Pakistan. Whether you're a salaried professional, freelancer earning from international clients, property owner with rental income, or corporate entity, TaxEase's income tax solutions ensure accurate filing and maximum tax optimization. Our FBR-registered consultants handle all aspects of income tax, from initial assessment to filing with the Federal Board of Revenue, ensuring complete compliance with Pakistani tax laws. We specialize in helping overseas Pakistanis, expats, and businesses navigate complex tax scenarios.
              </p>

              {/* What's Included */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                What's Included
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-12">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Accurate income tax return filing for individuals & corporations</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Multi-source income calculation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Maximum tax deductions and exemptions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Overseas income declarations handled properly</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Tax planning advisory for tax optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Professional handling of tax notices and assessments</span>
                </li>
              </ul>

              {/* Sub-Services */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Income Tax Services
              </h3>
              <div className="space-y-4 mb-12">
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Income Tax Return Filing (Individual & Corporate)
                  </h4>
                  <p className="text-muted-foreground text-sm">Complete tax return preparation and filing for all income types including salary, business, rental, and capital gains.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    NTN Registration
                  </h4>
                  <p className="text-muted-foreground text-sm">Quick and hassle-free National Tax Number registration with FBR. Essential for property transactions and banking.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Handling Tax Notices & Assessments
                  </h4>
                  <p className="text-muted-foreground text-sm">Professional representation and response to tax notices, assessments, and FBR inquiries.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Tax Planning & Advisory
                  </h4>
                  <p className="text-muted-foreground text-sm">Strategic tax planning to minimize your tax liability while remaining fully compliant with Pakistani tax laws.</p>
                </div>
              </div>

              {/* Our Process */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Process
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Income Assessment</h4>
                  <p className="text-sm text-muted-foreground">Comprehensive review of all income sources including salary, business, rental, capital gains.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Tax Calculation</h4>
                  <p className="text-sm text-muted-foreground">Calculate your tax liability with maximum deductions and exemptions identification.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Documentation</h4>
                  <p className="text-sm text-muted-foreground">Prepare complete tax filing documentation with all supporting evidence.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">4</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">FBR Filing & Follow-up</h4>
                  <p className="text-sm text-muted-foreground">File with FBR and handle all correspondence and inquiries professionally.</p>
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
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Starting Price</p>
                      <p className="font-semibold text-foreground">PKR 4,500</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Turnaround Time</p>
                      <p className="font-semibold text-foreground">3-5 Business Days</p>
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
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tax Optimization</p>
                      <p className="font-semibold text-foreground">Average Savings: 20-30%</p>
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

export default IncomeTaxSolutions;
