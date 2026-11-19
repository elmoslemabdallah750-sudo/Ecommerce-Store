
import { IoStar } from "react-icons/io5";
import { IoStarHalf } from "react-icons/io5";
import './slidProdct.css'
import { FaRegHeart } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { RiShareForwardFill } from "react-icons/ri";
import { Link } from "react-router-dom";
export default function SlidProdect({data}) {
  
  return (
    <div className='producted'>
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
         <div className='icon-card'>
            < FaRegHeart className='icon'/>
            < TiShoppingCart className='icon'/>
            <RiShareForwardFill className='icon'/>
         </div>
         </Link>
    </div>
  )
}
