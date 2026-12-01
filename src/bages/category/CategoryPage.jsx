import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CategoryLoading from "../../componant/loading/CategoryLoading";
import CategoryProducts from "./CategoryProducts";

const CategoryPage = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    fetch(`https://dummyjson.com/products/category/${slug}`)
      .then((res) => res.json())
      .then((data) => setCategory(data))
      .catch((err) => console.log(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <CategoryLoading />;
  }
   console.log(category)
  return (
    <CategoryProducts
      title={slug ? slug.replace(/-/g, " ") : ""}
      data={category?.products || []}
    />
  );
};

export default CategoryPage;
