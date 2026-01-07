import { useState } from "react";
import axios from "axios";
import ProductList from "../../components/ProductList/ProductList";
import UpdateProduct from "../../components/UpdateProduct/UpdateProduct";
import AdminOrders from "../../components/AdminOrders/AdminOrders";
import { useNavigate } from "react-router-dom";
import styles from "../AdminPanel/AdminPanel.module.css";
import Footer from "../../components/Footer/Footer";

axios.defaults.withCredentials = true;
const AddProductForm = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const navigator = useNavigate();

  // 🧩 Варіанти товару (масив)
  const [variants, setVariants] = useState([{ weight: "", price: "" }]);

  // ➕ Додати ще один варіант
  const addVariant = () => {
    setVariants([...variants, { weight: "", price: "" }]);
  };

  // 📝 Оновлення поля у варіанті
  const handleVariantChange = (index, field, value) => {
    const updated = [...variants];
    updated[index][field] = value;
    setVariants(updated);
  };

  // 🗑 Видалити варіант
  const removeVariant = (index) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  // 🧾 Відправлення форми
  const handleAddProduct = async () => {
    if (!name || (!price && variants.every((v) => !v.price))) {
      return alert("Введіть назву та ціну або додайте варіанти з ціною");
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    if (image) formData.append("image", image);
    formData.append("variants", JSON.stringify(variants));

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:3000/api/products",
        formData,
        {
          withCredentials: true,
        }
      );
      alert(res.data.message || "✅ Товар додано!");
      // Очистити поля
      setName("");
      setDescription("");
      setPrice("");
      setCategory("");
      setImage(null);
      setVariants([{ weight: "", price: "" }]);
    } catch (err) {
      console.error("❌ Помилка:", err);
      alert(err.response?.data?.message || "Помилка додавання товару");

      if (err.response?.status === 401) {
        alert("Необхідно увійти в систему");
        navigator("/login");
        return;
      }

      if (err.response?.status === 403) {
        alert("Недостатньо прав для додавання товару");
        return;
      }

      alert(err.response?.data?.message || "Помилка додавання товару");
    } finally {
      setLoading(false);
    }
  };

  // 🔐 Перевірка авторизації при завантаженні
  const checkAuth = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/auth/check", {
        withCredentials: true,
      });

      if (!response.data.isAdmin) {
        alert("Доступ заборонено. Необхідні права адміністратора");
        navigator("/");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Необхідно увійти в систему");
        navigator("/login");
      }
    }
  };

  // Викликати перевірку при завантаженні компонента
  useState(() => {
    checkAuth();
  }, []);

  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.title}>Додати товар</h2>

        {/* 📝 Основні поля */}
        <form className={styles.form}>
          <input
            className={styles.input}
            placeholder="Назва"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            className={styles.input}
            type="text"
            placeholder="Опис"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            className={styles.input}
            placeholder="Ціна (якщо без варіантів)"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <select
            className={styles.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Оберіть категорію</option>
            <option>Всі</option>
            <option>М'ясо сушене</option>
            <option>Ковбаски</option>
            <option>Пастила</option>
          </select>

          <input
            className={styles.input}
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
          />

          {/* ⚖️ Варіанти товару */}
          <div>
            <h4>Варіанти (вага + ціна):</h4>
            {variants.map((variant, index) => (
              <div key={index}>
                <input
                  className={styles.input}
                  placeholder="Вага (наприклад 50г)"
                  value={variant.weight}
                  onChange={(e) =>
                    handleVariantChange(index, "weight", e.target.value)
                  }
                />
                <input
                  className={styles.input}
                  placeholder="Ціна"
                  value={variant.price}
                  onChange={(e) =>
                    handleVariantChange(index, "price", e.target.value)
                  }
                />
                {variants.length > 1 && (
                  <button
                    className={styles.button}
                    onClick={() => removeVariant(index)}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              className={styles.button}
              type="button"
              onClick={addVariant}
            >
              + Додати варіант
            </button>
          </div>

          <button
            className={styles.button}
            onClick={handleAddProduct}
            disabled={loading}
          >
            {loading ? "Додаю..." : "Додати товар"}
          </button>
        </form>
        <div>
          <button className={styles.button} onClick={() => setOpen(!open)}>
            {open ? "Сховати товари" : "Всі товари"}
          </button>
        </div>

        {open && <ProductList />}
        <button
          className={styles.button}
          onClick={() => navigator("/orders/admin")}
        >
          admin orders
        </button>
      </div>
      <Footer />
    </>
  );
};

export default AddProductForm;
