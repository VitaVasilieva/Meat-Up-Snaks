import { useEffect, useState } from "react";
import axios from "axios";
import styles from "../AdminOrders/AdminOrders.module.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/orders/admin");
      setOrders(res.data);
    } catch (err) {
      console.log("Помилка завантаження:", err);
    }
  };
  useEffect(() => {
    fetchOrders();
  }, []);

  const handlePaidToggle = async (id, currentStatus) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/orders/${id}/paid`,
        { paid: !currentStatus }
      );
      alert(`${res.data.orderNumber} Ha ${res.data.paid ? "ok" : "no"}`);
      fetchOrders(res);
    } catch (err) {
      console.log("Помилка заміни статусу", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Видалити замовлення")) return;
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/orders/admin/${id}`
      );
      fetchOrders(res);
    } catch (err) {
      console.log("Помилка видалення замовлення", err);
      alert("Помилка видалення замовлення");
    }
  };

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((o) => (filter === "paid" ? o.paid : !o.paid));

  return (
    <div>
      <h2 className={styles.title}>📦 Усі замовлення</h2>
      <div className={styles.containerButton}>
        {["all", "paid", "unpaid"].map((f) => (
          <button
            className={styles.button}
            key={f}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "Всі" : f === "paid" ? "Оплачені" : "Неоплачені"}
          </button>
        ))}
      </div>
      <div className={styles.container}>
        {filteredOrders.map((order) => (
          <div className={styles.list} key={order._id}>
            <h3 className={styles.titleOrder}>
              Замовлення №{order.orderNumber}
            </h3>
            <p className={styles.text}>
              <strong>Ім’я:</strong> {order.name} {order.surname}
            </p>
            <p className={styles.text}>
              <strong>Телефон:</strong> {order.phone}
            </p>
            <p className={styles.text}>
              <strong>Імейл:</strong> {order.email}
            </p>
            <p className={styles.text}>
              <strong>Сума:</strong> {order.amount} грн
            </p>

            <p className={styles.text}>
              <strong>Доставка:</strong>{" "}
              {order.deliveryType === "np"
                ? `${order.region} область, м. ${order.city}, ${order.warehouses}`
                : "Самовивіз м.Лубни"}
            </p>
            <ul className="mt-2">
              <p className={styles.text}>
                <strong>Замовлення:</strong>
              </p>
              {order.items.map((item, i) => (
                <li className={styles.containers} key={i}>
                  <p> </p>
                  <p className={styles.text}>
                    {i + 1}. Назва: {item.name}
                  </p>
                  <p className={styles.text}>Вага: {item.variant?.weight} г.</p>
                  <p className={styles.text}>Кількість: {item.quantity} шт</p>
                  <p className={styles.text}>
                    Ціна за одну штуку: {item.variant?.price} грн.
                  </p>
                </li>
              ))}
            </ul>
            <p className={styles.buttonPaid}>
              Статус:
              <span>{order.paid ? "✅ Оплачено" : "❌ Не оплачено"}</span>
              <button
                className={styles.buttonClick}
                onClick={() => handlePaidToggle(order._id, order.paid)}
              >
                {order.paid ? " Не оплачено" : "Оплачено"}
              </button>
            </p>
            <button
              className={styles.button}
              onClick={() => handleDelete(order._id)}
            >
              видалення
            </button>
            <p>Дата: {new Date(order.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;
