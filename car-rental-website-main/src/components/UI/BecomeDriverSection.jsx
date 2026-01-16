import React from "react";
import driveImg from "../../assets/all-images/drive.jpg";

const BecomeDriverSection = () => {
  return (
    <section className="section section--highlight">
      <div className="container section__grid">
        <div>
          <h2>Become a Partner Driver</h2>
          <p>
            Own a car and want to earn extra income? Join our partner program
            and list your vehicle on CarRental. We handle the bookings, you
            enjoy the earnings.
          </p>
          <ul className="list">
            <li>✔ Flexible timings</li>
            <li>✔ Weekly payouts</li>
            <li>✔ Full support and guidance</li>
          </ul>
          <button className="btn btn--light">Join as a partner</button>
        </div>
        <div className="about__image-wrapper">
          <img
            src={driveImg}
            alt="Become a partner driver"
            className="about__image"
          />
        </div>
      </div>
    </section>
  );
};

export default BecomeDriverSection;
