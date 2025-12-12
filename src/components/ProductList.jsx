import ProductCard from "./ProductCard"
import styles from "./ProductList.module.css"

const ProductList = ({products,onSetAddToCart,addToCart}) => {
  return (
    <div className={styles.containerCard}>
      {products.map(({id,title,price,category,description})=>(
        <ProductCard key={id} id={id} title={title} price={price} category={category} addToCart={addToCart} onSetAddToCart={onSetAddToCart} description={description}/>
      ))}
    </div>
  )
}

export default ProductList
