import React from "react";
import serviceData from "../../assets/data/serviceData";

const ServicesList = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section__title">Our Services</h2>
        <p className="section__subtitle">
          We cover all your travel needs with flexible plans and reliable
          support.
        </p>

        <div className="grid grid--4">
          {serviceData.map((item) => (
            <div key={item.id} className="card card--service">
              <div className="service__icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
