import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import styles from "../ProductList/ProductList.module.css";

axios.defaults.withCredentials = true;

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Помилка отримання продуктів");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!token) return alert("Ви не авторизовані");
    if (!window.confirm("Ви впевнені, що хочете видалити цей продукт?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`, {
        withCredentials: true,
      });
      alert("Продукт видалено");
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Помилка видалення продукту");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Список продуктів</h2>
      {loading ? (
        <p>Завантаження...</p>
      ) : (
        <ul className={styles.container}>
          {products.map((p) => (
            <li className={styles.item} key={p._id}>
              <img className={styles.img} src={p.image || ""} alt={p.name} />
              <h3 className={styles.titles}>{p.name}</h3>
              <p className={styles.text}>{p.description || "Без опису"}</p>

              {/* Вивід варіантів */}
              {p.variants && p.variants.length > 0 && (
                <ul>
                  {p.variants.map((v) => (
                    <li key={v._id}>
                      {v.weight} — {v.price} грн
                    </li>
                  ))}
                </ul>
              )}

              <p>Ціна: {p.price} грн</p>
              <div className={styles.buttonContainer}>
                <button
                  className={styles.button}
                  onClick={() => navigate(`/updated/${p._id}`)}
                >
                  Оновити
                </button>
                <button
                  className={styles.button}
                  onClick={() => handleDelete(p._id)}
                >
                  Видалити
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
