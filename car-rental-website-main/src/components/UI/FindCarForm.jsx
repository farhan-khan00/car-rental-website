import React, { useState } from "react";

const FindCarForm = ({ onSearch }) => {
  const [location, setLocation] = useState("");
  const [carType, setCarType] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ location, carType, startDate, endDate });
    }
  };

  return (
    <form className="card form form--filter" onSubmit={submitHandler}>
      <div className="form__group">
        <label>Pickup Location</label>
        <input
          type="text"
          placeholder="Enter city or area"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="form__group">
        <label>Car Type</label>
        <select
          value={carType}
          onChange={(e) => setCarType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="sedan">Sedan</option>
          <option value="suv">SUV</option>
          <option value="electric">Electric</option>
        </select>
      </div>

      <div className="form__group">
        <label>Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div className="form__group">
        <label>End Date</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn--primary form__submit">
        Find Car
      </button>
    </form>
  );
};

export default FindCarForm;
