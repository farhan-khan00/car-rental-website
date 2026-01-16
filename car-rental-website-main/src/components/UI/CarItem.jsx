import React from "react";
import { Link } from "react-router-dom";

const CarItem = ({ car }) => {
  return (
    <div className="card card--car">
      <div className="card__image">
        <img src={car.previewUrl || car.imgUrl} alt={car.carName} />
      </div>
      <div className="card__body">
        <h3 className="car__name">{car.carName}</h3>
        <p className="car__brand">
          {car.brand} • {car.model}
        </p>

        <div className="car__meta">
          <span>{car.seats} seats</span>
          <span>{car.transmission}</span>
          <span>{car.fuel}</span>
        </div>

        <div className="car__footer">
          <div>
            <span className="car__price">₹{car.pricePerDay}</span>
            <span className="car__price-unit">/ day</span>
          </div>

          <Link to={`/cars/${car.id}`} className="btn btn--primary btn--sm">
            View details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarItem;
