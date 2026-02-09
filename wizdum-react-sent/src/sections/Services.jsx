import React from "react";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  return (
    <section id="services" className="py-5 bg-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-primary text-uppercase fw-bold ls-wider">
            Our Expertise
          </h6>
          <h2 className="display-5 fw-bold">Engineering Digital Excellence</h2>
        </div>

        <div className="row g-4">
          <ServiceCard
            icon="bi-code-slash"
            title="Custom Software"
            description="Tailor-made web and mobile applications built to scale using React, Node, and Python."
          />
          <ServiceCard
            icon="bi-lightbulb"
            title="IT Consultancy"
            description="Strategic guidance on digital transformation, legacy migrations, and roadmap planning."
          />
          <ServiceCard
            icon="bi-robot"
            title="AI & Automation"
            description="Intelligent document processing and predictive analytics to automate workflows."
          />
          <ServiceCard
            icon="bi-cloud-check"
            title="Cloud & MLOps"
            description="Robust cloud infrastructure setup (AWS/GCP) and MLOps pipelines."
          />
          <ServiceCard
            icon="bi-bar-chart-fill"
            title="Data Analytics"
            description="Turn raw data into actionable insights with custom dashboards and BI tools."
          />
          <ServiceCard
            icon="bi-people-fill"
            title="Tech Training"
            description="Workshops and upskilling programs for teams covering Web Dev and AI."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
