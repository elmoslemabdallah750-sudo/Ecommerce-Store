import React from "react";
import "../../componant/slidBroduct/slidProdct.css";
import "./categorypage.css";
import SlidProdect from "../../componant/slidBroduct/SlidProdect";

const CategoryProducts = ({ title, data = [] }) => {
  return (
    <div className="produt-page">
      <div className="TopProduct">
        <h2>{title}: {data.length}</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione,
          libero?
        </p>
      </div>

      {data.length === 0 ? (
        <p className="category-empty">No products found in this category.</p>
      ) : (
        <div className="category-products-grid">
          {data.map((item) => (
            <div className="category-product-item" key={item.id}>
              <SlidProdect data={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;
