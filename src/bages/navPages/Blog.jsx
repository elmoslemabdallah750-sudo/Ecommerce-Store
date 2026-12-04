import React from "react";
import "./navpages.css";

const posts = [
  {
    id: 1,
    tag: "Tech Guide",
    title: "Top Smartphones to Watch This Year",
    desc: "Compare camera quality, battery life, and performance before choosing your next phone.",
    date: "November 2026",
  },
  {
    id: 2,
    tag: "Buying Tips",
    title: "How to Pick the Right Laptop for Work & Study",
    desc: "Everything you need to know about processors, RAM, and screen size for daily productivity.",
    date: "November 2026",
  },
  {
    id: 3,
    tag: "Accessories",
    title: "Essential Accessories Every Setup Needs",
    desc: "Upgrade your daily workflow with smart watches, chargers, and protective gear.",
    date: "October 2026",
  },
];

const Blog = () => {
  return (
    <div className="nav-page-container">
      <div className="nav-page-header">
        <h2>Our Blog</h2>
        <p>Latest news, buying guides, and product reviews.</p>
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <span className="blog-tag">{post.tag}</span>
            <h3>{post.title}</h3>
            <p>{post.desc}</p>
            <span className="blog-date">{post.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
