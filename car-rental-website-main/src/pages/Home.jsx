import React from "react";
import Helmet from "../components/Helmet/Helmet";
import HeroSlider from "../components/UI/HeroSlider";
import AboutSection from "../components/UI/AboutSection";
import ServicesList from "../components/UI/ServicesList";
import BecomeDriverSection from "../components/UI/BecomeDriverSection";
import Testimonial from "../components/UI/Testimonial";
import BlogList from "../components/UI/BlogList";
import PaymentMethod from "../components/UI/PaymentMethod";

const Home = () => {
  return (
    <Helmet title="Home">
      <HeroSlider />
      <AboutSection />
      <ServicesList />
      <BecomeDriverSection />
      <Testimonial />
      <PaymentMethod />
      <BlogList limit={3} />
    </Helmet>
  );
};

export default Home;
