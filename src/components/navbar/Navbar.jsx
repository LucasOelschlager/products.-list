import { FaShoppingCart } from "react-icons/fa";
import navbarStyled from "./Navbar.module.css";
import Cart from "../cartComponent/Cart";
import { CartContext } from "../../context/CartContext";
import { useContext } from "react";
export const Navbar = () => {
  const { cartAct, openCloseCart } = useContext(CartContext);
  return (
    <div className={navbarStyled.nav}>
      <FaShoppingCart
        className={navbarStyled.cartIcon}
        onClick={openCloseCart}
      />
      {cartAct == true ? <Cart /> : null}
    </div>
  );
};
