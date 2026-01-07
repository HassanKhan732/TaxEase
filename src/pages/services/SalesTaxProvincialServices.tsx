import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Phone, Clock, Shield, Star, DollarSign } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData } from "@/components/StructuredData";

const SalesTaxProvincialServices = () => {
  return (
    <Layout>
      <Helmet>
        <title>Sales Tax & Provincial Services - TaxEase Pakistan</title>
        <meta 
          name="description" 
          content="Federal sales tax registration with FBR, provincial registration (SRB, PRA, KPRA), monthly GST return filing, and complete sales tax compliance management for Pakistani businesses."
        />
        <meta name="keywords" content="sales tax registration Pakistan, GST filing, SRB registration, provincial tax services, sales tax compliance, FBR sales tax" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://taxease.pk/services/sales-tax-provincial-services" />
      </Helmet>
      <StructuredData 
        type="service"
        pageTitle="Sales Tax & Provincial Services - TaxEase Pakistan"
        pageDescription="Federal and provincial sales tax registration, GST filing, input tax optimization, and complete compliance management."
        pageUrl="https://taxease.pk/services/sales-tax-provincial-services"
        serviceName="Sales Tax & Provincial Services"
      />

      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              OUR SERVICES
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Sales Tax & Provincial Services
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-4">
              Complete GST Registration & Provincial Compliance Services
            </p>
            <p className="text-lg text-primary-foreground/70 mb-8">
              Federal sales tax registration with FBR, provincial registration (SRB, PRA, KPRA), monthly GST return filing, and complete sales tax compliance management.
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
                About Sales Tax & Provincial Services
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                Sales tax compliance is mandatory for businesses exceeding turnover thresholds or dealing in taxable goods and services in Pakistan. TaxEase provides comprehensive sales tax services including registration with FBR and provincial revenue authorities (SRB for Sindh, PRA for Punjab, KPRA for Khyber Pakhtunkhwa). We handle monthly GST return filing, input tax credit optimization, and complete compliance management. Our team stays updated with latest GST rates, exemptions, and regulatory changes to ensure your business avoids penalties and maximizes tax credits.
              </p>

              {/* What's Included */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                What's Included
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-12">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">FBR sales tax registration and activation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Provincial sales tax registration (SRB, PRA, KPRA, BRA)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Monthly sales tax and services tax return filing</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Input tax credit optimization and adjustments</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Withholding tax management and compliance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground">Sales tax audit support and representation</span>
                </li>
              </ul>

              {/* Sub-Services */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Sales Tax Services
              </h3>
              <div className="space-y-4 mb-12">
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Sales Tax Registration (FBR)
                  </h4>
                  <p className="text-muted-foreground text-sm">Quick and efficient sales tax registration with Federal Board of Revenue.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    SRB Registration (Sindh Revenue Board)
                  </h4>
                  <p className="text-muted-foreground text-sm">Provincial sales tax registration with Sindh Revenue Board for businesses in Sindh.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Monthly Sales/Services Tax Return Filing
                  </h4>
                  <p className="text-muted-foreground text-sm">Timely monthly GST and services tax return filing with all authorities.</p>
                </div>
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Withholding and Input Adjustments
                  </h4>
                  <p className="text-muted-foreground text-sm">Expert management of withholding taxes and optimization of input tax credits.</p>
                </div>
              </div>

              {/* Our Process */}
              <h3 className="text-xl font-heading font-bold text-foreground mb-6">
                Our Sales Tax Process
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Eligibility Assessment</h4>
                  <p className="text-sm text-muted-foreground">Assess your sales tax registration requirements based on turnover and business type.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Documentation</h4>
                  <p className="text-sm text-muted-foreground">Gather all required business and tax documents for registration.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Multi-Channel Registration</h4>
                  <p className="text-sm text-muted-foreground">Register with FBR and all relevant provincial authorities.</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">4</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Monthly Compliance</h4>
                  <p className="text-sm text-muted-foreground">Ongoing GST filing and compliance management with all authorities.</p>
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
                      <p className="font-semibold text-foreground">PKR 8,000/month</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Registration Time</p>
                      <p className="font-semibold text-foreground">7-10 Business Days</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Compliance</p>
                      <p className="font-semibold text-foreground">100% Audit Ready</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tax Savings</p>
                      <p className="font-semibold text-foreground">Input Credit Optimization</p>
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

export default SalesTaxProvincialServices;
