import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartAct, setCartAct] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };
  const removeFromCart = (productId) => {
    console.log("Carrito antes de eliminar:", cart);
    setCart((prevCart) => {
      const updatedCart = prevCart.filter((item) => item.id !== productId);
      console.log("Carrito después de eliminar:", updatedCart);
      return updatedCart;
    });
  };

  const vaciarCart = () => {
    setCart([]);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const openCloseCart = () => {
    setCartAct(!cartAct);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        vaciarCart,
        cartAct,
        openCloseCart,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
