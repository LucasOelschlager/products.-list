import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import styles from "./Cart.module.css";
import { AiOutlineClose } from "react-icons/ai";

const Cart = () => {
  const {
    cart,
    cartAct,
    openCloseCart,
    removeFromCart,
    vaciarCart,
    getTotalPrice,
  } = useContext(CartContext);

  return (
    <div className={`${styles.cart} ${cartAct ? styles.open : ""}`}>
      <AiOutlineClose className={styles.closeCart} onClick={openCloseCart} />
      <h2>Carrito</h2>
      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul className={styles.cartList}>
          {cart.map((item) => (
            <li key={item.id} className={styles.cartItem}>
              {item.name} - ${item.price}
              <button
                onClick={() => removeFromCart(item.id)}
                className={styles.removeBtn}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
      {cart.length == 0 ? "" : <span>Total: ${getTotalPrice()}</span>}
      {cart.length == 0 ? (
        ""
      ) : (
        <button onClick={vaciarCart} className={styles.vaciarCart}>
          Comprar
        </button>
      )}
    </div>
  );
};

export default Cart;
