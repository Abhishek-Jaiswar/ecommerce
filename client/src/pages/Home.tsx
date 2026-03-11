import React from "react";

const Home = () => {
  return (
    <div className="flex flex-col items-center mt-20 mb-20">
      <h1 className="md:text-6xl text-4xl font-bold text-center text-neutral-800">
        Welcome to Ecomm.
      </h1>
      <p className="text-center mt-4 text-neutral-600 text-sm">
        Your one-stop shop for all your e-commerce needs.
      </p>

      <div className="flex justify-center mt-6">
        <button className="px-3 py-1.5 bg-neutral-700 text-white rounded-md hover:bg-blue-600 transition-colors duration-200 text-sm">
          Shop Now
        </button>
        <button className="px-3 py-1.5 border border-neutral-800 rounded-md hover:bg-neutral-600 transition-colors duration-200 ml-2 text-sm">
          Browse Products
        </button>
      </div>
    </div>
  );
};

export default Home;
