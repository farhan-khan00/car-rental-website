import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import slider1 from "../../assets/all-images/slider-img/slider-1.jpg";
import slider2 from "../../assets/all-images/slider-img/slider-2.jpg";
import slider3 from "../../assets/all-images/slider-img/slider-3.jpg";

const slides = [
  {
    id: 1,
    title: "Drive Your Dream Car Today",
    subtitle: "Premium & budget cars at unbeatable prices.",
    image: slider1,
  },
  {
    id: 2,
    title: "Self-Drive Rentals Made Easy",
    subtitle: "Book in minutes, drive anywhere with comfort.",
    image: slider2,
  },
  {
    id: 3,
    title: "Plan Your Next Road Trip",
    subtitle: "Safe, reliable and fully sanitized cars.",
    image: slider3,
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const current = slides[activeIndex];

  return (
    <section className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <p className="hero__tag">Self-drive car rentals</p>
          <h1>{current.title}</h1>
          <p className="hero__subtitle">{current.subtitle}</p>

          <div className="hero__actions">
            <Link to="/cars" className="btn btn--primary">
              Book a car
            </Link>
            <Link to="/about" className="btn btn--ghost">
              Learn more
            </Link>
          </div>
        </div>

        <div className="hero__image">
          <img src={current.image} alt="Car rental" />
          <div className="hero__slide-indicators">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                className={
                  index === activeIndex
                    ? "hero__dot hero__dot--active"
                    : "hero__dot"
                }
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
