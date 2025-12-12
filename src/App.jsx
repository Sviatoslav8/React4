import { useState } from "react"
import ProductForm from "./components/ProductForm";
import ProductFilter from "./components/ProductFilter";
import ProductList from "./components/ProductList";
import {initialProducts} from "./mock/products";

function App() {
  const [products,setProducts] = useState([
    ...initialProducts,
  ]);
  const[addToCart,setAddToCart] = useState([]);
  const [category,setCategory] = useState("all");
  const filterProduct = products.filter(a => a.category === category);
  return (
    <div className='app'>
      <ProductForm products={products} onSetProduct={setProducts}/>
      <ProductFilter onSetCategory={setCategory}/>
      <ProductList addToCart={addToCart} onSetAddToCart={setAddToCart} products={category === "all" ? products : filterProduct}/>
    </div>
  )
}

export default App
