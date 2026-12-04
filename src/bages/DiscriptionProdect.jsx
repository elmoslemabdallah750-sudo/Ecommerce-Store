import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import { CiHeart } from "react-icons/ci";
import "./descriptProduct.css";
import { FaShare } from "react-icons/fa";
import { IoIosStar } from "react-icons/io";
import { IoIosStarHalf } from "react-icons/io";
import Product from "../componant/slidBroduct/Product";
import ProductDetailsLoading from "../componant/loading/ProductDetailsLoading";
import { Contexted } from "../context/context";
import toast from "react-hot-toast";
import FramerMotion from "../componant/FramerMotion";

const DiscriptionProdect = () => {
  const { id } = useParams();
  const { addCart, handlAddCart, favorites, toggleFavorite } = useContext(Contexted);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(null);
  const [categoryloading, setCategoryloading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await result.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!product?.category) return;

    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setCategory(data.products);
        setCategoryloading(false);
      })
      .catch((error) => {
        console.log(error);
        setCategoryloading(false);
      });
  }, [product]);
  if (loading) {
    return <ProductDetailsLoading />;
  }
  if (product === null) {
    return <p>product not found</p>;
  }
  const cartActive = addCart.some((item) => item.id === product.id);
  const favActive = favorites.some((item) => item.id === product.id);
  const handleFavorite = () => {
    toggleFavorite(product);
    if (favActive) {
      toast("Removed from favorites");
    } else {
      toast.success("Added to favorites");
    }
  };
  const handladdcart = () => {
    if (cartActive) return;
    handlAddCart(product);
    toast.success(
      <div className="my-soast">
        <img src={product.images[0]} className="imgToast" />
        <div className="toast-content">
          <p className="title">
            <strong>{product.title}</strong>
          </p>
          <span>add to cart</span>
          <div>
            <button
              className="ptn"
              onClick={() => {
                navigate("/Cart");
              }}
            >
              View cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 },
    );
  };
  return (
    <FramerMotion>
      <div className="containers">
        <div className="product-main">
          <div className="img-product">
            <img id="img-main" src={product.thumbnail} />
          </div>
          <div className="content">
            <h2>{product.title}</h2>
            <div className="icone-star">
              <IoIosStar />
              <IoIosStar />
              <IoIosStar />
              <IoIosStar />
              <IoIosStarHalf />
            </div>
            <p className="salary">
              ${product.price} <span>${product.discountPercentage}</span>
            </p>
            <p>
              Availability: <span>{product.availabilityStatus}</span>
            </p>
            <p>
              Brand:<span>{product.brand}</span>{" "}
            </p>
            <p className="direction">{product.description}</p>
            <h4>{`Hurry UP! Only ${product.stock} Products ieft in stock`}</h4>
            <button
              className="ptn"
              onClick={handladdcart}
              disabled={cartActive}
              style={
                cartActive ? { opacity: 0.7, cursor: "not-allowed" } : undefined
              }
            >
              {cartActive ? "Added to Cart" : "Add to Cart"} <TiShoppingCart />
            </button>
            <button
              className="icon"
              onClick={handleFavorite}
              style={
                favActive
                  ? { backgroundColor: "#ff4d6d", color: "#fff" }
                  : undefined
              }
            >
              <CiHeart />
            </button>
            <button className="icon">
              <FaShare />
            </button>
          </div>
        </div>
        <div className="img-products">
          {product.images.map((img) => (
            <img
              src={img}
              key={img}
              alt={img.title}
              onClick={() => {
                document.getElementById("img-main").src = img;
              }}
            />
          ))}
        </div>

        {categoryloading ? (
          <p>Loading related products.....</p>
        ) : (
          <Product title={product.category} data={category} />
        )}
      </div>
    </FramerMotion>
  );
};

export default DiscriptionProdect;
