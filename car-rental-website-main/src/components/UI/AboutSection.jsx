import React from "react";
import slider1 from "../../assets/all-images/slider-img/slider-1.jpg";

const AboutSection = () => {
  return (
    <section className="section section--about">
      <div className="container section__grid">
        <div>
          <h2>About CarRental</h2>
          <p>
            CarRental is a modern self-drive car rental service that makes car
            booking simple, transparent, and affordable. Whether you need a
            compact car for city rides or a powerful SUV for family trips, we
            have the right vehicle for you.
          </p>
          <p>
            All our cars are regularly serviced, sanitized, and insured for your
            safety and comfort. Just choose your car, select dates, upload your
            license, and start driving.
          </p>

          <ul className="list">
            <li>✔ Flexible daily, weekly, and monthly plans</li>
            <li>✔ 24x7 roadside assistance</li>
            <li>✔ Easy online KYC and quick booking</li>
          </ul>
        </div>

        <div className="about__image-wrapper">
          <img src={slider1} alt="About CarRental" className="about__image" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
