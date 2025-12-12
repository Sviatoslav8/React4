import { useState } from "react";
import styles from "./ProductForm.module.css";
import {validate} from "../utils/validate"
import { clsx } from "clsx";

const ProductForm = ({ products, onSetProduct }) => {
  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleProduct = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
    const fieldErrors = validate(name, value);
    setErrors(prev => {
      const newErrors = { ...prev, ...fieldErrors };
      if (!fieldErrors[name]) {
        delete newErrors[name];
      }
      return newErrors;
    });
  };

  

  const handleValue = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) {
      return;
    }
    const newProduct = {
      id: crypto.randomUUID(),
      ...product,
    };

    onSetProduct([...products, newProduct]);

    setProduct({
      title: "",
      price: "",
      category: "",
      description: "",
    });
    setErrors({});
  };

  return (
    <div className={styles.containerForm}>
      <h2 className={styles.titleFrom}>Create product</h2>

      <form className={styles.form}>
        <input
          type="text"
          value={product.title}
          onChange={handleProduct}
          placeholder="Enter title"
          className={clsx([errors.title ? styles.formError:""])}
          name="title"
          required
        />
        {errors.title && <p className={styles.error}>{errors.title}</p>}
        <input
          type="number"
          className={clsx([errors.price ? styles.formError:""])}
          value={product.price}
          onChange={handleProduct}
          placeholder="Enter price"
          name="price"
          required
        />
        {errors.price && <p className={styles.error}>{errors.price}</p>}

        <select
        className={clsx([errors.category ? styles.formError:""])}
          name="category"
          onChange={handleProduct}
          value={product.category}
        >
          <option value="">Select category</option>
          <option value="electronics">Electronics</option>
          <option value="clothes">Clothes</option>
          <option value="books">Books</option>
        </select>
        {errors.category && <p className={styles.error}>{errors.category}</p>}

        <textarea
        className={clsx([errors.description ? styles.formError:""])}
          onChange={handleProduct}
          value={product.description}
          name="description"
          placeholder="Enter description"
          required
        />
        {errors.description && <p className={styles.error}>{errors.description}</p>}
      </form>

      <button className={styles.addBtn} onClick={handleValue}>
        Add product
      </button>
    </div>
  );
};

export default ProductForm;
