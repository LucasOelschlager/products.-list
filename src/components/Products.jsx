import { allProducts } from "../assets/allProducts";
import { ProductCard } from "./ProductCard";
import ProductsStyled from "./Products.module.css";
export const Products = () => {
  return (
    <div className={ProductsStyled.productsList}>
      {allProducts.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};
