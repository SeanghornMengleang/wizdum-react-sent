import React from "react";
import teamImage from "../assets/images/team-work-rafiki.png";
const About = () => {
  return (
    <section id="about" className="py-5">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <img src={teamImage} className="img-fluid" alt="About" />
          </div>
          <div className="col-lg-6 ps-lg-5">
            <h2 className="display-6 fw-bold mb-4">Why Choose Wizdumb?</h2>
            <p className="lead text-muted mb-4">
              We don't just write code; we build partnerships. Our agile
              methodology ensures transparency.
            </p>
            <div className="row g-4">
              <div className="col-sm-6">
                <h4 className="fw-bold display-6 text-dark">100%</h4>
                <p class="text-muted">Transparency</p>
              </div>
              <div className="col-sm-6">
                <h4 className="fw-bold display-6 text-dark">Agile</h4>
                <p class="text-muted">Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
