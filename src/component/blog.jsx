import React from "react";
import "./css/blog.css";

function Blog() {
  const blogs = [
    {
      title: "ChatGPT",
      description: "An AI assistant for conversations, coding help, and learning.",
      img: "/images/chatgpt.png",
    },
    {
      title: "MidJourney",
      description: "AI image generation tool for creating stunning visuals.",
      img: "/images/midjourney.png",
    },
    {
      title: "GitHub Copilot",
      description: "Your AI coding partner inside VS Code and other editors.",
      img: "/images/copilot.png",
    },
    {
      title: "Notion AI",
      description: "Boost productivity with AI-powered writing and organization.",
      img: "/images/notion.png",
    },
  ];

  return (
    <section className="blogs">
      <h2>Latest AI Tools</h2>
      <div className="blog-cards">
        {blogs.map((blog, index) => (
          <div key={index} className="card">
            <img src={blog.img} alt={blog.title} className="card-img" />
            <h3>{blog.title}</h3>
            <p>{blog.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;