import React from "react";
import masterCard from "../../assets/all-images/master-card.jpg";
import paypal from "../../assets/all-images/paypal.jpg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div>
          <h3 className="footer__title">CarRental</h3>
          <p className="footer__text">
            Book premium and budget cars at best prices. Safe, reliable, and
            easy-to-use self-drive car rentals.
          </p>
        </div>

        <div>
          <h4 className="footer__heading">Contact</h4>
          <p>Email: support@carrental.com</p>
          <p>Phone: +91-98765-43210</p>
          <p>Address: Narela,Delhi,India</p>
        </div>

        <div>
          <h4 className="footer__heading">We Accept</h4>
          <div className="payment__logos">
            <img src={masterCard} alt="MasterCard" />
            <img src={paypal} alt="PayPal" />
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} CarRental. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
