import React from "react";
import ava1 from "../../assets/all-images/ava-1.jpg";
import ava2 from "../../assets/all-images/ava-2.jpg";
import ava3 from "../../assets/all-images/ava-3.jpg";
import ava4 from "../../assets/all-images/ava-4.jpg";

const members = [
  { id: 1, name: "Ravi Kumar", role: "Founder & CEO", imgUrl: ava1 },
  { id: 2, name: "Priya Sharma", role: "Operations Head", imgUrl: ava2 },
  { id: 3, name: "Amit Verma", role: "Customer Success", imgUrl: ava3 },
  { id: 4, name: "Neha Singh", role: "Marketing Lead", imgUrl: ava4 },
];

const OurMembers = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section__title">Our Team</h2>
        <p className="section__subtitle">
          The people who work hard to make your trips smooth and memorable.
        </p>
        <div className="grid grid--4">
          {members.map((member) => (
            <div key={member.id} className="card card--member">
              <div className="card__image card__image--round">
                <img src={member.imgUrl} alt={member.name} />
              </div>
              <div className="card__body">
                <h3>{member.name}</h3>
                <p className="card__muted">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMembers;
