import React from "react";
import Category from "./category/Category";
import Price from "./price/Price";
import Color from "./color/Color";
import "./Sidebar.css";

const Sidebar = ({ handleChange }) => {
  return (
    <nav className="w-56 bg-white border-r border-gray-200 flex flex-col items-center px-6 py-8 overflow-y-auto sticky top-0 h-screen">
      {/* Logo */}
      <div className="mb-12 w-full text-center">
        <h1 className="text-4xl">🛒</h1>
      </div>

      {/* Filters */}
      <div className="w-full space-y-8">
        <Category handleChange={handleChange} />
        <Price handleChange={handleChange} />
        <Color handleChange={handleChange} />
      </div>
    </nav>
  );
};

export default Sidebar;
