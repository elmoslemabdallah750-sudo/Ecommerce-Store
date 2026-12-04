import Product from "../componant/slidBroduct/Product";
import MySlider from "../componant/Swiper";
import HomeLoading from "../componant/loading/HomeLoading";
import Footer from "../componant/footer/Footer";
import { useState, useEffect } from "react";
import FramerMotion from "../componant/FramerMotion";

const productName = [
  "smartphones",
  "laptops",
  "mens-watches",
  "sports-accessories",
  "tablets",
  "sunglasses",
];
const Home = () => {
  const [products, setProducts] = useState({});
  const [fetchLoading, setfetchLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const rel = await Promise.all(
          productName.map(async (item) => {
            const result = await fetch(
              `https://dummyjson.com/products/category/${item}`,
            );
            const data = await result.json();
            return [item, data.products];
          }),
        );

        setProducts(Object.fromEntries(rel));
      } catch (error) {
        console.log("error", error);
      } finally {
        setfetchLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <FramerMotion>
      <div>
        <MySlider />
        {fetchLoading ? (
          <HomeLoading />
        ) : (
          productName.map((product) => (
            <Product
              key={product}
              title={product.replace("-", "  ")}
              data={products[product]}
            />
          ))
        )}
        <Footer />
      </div>
    </FramerMotion>
  );
};

export default Home;
