import React from "react";
import ava1 from "../../assets/all-images/ava-1.jpg";
import ava2 from "../../assets/all-images/ava-2.jpg";
import ava3 from "../../assets/all-images/ava-3.jpg";

const testimonials = [
  {
    id: 1,
    name: "Suman Mishra",
    imgUrl: ava1,
    message:
      "The whole booking process was super smooth. The car was clean and in excellent condition.",
  },
  {
    id: 2,
    name: "Rohit Sharma",
    imgUrl: ava2,
    message:
      "Best self-drive rental experience so far. Transparent pricing and very supportive team.",
  },
  {
    id: 3,
    name: "Anjali Gupta",
    imgUrl: ava3,
    message:
      "Booked an SUV for a family trip to the hills. Great mileage and no issues at all.",
  },
];

const Testimonial = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section__title">What our customers say</h2>
        <p className="section__subtitle">
          Thousands of happy customers trust us for their trips.
        </p>

        <div className="grid grid--3">
          {testimonials.map((item) => (
            <div key={item.id} className="card card--testimonial">
              <div className="card__image card__image--round-small">
                <img src={item.imgUrl} alt={item.name} />
              </div>
              <div className="card__body">
                <p className="card__muted">“{item.message}”</p>
                <p className="testimonial__name">— {item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
