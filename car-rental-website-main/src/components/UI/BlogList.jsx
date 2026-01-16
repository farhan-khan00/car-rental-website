import React from "react";
import { Link } from "react-router-dom";
import blogData from "../../assets/data/blogData";

const BlogList = ({ limit }) => {
  const posts = limit ? blogData.slice(0, limit) : blogData;

  return (
    <section className="section section--light">
      <div className="container">
        <h2 className="section__title">Latest from our blog</h2>
        <p className="section__subtitle">
          Tips and guides to make your trips smarter and more enjoyable.
        </p>

        <div className="grid grid--3">
          {posts.map((post) => (
            <article key={post.id} className="card card--blog">
              <div className="card__image">
                <img src={post.imgUrl} alt={post.title} />
              </div>
              <div className="card__body">
                <p className="blog__meta">
                  {post.author} •{" "}
                  {new Date(post.date).toLocaleDateString("en-IN")}
                </p>
                <h3 className="blog__title">{post.title}</h3>
                <p className="card__muted">{post.shortDesc}</p>

                <Link
                  to={`/blog/${post.id}`}
                  className="btn btn--text blog__readmore"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
