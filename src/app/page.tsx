"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Website 🌸</h1>
      <img
        src="/img.jpg"
        alt="img.jpg"
        className="mx-auto rounded-2xl shadow-lg w-80 h-60 object-cover"
      />
      <p className="mt-4 text-lg">This is the home page built with Next.js 15.</p>
    </div>
  );
};

export default HomePage;
