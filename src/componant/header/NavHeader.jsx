import "./navheader.css";
import { MdMenu, MdKeyboardArrowDown, MdClose } from "react-icons/md";
import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { GoSignOut } from "react-icons/go";
import { FaUserPlus } from "react-icons/fa";
import toast from "react-hot-toast";
import { Contexted } from "../../context/context";

const navLink = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Accessories", link: "/accesso" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contect" },
];

const NavHeader = () => {
  const { user, logoutUser } = useContext(Contexted);
  const [categoryAPI, setCategoryAPI] = useState([]);
  const location = useLocation();
  const [openCategory, setOpenCategory] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const categoryRef = useRef(null);

  useEffect(() => {
    setOpenCategory(false);
    setOpenMobileMenu(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setOpenCategory(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategoryAPI(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="ptn-header">
      <div className="container">
        <div className="nav">
          <div className="category" ref={categoryRef}>
            <div
              className="category-btn"
              onClick={() => setOpenCategory(!openCategory)}
            >
              <MdMenu />
              <p>Categories</p>
              <MdKeyboardArrowDown
                className={`category-arrow ${openCategory ? "rotated" : ""}`}
              />
            </div>
            <div className={`category-list ${openCategory ? "activite" : ""}`}>
              {categoryAPI.map((item) => (
                <Link
                  className="Api"
                  key={item.slug}
                  to={`/category/${item.slug}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setOpenMobileMenu(!openMobileMenu)}
          >
            {openMobileMenu ? <MdClose /> : <MdMenu />}
          </button>

          <ul className={`navLink ${openMobileMenu ? "mobile-open" : ""}`}>
            {navLink.map((item) => (
              <li
                key={item.link}
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link className="links" to={item.link}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="signin-icone">
          {user ? (
            <div className="user-profile">
              <div className="user-avatar" title={user.email}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="user-name">{user.name}</span>
              <button
                type="button"
                className="logout-btn"
                title="Sign Out"
                onClick={() => {
                  logoutUser();
                  toast("Signed out");
                }}
              >
                <GoSignOut />
              </button>
            </div>
          ) : (
            <>
              <Link className="icon-sign" to="/login" title="Sign In">
                <GoSignOut />
              </Link>
              <Link className="icon-sign" to="/register" title="Sign Up">
                <FaUserPlus />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavHeader;
