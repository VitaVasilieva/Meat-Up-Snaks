import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import LiqPayCheckout from "../../components/LiqPayCheckout/LiqPayCheckout";
import styles from "../Bag/Bag.module.css";
import Footer from "../../components/Footer/Footer";

const Bag = () => {
  const [cart, setCart] = useState({ products: [] });
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);
  const token = localStorage.getItem("token");

  // 🛒 Завантаження кошика
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/cart", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCart(res.data.products ? res.data : { products: [] });
      } catch (error) {
        console.error("Помилка завантаження кошика:", error);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCart();
  }, [token]);

  // 💰 Загальна сума для обраних товарів
  const totalAmount = useMemo(() => {
    if (!cart.products) return 0;
    return cart.products
      .filter((item) => {
        const combinedId = `${item.productId?._id}-${
          item.variant?._id || "default"
        }`;
        return selectedItems.includes(combinedId);
      })
      .reduce((sum, item) => {
        const price = item.variant?.price || item.productId?.price || 0;
        const qty = item.quantity || 1;
        return sum + price * qty;
      }, 0);
  }, [cart, selectedItems]);
  const handlePay = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/pay",
        { amount: totalAmount },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.data.success && response.data.pageUrl) {
        window.location.href = response.data.pageUrl;
      } else {
        alert("Не вдалося створити платіж");
      }
    } catch (err) {
      console.error(err);
      alert("Сталася помилка при оплаті");
    } finally {
      setLoading(false);
    }
  };

  // 🗑 Видалення товару
  const handleRemove = async (productId, variantId) => {
    try {
      await axios.delete("http://localhost:3000/api/cart/remove", {
        data: { productId, variantId },
        headers: { Authorization: `Bearer ${token}` },
      });

      setCart((prev) => ({
        products: prev.products.filter(
          (item) =>
            !(
              item.productId?._id === productId &&
              (item.variant?._id || "default") === (variantId || "default")
            )
        ),
      }));

      const combinedId = `${productId}-${variantId || "default"}`;
      setSelectedItems((prev) => prev.filter((id) => id !== combinedId));
    } catch (error) {
      console.error("Помилка при видаленні товару:", error);
    }
  };

  // ✅ Вибір товарів
  const handleSelect = (productId, variantId) => {
    const combinedId = `${productId}-${variantId || "default"}`;
    setSelectedItems((prev) =>
      prev.includes(combinedId)
        ? prev.filter((id) => id !== combinedId)
        : [...prev, combinedId]
    );
  };

  // 🔄 Зміна кількості
  const handleQuantityChange = async (productId, variantId, newQty) => {
    if (newQty < 1) return;
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/cart/${productId}`,
        { variantId, quantity: newQty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart(res.data.products ? res.data : { products: [] });
    } catch (error) {
      console.error("Помилка при зміні кількості:", error);
    }
  };

  // 💰 Загальна сума
  const totalPrice = useMemo(() => {
    if (!cart.products) return 0;
    return cart.products
      .filter((item) => {
        const combinedId = `${item.productId?._id}-${
          item.variant?._id || "default"
        }`;
        return selectedItems.includes(combinedId);
      })
      .reduce((sum, item) => {
        const price = item.variant?.price || item.productId?.price || 0;
        const qty = item.quantity || 1;
        return sum + price * qty;
      }, 0);
  }, [cart, selectedItems]);

  // 🧮 Товари, що вибрані для оплати
  const selectedProducts = useMemo(() => {
    return cart.products.filter((item) => {
      const combinedId = `${item.productId?._id}-${
        item.variant?._id || "default"
      }`;
      return selectedItems.includes(combinedId);
    });
  }, [cart.products, selectedItems]);

  // 🕐 Завантаження
  if (loading)
    return <p className="text-center mt-4">Зайдіть у свій профіль</p>;
  if (!cart.products || cart.products.length === 0)
    return <p className="text-center mt-4">Кошик порожній 🛒</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Ваш кошик</h2>

      {cart.products.map((item) => {
        const productId = item.productId?._id;
        const variantId = item.variant?._id || "default";
        const combinedId = `${productId}-${variantId}`;
        const isSelected = selectedItems.includes(combinedId);

        return (
          <div className={styles.containerFlex} key={combinedId}>
            <div className={styles.containerBag}>
              {/* ✅ Вибір */}
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handleSelect(productId, variantId)}
              />

              {/* 🖼 Зображення */}
              <img
                className={styles.image}
                src={item.productId?.image || "/vite.svg"}
                alt={item.productId?.name}
              />

              {/* 🧾 Опис */}
              <div>
                <p className={styles.titleName}>{item.productId?.name}</p>
              </div>

              {/* 🔢 Кількість */}
              <div>
                <button
                  className={styles.buttonScore}
                  onClick={() =>
                    handleQuantityChange(
                      productId,
                      variantId,
                      item.quantity - 1
                    )
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className={styles.buttonScore}
                  onClick={() =>
                    handleQuantityChange(
                      productId,
                      variantId,
                      item.quantity + 1
                    )
                  }
                >
                  +
                </button>
              </div>

              {/* 💸 Ціна */}
              <div>
                {/* Вага варіанту */}
                {item.variant?.weight && (
                  <p className={styles.prise}>Вага: {item.variant.weight} г.</p>
                )}
                <p className={styles.prise}>
                  Ціна: {item.variant?.price || item.productId?.price} грн.
                </p>
              </div>
              <div>
                <button
                  className={styles.buttonDelete}
                  onClick={() => handleRemove(productId, variantId)}
                >
                  Видалити
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* 🧮 Підсумок */}
      <div>
        <p className={styles.selectedItems}>
          Обрано товарів: {selectedItems.length}
        </p>

        {selectedItems.length > 0 && (
          <>
            <div>
              <p className={styles.totalPrice}>
                Разом: {totalPrice.toFixed(2)} грн
              </p>

              <LiqPayCheckout
                className={styles.liqPayB}
                totalPrise={totalPrice.toFixed(2)}
                selectedItems={selectedProducts}
              />
            </div>
          </>
        )}
        {/* <button onClick={handlePay} disabled={loading}>
              Купити вибрані товари
            </button> */}
      </div>
    </div>
  );
};

export default Bag;
