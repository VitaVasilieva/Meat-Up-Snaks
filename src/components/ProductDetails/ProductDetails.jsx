import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "../../components/ProductDetails/ProductDetails.module.css";
import { ToastContainer, toast } from "react-toastify";
import mediumZoom from "medium-zoom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const [selectedVariant, setSelectedVariant] = useState();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error({ err: "Помилка завантаження" });
        alert("Помилка завантаження");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [id]);

  const addToBag = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    if (!token) {
      navigate("/login");
      return;
    }

    if (!selectedVariant) {
      alert("Оберіть варіант перед додаванням");
    }
    try {
      await axios.post(
        "http://localhost:3000/api/cart/add",
        { productId: product._id, variantId: selectedVariant._id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("✅ Товар додано у кошик");
    } catch (err) {
      console.error(err);
      toast.error("❌ Помилка при додаванні у кошик");
    }
  };

  // const selectChange = (e) => {
  //   const variantId = e.target.value;
  //   const variant = product.variants.find((v) => v._id === variantId);
  //   setSelectedVariant(variant);
  // };

  const selectVariant = (variant) => {
    if (selectVariant?._id === variant._id) {
      setSelectedVariant(null);
    } else {
      setSelectedVariant(variant);
    }
  };

  useEffect(() => {
    const zoom = mediumZoom(".zoomable", {
      margin: 20,
      background: "#00000080",
      scrollOffset: 0,
    });
    return () => zoom.detach();
  }, [product]);

  if (loading) return <p className="text-center mt-10">Завантаження...</p>;
  if (!product) return <p>Продукт не знайдено</p>;
  return (
    <div>
      <button className={styles.buttonAdmin} onClick={() => navigate(-1)}>
        ← Назад
      </button>
      <ToastContainer position="top-center" autoClose={3000} />
      <div className={styles.container}>
        <div>
          <img
            className={`${styles.image} zoomable `}
            src={product.image || ""}
            alt={product.name}
          />
          {product.variants && product.variants.length > 0 ? (
            <>
              <p className={styles.text}>Варіант ваги:</p>
              <div className={styles.buttonWeightContainer}>
                {/* <option value="">Оберіть вагу</option> */}
                {product.variants.map((v) => (
                  <button
                    className={styles.buttonWeight}
                    onClick={() => selectVariant(v)}
                    key={v._id}
                  >
                    {v.weight} г.
                  </button>
                ))}
              </div>

              {selectedVariant && (
                <div>
                  {/* <p>
                    Вага: <strong>{selectedVariant.weight} г</strong>
                  </p> */}
                  <p>Ціна: {selectedVariant.price} грн.</p>
                </div>
              )}
            </>
          ) : (
            <p>Немає варіантів цього товару</p>
          )}

          <button className={styles.buttonAdmin} onClick={addToBag}>
            {token ? "Додати у кошик" : "Увійти щоб додати"}
          </button>
        </div>
        <div className={styles.textContainer}>
          <h1 className={styles.title}>{product.name}</h1>

          <p className={styles.text}>{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
