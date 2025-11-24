import React from "react";

import blog_1 from "../assets/blog_1.jpg"; // <-- update path
import blog_2 from "../assets/blog_2.jpg"
import blog_3 from "../assets/blog_3.jpg"
import blog_4 from "../assets/blog_4.jpg"
import blog_5 from "../assets/blog_5.jpg"
import blog_7 from "../assets/blog_7.jpeg"
import profile_icon from "../assets/profile_icon.jpeg"; // <-- update path

export const blog_data = [
  {
    id: 1,
    title: "The Power of Morning Routines",
    description: "Discover how creating a simple morning routine can boost productivity, reduce stress, and set a positive tone for your entire day.",
    image: blog_1,
    date: Date.now(),
    category: "Lifestyle",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 2,
    title: "Why Writing Daily Improves Creativity",
    description: "A short daily writing habit can unlock your creativity, sharpen your thinking, and help you generate new ideas consistently.",
    image: blog_2,
    date: Date.now(),
    category: "Lifestyle",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 3,
    title: "Understanding React Components",
    description: "Learn how React components work, why they make development easier, and how to structure them for scalability.",
    image: blog_3,
    date: Date.now(),
    category: "Technology",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 4,
    title: "5 Lessons From Building a Startup",
    description: "From idea validation to team building, these key lessons will help you avoid common pitfalls when starting your own venture.",
    image: blog_4,
    date: Date.now(),
    category: "StartUp",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 5,
    title: "The Science of Healthy Eating",
    description: "Explore the basics of balanced nutrition and how small changes in your diet can lead to long-term health benefits.",
    image: blog_5,
    date: Date.now(),
    category: "Lifestyle",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 6,
    title: "Top 10 JavaScript Tips for Beginners",
    description: "Boost your coding skills with these essential JavaScript tips that every beginner should know.",
    image: blog_1,
    date: Date.now(),
    category: "Technology",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 7,
    title: "Overcoming Fear of Failure in Startups",
    description: "Failure is part of the startup journey. Learn how to embrace it, learn from it, and keep moving forward.",
    image: blog_7,
    date: Date.now(),
    category: "StartUp",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 8,
    title: "The Benefits of Daily Meditation",
    description: "Meditation can reduce stress, increase focus, and improve emotional well-being. Here’s how to get started.",
    image: blog_1,
    date: Date.now(),
    category: "Lifestyle",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 9,
    title: "How to Use Git Effectively",
    description: "Version control is vital for developers. Learn the basics of Git commands and how to collaborate on projects.",
    image: blog_1,
    date: Date.now(),
    category: "Technology",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 10,
    title: "Funding Options for New Startups",
    description: "From bootstrapping to venture capital, explore different ways to fund your startup idea.",
    image: blog_1,
    date: Date.now(),
    category: "StartUp",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 11,
    title: "Simple Habits for Better Sleep",
    description: "Quality sleep improves memory, mood, and overall health. Learn practical tips for sleeping better every night.",
    image: blog_1,
    date: Date.now(),
    category: "Lifestyle",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 12,
    title: "Exploring AI in Everyday Life",
    description: "Artificial Intelligence is not just for tech companies — it’s shaping healthcare, finance, and even entertainment.",
    image: blog_1,
    date: Date.now(),
    category: "Technology",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 13,
    title: "Building the Right Startup Team",
    description: "Your team can make or break your startup. Learn how to find co-founders and employees who align with your vision.",
    image: blog_1,
    date: Date.now(),
    category: "StartUp",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 14,
    title: "The Joy of Minimalist Living",
    description: "Minimalism is more than decluttering. It’s a lifestyle focused on freedom, clarity, and intentional living.",
    image: blog_1,
    date: Date.now(),
    category: "Lifestyle",
    author: "Tawanda",
    author_img: profile_icon,
  },
  {
    id: 15,
    title: "Mastering React Hooks",
    description: "Hooks simplify state management in React. Learn how to use useState, useEffect, and custom hooks effectively.",
    image: blog_1,
    date: Date.now(),
    category: "Technology",
    author: "Tawanda",
    author_img: profile_icon,
  },

  {
    id: 16,
    title: "Mastering Shona",
    description: "Kudzidza rurima rwaMai Kwakanakirei. Pano pachatsnangurwa zvazvakanikira and uye kuti uve nyanzvi ungaitasei utaure shona yakatsetseka zvomwisa mvura somutakura.",
    image: blog_1,
    date: Date.now(),
    category: "Technology",
    author: "Tawanda",
    author_img: profile_icon,
  },
 
];

const BloggerData = () => {
  return (
    <div>
      {blog_data.map((blog) => (
        <div key={blog.id}>
          {/* Blog Image */}
          <img src={blog.image} alt={blog.title} />

          {/* Blog Content */}
          <div>
            <span>{blog.category}</span>
            <h2>{blog.title}</h2>
            <p>{blog.description}</p>

            {/* Author Section */}
            <div>
              <img
                src={blog.author_img}
                alt={blog.author}
                
              />
              <p>{blog.author}</p>
              <span>
                {new Date(blog.date).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BloggerData;
