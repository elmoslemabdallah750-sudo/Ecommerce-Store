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

  return (
    <Contexted.Provider
      value={{
        addCart,
        handlAddCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </Contexted.Provider>
  );
}
