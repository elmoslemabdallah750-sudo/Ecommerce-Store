import React, { useEffect, useState } from "react";
import CategoryLoading from "../../componant/loading/CategoryLoading";
import CategoryProducts from "../category/CategoryProducts";

const Accessories = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    Promise.all([
      fetch("https://dummyjson.com/products/category/mobile-accessories").then((r) => r.json()),
      fetch("https://dummyjson.com/products/category/sports-accessories").then((r) => r.json()),
    ])
      .then(([mobileData, sportsData]) => {
        setProducts([
          ...(mobileData.products || []),
          ...(sportsData.products || []),
        ]);
      })
      .catch((err) => console.log(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <CategoryLoading />;
  }

  return <CategoryProducts title="Accessories" data={products} />;
};

export default Accessories;
