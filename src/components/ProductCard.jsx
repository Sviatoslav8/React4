import "./ProductCard.css"

const ProductCard = ({id,title,price,category,description,addToCart,onSetAddToCart}) => {
  const setProduct = ()=> {
    const product = {
      id:id,
      title:title,
      price:price,
      category:category,
      description:description
    }
    onSetAddToCart([...addToCart,product])
    console.log(`Продукт з id: ${product.id} додано в кошик. Кількість товарів в кошику: ${addToCart.length+1}`)
  }
  return (
    <div className="container-card">
      <h3 className="title-card">{title}</h3>
      <p className="price-card">{price}</p>
      <p className="category-card">{category}</p>
      <p className="description-card">{description}</p>
      <button className="add-to-cart" onClick={setProduct}>Add to cart</button>
    </div>
  )
}

export default ProductCard
