import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Contexted } from "../../context/context";
import { FaHeart } from "react-icons/fa";
import SlidProdect from "../../componant/slidBroduct/SlidProdect";
import "./favorites.css";

const Favorites = () => {
  const { favorites, clearFavorites } = useContext(Contexted);

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h2>
          My Favorites{" "}
          <span>
            ({favorites.length} {favorites.length === 1 ? "Item" : "Items"})
          </span>
        </h2>

        {favorites.length > 0 && (
          <button className="favorites-clear-btn" onClick={clearFavorites}>
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <FaHeart className="favorites-empty-icon" />
          <h3>Your favorites list is empty</h3>
          <p>
            Click the heart icon on any product to save it here for later.
          </p>
          <Link to="/" className="btn-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((item) => (
            <div key={item.id} className="favorites-item">
              <SlidProdect data={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
