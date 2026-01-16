import React from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import BookingForm from "../components/UI/BookingForm";

const Contact = () => {
  return (
    <Helmet title="Contact">
      <CommonSection title="Contact Us" />

      <section className="section">
        <div className="container section__grid section__grid--sidebar">
          <div>
            <h2>We’d love to hear from you</h2>
            <p>
              Have questions about bookings, pricing, or partnerships? Reach out
              to us using the form or the contact details below.
            </p>

            <div className="contact__info">
              <p>
                <strong>Phone:</strong> +91-98765-43210
              </p>
              <p>
                <strong>Email:</strong> support@carrental.com
              </p>
              <p>
                <strong>Address:</strong> Narela, Delhi, India
              </p>
            </div>
          </div>

          <BookingForm />
        </div>
      </section>
    </Helmet>
  );
};

export default Contact;
