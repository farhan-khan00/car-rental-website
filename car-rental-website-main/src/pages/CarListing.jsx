import React, { useMemo, useState } from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import FindCarForm from "../components/UI/FindCarForm";
import CarItem from "../components/UI/CarItem";
import carData from "../assets/data/carData";

const CarListing = () => {
  const [filter, setFilter] = useState("all");

  const handleSearch = ({ carType }) => {
    setFilter(carType || "all");
  };

  const filteredCars = useMemo(() => {
    if (filter === "all") return carData;
    return carData.filter((car) => car.type === filter);
  }, [filter]);

  return (
    <Helmet title="Cars">
      <CommonSection title="Choose Your Car" />

      <section className="section">
        <div className="container section__grid section__grid--sidebar">
          <div>
            <FindCarForm onSearch={handleSearch} />
          </div>

          <div>
            <div className="section__header-row">
              <h2 className="section__title">Available cars</h2>
              <p className="section__subtitle">
                Showing {filteredCars.length} cars
              </p>
            </div>

            <div className="grid grid--3">
              {filteredCars.map((car) => (
                <CarItem car={car} key={car.id} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Helmet>
  );
};

export default CarListing;
