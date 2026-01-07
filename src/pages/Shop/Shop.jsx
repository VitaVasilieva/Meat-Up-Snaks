import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import styles from "../Shop/Shop.module.css";
import Footer from "../../components/Footer/Footer";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("Всі");
  const [search, setSearch] = useState("");
  const [weight, setWeight] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState({});

  const navigate = useNavigate();
  // const token = localStorage.getItem("token");

  const categories = ["Всі", "М'ясо сушене", "Ковбаски", "Пастила"];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/products", {
          params: {
            search,
            category,
            weight,
            minPrice,
            maxPrice,
          },
        });
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, [search, category, weight, maxPrice, minPrice]);

  // const handleVariantChange = (productId, variantId) => {
  //   setSelectedVariants((prev) => ({
  //     ...prev,
  //     [productId]: variantId,
  //   }));
  // };

  // const addToBag = async (e, productId) => {
  //   e.preventDefault();
  //   e.stopPropagation();

  //   if (!token) {
  //     navigate("/login");
  //     return;
  //   }

  //   const variantId = selectedVariants[productId]; // 🟢 обраний варіант
  //   if (!variantId) return alert("Оберіть варіант перед додаванням!");

  //   try {
  //     await axios.post(
  //       "http://localhost:3000/api/cart/add",
  //       { productId, variantId, quantity: 1 },
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );
  //     toast.success("Товар додано у кошик");
  //   } catch (err) {
  //     console.error(err);
  //     toast.error(" Помилка при додаванні у кошик");
  //   }
  // };

  return (
    <>
      <div className={styles.containerSearch}>
        <button
          className={styles.buttonAdmin}
          onClick={() => setShowFilters((prev) => !prev)}
        >
          Пошук
        </button>
        {showFilters && (
          <div className={styles.section}>
            <input
              placeholder="Пошук по назві"
              className={styles.buttonAdmins}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <input
              placeholder="Пошук за вагою"
              className={styles.buttonAdmins}
              type="text"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
            <div>
              <p className={styles.textPrice}>Ціна:</p>
              <div className={styles.price}>
                <input
                  placeholder="від"
                  className={styles.buttonAdminsPrice}
                  type="text"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <input
                  placeholder="до"
                  className={styles.buttonAdminsPrice}
                  type="text"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.category}>
        {categories.map((cat) => (
          <button
            className={styles.buttonAdmin}
            key={cat}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <ToastContainer position="top-center" closeOnClick="true" />
      <div className={styles.card}>
        {products.map((product) => (
          <div
            className={styles.container}
            key={product._id}
            onClick={() => navigate(`/product/${product._id}`)}
          >
            <img
              className={styles.image}
              src={product.image || ""}
              alt={product.name}
            />
            <div className={styles.containerText}>
              <h3 className={styles.title}>{product.name}</h3>
              {/* 🧩 Варіанти товару */}
              {product.variants && product.variants.length > 0 && (
                <div>
                  {product.variants.map((v) => (
                    <p className={styles.text} key={v._id} value={v._id}>
                      {v.weight} г. — {v.price} грн.
                    </p>
                  ))}
                </div>
              )}
              <button
                className={styles.buttonAdmin}
                onClick={() => navigate(`/product/${product._id}`)}
              >
                Переглянути деталі
              </button>
            </div>

            {/* <button onClick={(e) => addToBag(e, product._id)}>
              {token ? "Додати у кошик" : "Увійти щоб додати"}
            </button> */}
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
};

export default Shop;
