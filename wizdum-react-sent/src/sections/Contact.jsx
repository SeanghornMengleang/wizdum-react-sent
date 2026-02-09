import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      style={{ backgroundColor: "#0f172a" }}
      className="py-5"
    >
      <div className="container py-5">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <h2 className="display-5 fw-bold text-white mb-4">
              Ready to build?
            </h2>
            <form className="bg-white p-5 rounded-4 text-start shadow-lg">
              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@company.com"
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Message</label>
                <textarea className="form-control" rows="4"></textarea>
              </div>
              <button className="btn btn-primary w-100 rounded-pill py-3 fw-bold">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
