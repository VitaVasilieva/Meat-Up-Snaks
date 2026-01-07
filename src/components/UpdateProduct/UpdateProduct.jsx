import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import styles from "../UpdateProduct/UpdateProduct.module.css";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [product, setProduct] = useState({
    name: "",
    description: "",
    image: "",
    category: "",
    variants: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/products/${id}`);
        setProduct({
          name: res.data.name || "",
          description: res.data.description || "",
          image: res.data.image || "",
          category: res.data.category || "",
          variants: res.data.variants?.length
            ? res.data.variants
            : [{ weight: "", price: "" }],
        });
      } catch (err) {
        console.error({ err: "Помилка завантаження" });
        alert("Помилка завантаження");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [id]);

  //Змінюємо вагу ціну у варіантах//
  // const handleVariantChange = (index, field, value) => {
  //   const updated = [...product.variants];
  //   updated[index][field] = value;
  //   setProduct({ ...product, variants: updated });
  // };
  const handleVariantChange = (index, field, value) => {
    const updated = [...product.variants];

    if (field === "weight") {
      // 🔹 Залишаємо лише цифри й крапку (наприклад, "50г" → "50")
      const numericValue = value.replace(/[^\d.]/g, "");
      updated[index][field] = numericValue;
    } else {
      updated[index][field] = value;
    }

    setProduct({ ...product, variants: updated });
  };

  ///Додаємо новий варіант//
  const addVariant = () => {
    setProduct({
      ...product,
      variants: [...product.variants, { weight: "", price: "" }],
    });
  };

  //Відправляємо оновлені дані//
  const handleUpdate = async (e) => {
    e.preventDefault();

    // const formData = {
    //   name,
    //   description,
    //   image,
    //   category,
    //   variants,
    // };
    try {
      await axios.put(`http://localhost:3000/api/products/${id}`, product, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Товар оновлений успішно");
      navigate("/admin");
    } catch (err) {
      console.error("❌ Помилка:", err);
      alert("Помилка оновлення товару");
    }
  };
  const nameInput = (e) => {
    setProduct({ ...product, name: e.target.value });
  };
  const descriptionInput = (e) => {
    setProduct({ ...product, description: e.target.value });
  };

  const categoryInput = (e) => {
    setProduct({ ...product, category: e.target.value });
  };

  const imageInput = (e) =>
    setProduct({ ...product, image: e.target.files[0] || 0 });

  if (loading) return <p>Loding</p>;
  return (
    <div>
      <h2 className={styles.title}>Редагування товару</h2>
      <form onSubmit={handleUpdate} className={styles.form}>
        <img
          className={styles.image}
          src={product?.image || null}
          alt={product?.name}
        />
        <label className={styles.nameForm}>Назва</label>
        <input
          className={styles.input}
          value={product.name}
          onChange={nameInput}
        />
        <label className={styles.nameForm}>Опис:</label>
        <textarea
          className={styles.inputTextarea}
          value={product.description}
          onChange={descriptionInput}
        />

        <select
          className={styles.input}
          value={product.category}
          onChange={categoryInput}
        >
          <option value="">Оберіть категорію</option>
          <option>Всі</option>
          <option>М'ясо сушене</option>
          <option>Ковбаски</option>
          <option>Пастила</option>
        </select>

        <input type="file" onChange={imageInput} className={styles.input} />

        <label className={styles.nameForm}>Варіанти ваги:</label>
        {product.variants.map((v, i) => (
          <div key={i}>
            <label>Вага: г</label>
            <input
              className={styles.input}
              type="number"
              // placeholder="Вага (г)"
              value={v.weight}
              onChange={(e) => handleVariantChange(i, "weight", e.target.value)}
            />
            <label>Ціна: грн</label>
            <input
              className={styles.input}
              type="number"
              // placeholder="Ціна (грн)"
              value={v.price}
              onChange={(e) => handleVariantChange(i, "price", e.target.value)}
            />
          </div>
        ))}
        <button className={styles.button} type="button" onClick={addVariant}>
          Додати варіант
        </button>

        <button className={styles.button} type="submit">
          Оновити товар
        </button>
      </form>
    </div>
  );
};
export default UpdateProduct;
