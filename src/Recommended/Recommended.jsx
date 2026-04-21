import React from "react";

const Recommended = ({ handleClick }) => {
  const brands = ["All Products", "Nike", "Adidas", "Puma", "Vans"];

  return (
    <div className="px-6 py-6 p-10 border-b border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recommended</h2>
      <div className="flex flex-wrap gap-3">
        {brands.map((brand) => (
          <button
            key={brand}
            value={brand}
            onClick={handleClick}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:border-amber-500 hover:text-amber-600 hover:bg-amber-50 transition duration-200"
          >
            {brand}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Recommended;
