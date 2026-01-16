import React, { useState } from "react";

const BookingForm = ({ defaultCarName }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pickupLocation: "",
    dropLocation: "",
    startDate: "",
    endDate: "",
    carName: defaultCarName || "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    alert(
      `Booking request submitted!\n\nName: ${form.name}\nCar: ${
        form.carName || "Any"
      }\nDates: ${form.startDate} to ${form.endDate}`
    );
    setForm((prev) => ({
      ...prev,
      name: "",
      phone: "",
      email: "",
      pickupLocation: "",
      dropLocation: "",
      startDate: "",
      endDate: "",
    }));
  };

  return (
    <form className="card form" onSubmit={submitHandler}>
      <h3 className="form__title">Booking Details</h3>

      <div className="form__group">
        <label>Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter full name"
          value={form.name}
          onChange={changeHandler}
          required
        />
      </div>

      <div className="form__group">
        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter phone number"
          value={form.phone}
          onChange={changeHandler}
          required
        />
      </div>

      <div className="form__group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={changeHandler}
        />
      </div>

      <div className="form__group">
        <label>Car Name (optional)</label>
        <input
          type="text"
          name="carName"
          placeholder="Eg. Tesla Model S"
          value={form.carName}
          onChange={changeHandler}
        />
      </div>

      <div className="form__group">
        <label>Pickup Location</label>
        <input
          type="text"
          name="pickupLocation"
          placeholder="City / Area"
          value={form.pickupLocation}
          onChange={changeHandler}
        />
      </div>

      <div className="form__group">
        <label>Drop Location</label>
        <input
          type="text"
          name="dropLocation"
          placeholder="City / Area"
          value={form.dropLocation}
          onChange={changeHandler}
        />
      </div>

      <div className="form__row">
        <div className="form__group">
          <label>Start Date</label>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="form__group">
          <label>End Date</label>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={changeHandler}
            required
          />
        </div>
      </div>

      <button type="submit" className="btn btn--primary form__submit">
        Submit Booking Request
      </button>
    </form>
  );
};

export default BookingForm;
