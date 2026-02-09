import React from "react";

const PricingCard = ({
  title,
  price,
  period,
  description,
  btnText,
  isPopular,
  children,
}) => {
  return (
    <div className="col-lg-4">
      <div
        className={`card h-100 rounded-4 ${isPopular ? "border-primary border-2 shadow-lg" : "border-0 shadow-sm"}`}
      >
        {isPopular && (
          <div className="bg-primary text-white text-center py-2 small fw-bold text-uppercase">
            Most Popular
          </div>
        )}

        <div className="card-body p-5">
          <h4 className="fw-bold mb-4">{title}</h4>
          <div className="d-flex align-items-baseline mb-4">
            <span className="h1 fw-bold">{price}</span>
            <span className="text-muted ms-2">{period}</span>
          </div>
          <p className="text-muted mb-4">{description}</p>
          <ul className="list-unstyled mb-5">{children}</ul>

          <a
            href="#contact"
            className={`btn w-100 rounded-pill py-3 fw-bold ${isPopular ? "btn-primary" : "btn-outline-primary"}`}
          >
            {btnText}
          </a>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
