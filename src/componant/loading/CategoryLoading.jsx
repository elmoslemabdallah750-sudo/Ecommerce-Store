import React from "react";
import "./skeleton.css";

const CategoryLoading = () => {
  const skeletonCards = Array.from({ length: 10 }, (_, index) => index);

  return (
    <div className="category-skeleton">
      <div className="skeleton-section-header">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-subtitle"></div>
      </div>

      <div className="skeleton-cards-grid">
        {skeletonCards.map((card) => (
          <div key={card} className="skeleton-card">
            <div className="skeleton skeleton-card-img"></div>
            <div className="skeleton skeleton-card-title"></div>
            <div className="skeleton skeleton-card-stars"></div>
            <div className="skeleton skeleton-card-price"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryLoading;
