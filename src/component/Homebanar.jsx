import React from "react";

const Homebanar = () => {
  return (
    <div className="w-[85%] mx-auto">
      <div className="hero bg-base-200 rounded-2xl px-10 py-12">
        
        <div className="hero-content flex-col lg:flex-row-reverse justify-between gap-10 w-full">
          
          <img
            src="/assets/hero_img.jpg"
            className="max-w-sm rounded-lg shadow-xl"
            alt="Books"
          />

          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-semibold leading-tight">
              Books to freshen up <br /> your bookshelf
            </h1>

            <button className="btn bg-[#23BE0A] text-white px-6 hover:bg-green-600">
              View The List
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Homebanar;