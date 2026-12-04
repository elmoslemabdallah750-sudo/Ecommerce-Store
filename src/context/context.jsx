import { createContext, useEffect, useState } from "react";
export const Contexted = createContext();

export default function Mycontext({ children }) {
  const [addCart, setAddCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(addCart));
    } catch (e) {
      console.error(e);
    }
  }, [addCart]);

  const handlAddCart = (item) => {
    setAddCart((cart) => {
      const exists = cart.some((i) => i.id === item.id);
      if (exists) {
        return cart;
      }
      return [...cart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setAddCart((cart) => cart.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setAddCart((cart) =>
      cart.map((item) =>
        item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setAddCart((cart) =>
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: (item.quantity || 1) - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setAddCart([]);
  };

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      return exists ? prev.filter((i) => i.id !== item.id) : [...prev, item];
    });
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      } else {
        localStorage.removeItem("user");
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const loginUser = ({ name, email }) => {
    const cleanName =
      name && name.trim()
        ? name.trim()
        : email.split("@")[0].replace(/[._-]+/g, " ");
    setUser({ name: cleanName, email: email.trim() });
  };

  const logoutUser = () => {
    setUser(null);
  };

  return (
    <Contexted.Provider
      value={{
        addCart,
        handlAddCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        favorites,
        toggleFavorite,
        removeFromFavorites,
        clearFavorites,
        user,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </Contexted.Provider>
  );
}
