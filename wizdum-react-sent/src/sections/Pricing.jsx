import React from "react";
import PricingCard from "../components/PricingCard";

const Pricing = () => {
  return (
    <section id="pricing" className="py-5 bg-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-primary text-uppercase fw-bold ls-wider">
            Pricing Plans
          </h6>
          <h2 className="display-5 fw-bold">Invest in Your Growth</h2>
        </div>

        <div className="row g-4 align-items-center">
          <PricingCard
            title="Consultation"
            price="$150"
            period="/ hour"
            description="Perfect for audits and strategy."
            btnText="Book Session"
            isPopular={false}
          >
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>Tech
              Stack Review
            </li>
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>
              Architecture Planning
            </li>
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>
              Security Audit
            </li>
          </PricingCard>

          <PricingCard
            title="MVP Build"
            price="$5,000"
            period="/ start"
            description="Launch your startup idea quickly."
            btnText="Get Started"
            isPopular={true}
          >
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>Web
              or Mobile App
            </li>
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>UI/UX
              Design Included
            </li>
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>1
              Month Support
            </li>
          </PricingCard>

          <PricingCard
            title="Enterprise"
            price="Custom"
            period=""
            description="Full-scale digital transformation."
            btnText="Contact Sales"
            isPopular={false}
          >
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>
              Dedicated Dev Team
            </li>
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>24/7
              SLA Support
            </li>
            <li className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>Cloud
              Infrastructure
            </li>
          </PricingCard>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
