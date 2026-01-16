import React from "react";
import Helmet from "../components/Helmet/Helmet";

const NotFound = () => {
  return (
    <Helmet title="404 Not Found">
      <section className="section section--center">
        <div className="container">
          <h1>404</h1>
          <p>The page you are looking for doesn’t exist.</p>
        </div>
      </section>
    </Helmet>
  );
};

export default NotFound;
