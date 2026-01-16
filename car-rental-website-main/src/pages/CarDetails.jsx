import React from "react";
import { useParams } from "react-router-dom";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import carData from "../assets/data/carData";
import BookingForm from "../components/UI/BookingForm";

const CarDetails = () => {
  const { id } = useParams();
  const car = carData.find((item) => item.id === id);

  if (!car) {
    return (
      <Helmet title="Car Not Found">
        <CommonSection title="Car Not Found" />
        <section className="section">
          <div className="container">
            <p>Sorry, we couldn't find the car you're looking for.</p>
          </div>
        </section>
      </Helmet>
    );
  }

  return (
    <Helmet title={car.carName}>
      <CommonSection title={car.carName} />
      <section className="section">
        <div className="container section__grid section__grid--sidebar">
          <div className="card card--car-details">
            <div className="card__image card__image--wide">
              <img src={car.imgUrl} alt={car.carName} />
            </div>
            <div className="card__body">
              <h2>{car.carName}</h2>
              <p className="car__brand">
                {car.brand} • {car.model}
              </p>

              <div className="car__meta car__meta--details">
                <span>Seats: {car.seats}</span>
                <span>Transmission: {car.transmission}</span>
                <span>Fuel: {car.fuel}</span>
                <span>Mileage: {car.mileage}</span>
                <span>Type: {car.type}</span>
              </div>

              <p className="card__muted">{car.description}</p>

              <div className="car__price-row">
                <div>
                  <span className="car__price">₹{car.pricePerDay}</span>
                  <span className="car__price-unit">/ day</span>
                </div>
                <p className="card__muted">
                  Taxes and refundable security deposit may apply.
                </p>
              </div>
            </div>
          </div>

          <BookingForm defaultCarName={car.carName} />
        </div>
      </section>
    </Helmet>
  );
};

export default CarDetails;
