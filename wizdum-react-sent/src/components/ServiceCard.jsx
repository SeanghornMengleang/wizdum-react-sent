import React from "react";

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <article className="card service-card p-4 h-100 rounded-4 border-0">
        <div className="card-body">
          <div className="icon-box">
            <i className={`bi ${icon}`}></i>
          </div>
          <h3 className="h4 card-title fw-bold mb-3">{title}</h3>
          <p className="card-text text-muted">{description}</p>
        </div>
      </article>
    </div>
  );
};

export default ServiceCard;
