import React from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import BlogList from "../components/UI/BlogList";

const Blog = () => {
  return (
    <Helmet title="Blog">
      <CommonSection title="Blog & Guides" />
      <BlogList />
    </Helmet>
  );
};

export default Blog;
