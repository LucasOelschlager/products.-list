import { CartContext } from "../context/CartContext";
import productCard from "./ProductCard.module.css";
import { useContext } from "react";
export const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  return (
    <div className={productCard.cardContainer}>
      <h2 className={productCard.name}>{product.name}</h2>
      <p className={productCard.price}>{product.price}</p>
      <span
        className={
          product.isAvailable
            ? productCard.isAvailable
            : productCard.notAvailable
        }
      >
        {product.isAvailable ? "Disponible" : "No disponible"}
      </span>
      <button
        className={productCard.addToCart}
        onClick={() => {
          {
            product.isAvailable == true
              ? addToCart(product)
              : alert("El producto no esta disponible");
          }
        }}
      >
        Añadir al carrito
      </button>
    </div>
  );
};
