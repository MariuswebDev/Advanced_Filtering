import React from "react";
import { AiOutlineShoppingCart, AiOutlineUserAdd } from "react-icons/ai";
import { FiHeart } from "react-icons/fi";

const Nav = ({ query, handleInputChange }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Search Input */}
      <div className="flex-1 mr-8">
        <input
          type="text"
          placeholder="Enter your search shoes."
          value={query}
          onChange={handleInputChange}
          className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm focus:outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition"
        />
      </div>

      {/* Icons */}
      <div className="flex items-center gap-6">
        <a
          href="#"
          className="text-gray-600 hover:text-amber-600 transition transform hover:scale-110"
        >
          <FiHeart size={20} />
        </a>
        <a
          href="#"
          className="text-gray-600 hover:text-amber-600 transition transform hover:scale-110"
        >
          <AiOutlineShoppingCart size={20} />
        </a>
        <a
          href="#"
          className="text-gray-600 hover:text-amber-600 transition transform hover:scale-110"
        >
          <AiOutlineUserAdd size={20} />
        </a>
      </div>
    </nav>
  );
};

export default Nav;
