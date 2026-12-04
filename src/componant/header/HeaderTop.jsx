import { Link, useNavigate } from "react-router-dom";
import Logo from "../../../img/logo.svg";
import { IoSearch } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { TiShoppingCart } from "react-icons/ti";
import { MdSearchOff } from "react-icons/md";
import "./headertop.css";
import { useContext, useEffect, useRef, useState } from "react";
import { Contexted } from "../../context/context";

const HeaderTop = () => {
  const { addCart, favorites } = useContext(Contexted);
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchWrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoadingSuggestions(true);
      setShowSuggestions(true);
      fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmed)}&limit=6`,
        { signal: controller.signal }
      )
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data.products || []);
        })
        .catch((err) => {
          if (err.name !== "AbortError") {
            setSuggestions([]);
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setLoadingSuggestions(false);
          }
        });
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) return;
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="top-header">
      <div className="container">
        <Link to="/">
          <img className="logo" src={Logo} alt="Store Logo" />
        </Link>

        <div className="search-wrapper" ref={searchWrapperRef}>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => {
                if (searchTerm.trim()) setShowSuggestions(true);
              }}
            />
            <button type="submit" aria-label="Search">
              <IoSearch />
            </button>
          </form>

          {showSuggestions && (
            <div className="search-suggestions">
              {loadingSuggestions ? (
                <div className="suggestion-status">Searching...</div>
              ) : suggestions.length === 0 ? (
                <div className="suggestion-status">
                  <MdSearchOff className="suggestion-empty-icon" />
                  <span>No products found for &ldquo;{searchTerm}&rdquo;</span>
                </div>
              ) : (
                <>
                  {suggestions.map((item) => (
                    <Link
                      key={item.id}
                      to={`/products/${item.id}`}
                      className="suggestion-item"
                      onClick={() => setShowSuggestions(false)}
                    >
                      <img src={item.thumbnail} alt={item.title} />
                      <div className="suggestion-info">
                        <div className="suggestion-title">{item.title}</div>
                        <div className="suggestion-price">${item.price}</div>
                      </div>
                    </Link>
                  ))}
                  <button
                    type="button"
                    className="suggestion-view-all"
                    onClick={handleSubmit}
                  >
                    View all results for &ldquo;{searchTerm.trim()}&rdquo;
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <div className="icons">
          <Link to="/favorites" className="icon">
            <CiHeart className="smp" />
            <span>{favorites.length}</span>
          </Link>
          <Link to="/cart" className="icon">
            <TiShoppingCart className="smp" />
            <span>{addCart.length}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
