import React from "react";
import "./skeleton.css";

const ProductDetailsLoading = () => {
  const thumbs = [1, 2, 3, 4];
  const relatedCards = [1, 2, 3, 4, 5];

  return (
    <div className="product-details-skeleton">
      {/* 1. المنتج الرئيسي */}
      <div className="skeleton-main-product">
        {/* صورة المنتج الكبيرة */}
        <div className="skeleton skeleton-main-img"></div>

        {/* تفاصيل المنتج على اليمين */}
        <div className="skeleton-main-content">
          <div className="skeleton skeleton-detail-title"></div>
          <div className="skeleton skeleton-detail-stars"></div>
          <div className="skeleton skeleton-detail-price"></div>
          <div className="skeleton skeleton-detail-line"></div>
          <div className="skeleton skeleton-detail-line" style={{ width: "50%" }}></div>
          <div className="skeleton skeleton-detail-desc"></div>
          <div className="skeleton skeleton-detail-stock"></div>
          
          <div className="skeleton-detail-btns">
            <div className="skeleton skeleton-detail-btn"></div>
            <div className="skeleton skeleton-circle-btn"></div>
            <div className="skeleton skeleton-circle-btn"></div>
          </div>
        </div>
      </div>

      {/* 2. معرض الصور المصغرة */}
      <div className="skeleton-thumbnails">
        {thumbs.map((thumb) => (
          <div key={thumb} className="skeleton skeleton-thumb"></div>
        ))}
      </div>

      {/* 3. سلايدر المنتجات المشابهة في الأسفل */}
      <div style={{ marginTop: "30px" }}>
        <div className="skeleton-section-header">
          <div className="skeleton skeleton-title"></div>
        </div>
        <div className="skeleton-cards-row">
          {relatedCards.map((card) => (
            <div key={card} className="skeleton-card">
              <div className="skeleton skeleton-card-img"></div>
              <div className="skeleton skeleton-card-title"></div>
              <div className="skeleton skeleton-card-stars"></div>
              <div className="skeleton skeleton-card-price"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsLoading;
