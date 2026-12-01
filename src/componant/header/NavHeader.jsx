import "./navheader.css";
import { MdMenu } from "react-icons/md";
import { useEffect, useState } from "react";
import { Link ,useLocation} from "react-router-dom";
import { MdKeyboardArrowDown } from "react-icons/md";
import { GoSignOut } from "react-icons/go";
import { FaUserPlus } from "react-icons/fa";
const navLink=[
  { title:'Home',link:'/'},
  { title:'About',link:'/about'},
  { title:'Accesso',link:'/accesso'},
  { title:'Blog',link:'/blog'},
  { title:'Contect',link:'/contect'},
  
]

const NavHeader = () => {
  const [categoryAPI, setCategoryAPI] = useState([]);
  const location=useLocation()
  const [openCategory, setOpenCategory] = useState(false);
  useEffect(()=>{
    setOpenCategory(false)
  },[location])
  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then((res) => res.json())
      .then((data) => setCategoryAPI(data));
  }, []);

  return (
    <div className="ptn-header">
      <div className="container">
        <div className="nav">
          <div className="category">
            <div className="category-btn" onClick={()=>{setOpenCategory(!openCategory)}}>
              <MdMenu />
              <p>categories </p>
              <MdKeyboardArrowDown/>
            </div>
            <div className={`category-list  ${openCategory?'activite': ''}`}>
              {categoryAPI.map((item) => (
                <Link className="Api" key={item.slug} to={`/category/${item.slug}`}>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="navLink">
              {navLink.map((item)=>
              <li className={location.pathname===item.link ? 'active' :''}><Link key={item.link} className="links" to={item.link}>{item.title}</Link></li>)}
            </div>
        </div>
        <div className="signin-icone">
          <Link className="icon-sign" to={'/'}><GoSignOut/></Link>
          <Link className="icon-sign" to={'/'}><FaUserPlus/></Link>
        </div>
      </div>
    </div>
  );
};

export default NavHeader;
