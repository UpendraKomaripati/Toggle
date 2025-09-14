import React, { useState } from "react";

const Project2 = () => {
  const [isDark, setIsDark] = useState(true);

  // const toggleTheme = () => {
  //   setIsDark(!isDark);
  // };

  return (
    <div className={`border-2 w-64 ${isDark?"bg-blue-300":"bg-red-300"}`}>
      <button
        onClick={() => setIsDark(!isDark)}
        className={`w-16 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${
          isDark ? "bg-blue-600" : "bg-gray-200"
        }`}
      >
        <div
          className={`w-6 h-6 rounded-full bg-white transform transition-transform duration-300 ${
            isDark ? "translate-x-8" : "translate-x-0"
          }`}
        />
      </button>
      <div className="card">
        <img src="https://m.media-amazon.com/images/I/41YicKPyCHL.jpg" />
        <h3>
          KISAH Men's Kurta Sherwani Churidar Set Indo-Western, Black Jacquard,
          Woven Design Long Sleeves Regular Fit Mandarin Collar
        </h3>
        <div className="price">₹4,995</div>
        <button className="btn">Add to cart</button>
      </div>
    </div>
  );
};

export default Project2;
