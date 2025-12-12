import "./ProductFilter.css"

const ProductFilter = ({onSetCategory}) => {



  return (
    <div>
      <select onChange={(e) => onSetCategory(e.target.value)} className="select-sort">
        <option value="all">All</option>
        <option value="electronics">Electronics</option>
        <option value="clothes">Clothes</option>
        <option value="books">Books</option>
      </select>
    </div>
  )
}

export default ProductFilter
