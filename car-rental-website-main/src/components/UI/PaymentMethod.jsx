import React from "react";
import masterCard from "../../assets/all-images/master-card.jpg";
import paypal from "../../assets/all-images/paypal.jpg";

const PaymentMethod = () => {
  return (
    <section className="section section--light">
      <div className="container">
        <h2 className="section__title">Payment Methods</h2>
        <p className="section__subtitle">
          We support multiple secure online payment options.
        </p>
        <div className="payment__logos">
          <img src={masterCard} alt="MasterCard" />
          <img src={paypal} alt="PayPal" />
        </div>
      </div>
    </section>
  );
};

export default PaymentMethod;
