
import { IoStar } from "react-icons/io5";
import { IoStarHalf } from "react-icons/io5";
import './slidProdct.css'
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { RiShareForwardFill } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Contexted } from "../../context/context";
import toast from "react-hot-toast";
export default function SlidProdect({data}) {
  const navigate=useNavigate()
  const { addCart, handlAddCart, favorites, toggleFavorite } = useContext(Contexted);
  const cartActive = addCart.some((item) => item.id === data.id);
  const favActive = favorites.some((item) => item.id === data.id);

  const handleFavorite = () => {
    toggleFavorite(data);
    if (favActive) {
      toast("Removed from favorites");
    } else {
      toast.success("Added to favorites");
    }
  };
  // const cartActive=addCart.some((item)=>item.id === data.id)
  const handlbutton=()=>{
    if (cartActive) return;
    handlAddCart(data);
    toast.success(
      <div className="my-soast">
        <img src={data.thumbnail} className="imgToast"/>
        <div className="toast-content">
          <p className="title"><strong>{data.title}</strong></p>
          <span>add to cart</span>
          <div >
            <button className="ptn" onClick={()=>{navigate("/Cart")}}>View cart</button>
          </div>
        </div>
      </div>
      ,{duration:3500}
    )
  }
  return (
    <div className='producted'>
      <span className={`maseg ${cartActive?'messageActive':''}`}>Succesfull Add</span>
      <Link className="link" to={`/products/${data.id}`}>
      <div className='img-product'>
        <img src={data.thumbnail}/>
      </div>
      
        <h4 title={data.title}>{data.title}</h4>
        <div className='evaluation'>
            <IoStar/>
            <IoStar/>
            <IoStar/>
            <IoStar/>
            <IoStarHalf/>
        </div>
        <p>${data.price} <span>${data.discountPercentage}</span></p>
        </Link>
         <div className='icon-card'>
            {favActive ? (
              <FaHeart onClick={handleFavorite} className="icon favActiv" />
            ) : (
              <FaRegHeart onClick={handleFavorite} className="icon" />
            )}
            < TiShoppingCart onClick={handlbutton} className={`icon ${cartActive ? "addcartActiv" : ""}`}/>
            <RiShareForwardFill className='icon'/>
         </div>
         
    </div>
  )
}
