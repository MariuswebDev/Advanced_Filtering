import React, { useState } from "react";
import Recommended from "./Recommended/Recommended";
import Nav from "./Navigation/Nav";
import "./index.css";
import Products from "./products/Products";
import Sidebar from "./sidebar/Sidebar";
import products from "./db/data";
import Card from "./components/Card";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Input Filter
  const [query, setQuery] = useState("");

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  // ------------- Radio Filter --------------
  const handleChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // ----------------- Button Filter --------------
  const handleClick = (event) => {
    setSelectedCategory(event.target.value);
  };

  const filteredItems = products.filter(
    (product) =>
      product.title.toLowerCase().indexOf(query.toLowerCase()) !== -1,
  );

  const filteredData = (products, selected, query) => {
    let filteredProducts = products;

    // Filtering input items
    if (query) {
      filteredProducts = filteredItems;
    }

    // Selected Filter
    if (selected) {
      filteredProducts = filteredProducts.filter(
        ({ category, color, company, newPrice, title }) =>
          category === selected ||
          color === selected ||
          company === selected ||
          newPrice === selected ||
          title === selected,
      );
    }

    return filteredProducts;
  };

  const result = filteredData(products, selectedCategory, query);

  return (
    <div className="wrapper">
      <Sidebar handleChange={handleChange} handleClick={handleClick} />
      <div className="second">
        <Nav query={query} handleInputChange={handleInputChange} />
        <Recommended handleClick={handleClick} />
        <Products result={result} />
      </div>
    </div>
  );
};

export default App;
