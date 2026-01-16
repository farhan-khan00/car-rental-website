import React from "react";
import { useParams } from "react-router-dom";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import blogData from "../assets/data/blogData";

const BlogDetails = () => {
  const { id } = useParams();
  const post = blogData.find((item) => item.id === id);

  if (!post) {
    return (
      <Helmet title="Post Not Found">
        <CommonSection title="Post Not Found" />
        <section className="section">
          <div className="container">
            <p>We couldn’t find this blog post.</p>
          </div>
        </section>
      </Helmet>
    );
  }

  return (
    <Helmet title={post.title}>
      <CommonSection title={post.title} />
      <section className="section">
        <div className="container blog-details">
          <img src={post.imgUrl} alt={post.title} className="blog-details__img" />
          <p className="blog__meta">
            {post.author} •{" "}
            {new Date(post.date).toLocaleDateString("en-IN")}
          </p>
          <p className="blog-details__content">{post.content}</p>
        </div>
      </section>
    </Helmet>
  );
};

export default BlogDetails;
