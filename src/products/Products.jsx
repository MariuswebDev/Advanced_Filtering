import React from "react";
import Card from "../components/Card";
import "./Products.css";
const Products = ({ result }) => {
  return (
    <section className="flex-1 px-10 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max">
        {result.map(
          ({ img, title, star, reviews, prevPrice, newPrice }, index) => (
            <Card
              className="card-img"
              key={index}
              img={img}
              title={title}
              star={star}
              reviews={reviews}
              prevPrice={prevPrice}
              newPrice={newPrice}
            />
          ),
        )}
      </div>
    </section>
  );
};

export default Products;
