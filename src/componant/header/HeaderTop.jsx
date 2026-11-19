import {Link} from 'react-router-dom'
import Logo from '../../../img/logo.svg'
import { IoSearch } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { TiShoppingCart } from "react-icons/ti";
import './headertop.css'

const HeaderTop = () => {
  return (
    <div className='top-header'>
      <div className='container'>
      <Link to="/"><img className='logo' src={Logo} /></Link>
      <form>
        <input type='text' placeholder='sereach on thebrodect' />
        <button type='submit'><IoSearch/></button>
      </form>
      <div className='icons'>
        <div className='icon'>
          <CiHeart className='smp'/>
          <span>0</span>
        </div>
        <div className='icon'>
          <TiShoppingCart className='smp'/>
          <span>0</span>
        </div>
      </div>
      </div>
    </div>
  )
}

export default HeaderTop
