import React from "react";
import "./skeleton.css";

const HomeLoading = () => {
  // نعرض قسمين كنموذج تحميل أثناء جلب المنتجات
  const skeletonSections = [1, 2];
  const skeletonCards = [1, 2, 3, 4, 5];

  return (
    <div className="home-skeleton">
      {skeletonSections.map((section) => (
        <div key={section} className="skeleton-section">
          {/* عنوان ووصف القسم */}
          <div className="skeleton-section-header">
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-subtitle"></div>
          </div>

          {/* صف بطاقات المنتجات */}
          <div className="skeleton-cards-row">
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
      ))}
    </div>
  );
};

export default HomeLoading;
