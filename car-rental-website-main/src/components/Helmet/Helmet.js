import React, { useEffect } from "react";

const Helmet = ({ title, children }) => {
  useEffect(() => {
    document.title = title ? `${title} | Car Rental` : "Car Rental";
  }, [title]);

  return <>{children}</>;
};

export default Helmet;
