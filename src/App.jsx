import { Products } from "./components/Products";
import { Navbar } from "./components/navbar/Navbar";
import { CartContext, CartProvider } from "./context/CartContext";
function App() {
  return (
    <>
      <CartProvider>
        <Navbar />
        <Products />
      </CartProvider>
    </>
  );
}

export default App;
