import axios from "axios";
import { useEffect, useState } from "react";
import styles from "../LiqPayCheckout/LiqPayCheckout.module.css";
import { ToastContainer, toast } from "react-toastify";

//дані з bag { totalPrise, selectedItems }//
const LiqPayCheckout = ({ totalPrise, selectedItems }) => {
  const token = localStorage.getItem("token");

  const [showForm, setShowForm] = useState(false);
  const [regions, setRegions] = useState([]);
  const [cities, setCities] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [orderId, setOrderId] = useState(null);

  const [formData, setFormData] = useState({
    orderNumber: "",
    name: "",
    surname: "",
    phone: "",
    email: "",
    deliveryType: "np",
    regionRef: "",
    cityRef: "",
    warehousesRef: "",
  });
  ///Завантажуємо область
  useEffect(() => {
    const fetchRegion = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/np/region");
        setRegions(response.data);
      } catch (err) {
        console.log({ err: "Не вдалося знайти область" });
      }
    };
    fetchRegion();
  }, []);

  //Коли змінюємо область завантажуємо місто//
  const handleRegionChange = async (e) => {
    const areaRef = e.target.value;
    setFormData({
      ...formData,
      regionRef: areaRef,
      cityRef: "",
      warehousesRef: "",
    });
    setCities([]);
    setWarehouses([]);
    try {
      const response = await axios.get(
        `http://localhost:3000/api/np/cities/${areaRef}`
      );
      setCities(response.data);
    } catch (err) {
      console.log({ err: "Не вдалося знайти місто" });
    }
  };

  //Коли змінюємо місто завантажуємо відділення//
  const handlerCityChange = async (e) => {
    const cityRef = e.target.value;
    setFormData({ ...formData, cityRef, warehousesRef: "" });
    setWarehouses([]);
    try {
      const response = await axios.get(
        `http://localhost:3000/api/np/warehouses/${cityRef}`
      );
      setWarehouses(response.data);
    } catch (err) {
      console.log({ err: "Не вдалося знайти відділення" });
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Вибрані людські назви
    const selectedRegion = regions.find(
      (r) => r.Ref === formData.regionRef
    )?.Description;
    const selectedCity = cities.find(
      (c) => c.Ref === formData.cityRef
    )?.Description;
    const selectedWarehouse = warehouses.find(
      (w) => w.Ref === formData.warehousesRef
    )?.Description;
    try {
      const res = await axios.post(
        "http://localhost:3000/api/liqPay/create",
        {
          ...formData,
          region: selectedRegion,
          city: selectedCity,
          warehouses: selectedWarehouse,
          amount: totalPrise,
          items: selectedItems.map((item) => ({
            productId: item.productId?._id,
            quantity: item.quantity,
            variant: item.variant,
          })), // [{name, variant, quantity, price}]
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.orderId) setOrderId(res.data.orderId);

      const { data, signature, orderNumber } = res.data;
      toast.success(
        `Ваше замовлення ${orderNumber} створено, перейдіть до оплати`
      );

      //Створення форми//
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://www.liqpay.ua/api/3/checkout/sandbox";
      form.acceptCharset = "utf-8";

      const inputData = document.createElement("input");
      inputData.type = "hidden";
      inputData.name = "data";
      inputData.value = data;

      const inputSign = document.createElement("input");
      inputSign.type = "hidden";
      inputSign.name = "signature";
      inputSign.value = signature;

      form.appendChild(inputData);
      form.appendChild(inputSign);
      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      console.log(err);
      alert("Не вдалося створити платіж");
    }
  };
  return (
    <div>
      {!showForm && (
        <button className={styles.button} onClick={() => setShowForm(true)}>
          Оформити замовлення
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <h2 className={styles.title}>Введіть дані про себе</h2>
          <div className={styles.container}>
            <div className={styles.contact}>
              <div className={styles.contactContainer}>
                <label className={styles.label} htmlFor="name">
                  Ім'я:
                </label>
                <input
                  className={styles.input}
                  type="text"
                  name="name"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.contactContainer}>
                <label className={styles.label} htmlFor="surname">
                  Прізвище:{" "}
                </label>
                <input
                  className={styles.input}
                  type="text"
                  name="surname"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.contactContainer}>
                <label className={styles.label} htmlFor="phone">
                  Телефон:
                </label>
                <input
                  className={styles.input}
                  type="tel"
                  name="phone"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.contactContainer}>
                <label className={styles.label} htmlFor="email">
                  Email:
                </label>
                <input
                  className={styles.input}
                  type="email"
                  name="email"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.address}>
              <label className={styles.radio}>
                <input
                  className={styles.radioButton}
                  type="radio"
                  name="deliveryType"
                  value="np"
                  checked={formData.deliveryType === "np"}
                  onChange={handleChange}
                />
                <p>Нова пошта</p>
              </label>
              <label className={styles.radio}>
                <input
                  className={styles.radioButton}
                  type="radio"
                  name="deliveryType"
                  value="self"
                  checked={formData.deliveryType === "self"}
                  onChange={handleChange}
                />
                Самовивіз м.Лубни
              </label>

              {formData.deliveryType === "np" && (
                <div className={styles.nP}>
                  <select
                    className={styles.input}
                    name="regionRef"
                    onChange={handleRegionChange}
                    required
                  >
                    <option value="">Оберіть область</option>
                    {regions?.map((region) => (
                      <option key={region.Ref} value={region.Ref}>
                        {region.Description}
                      </option>
                    ))}
                  </select>

                  <select
                    className={styles.input}
                    name="cityRef"
                    onChange={handlerCityChange}
                    required
                  >
                    <option value="">Оберіть місто</option>
                    {cities?.map((city) => (
                      <option key={city.Ref} value={city.Ref}>
                        {city.Description}
                      </option>
                    ))}
                  </select>

                  <select
                    className={styles.input}
                    name="warehousesRef"
                    onChange={handleChange}
                    required
                  >
                    <option value="">Оберіть відділення</option>
                    {warehouses?.map((warehouse) => (
                      <option key={warehouse.Ref} value={warehouse.Ref}>
                        {warehouse.Description}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
          <button className={styles.button} type="submit">
            Oплата через LiqPay
          </button>
          <ToastContainer position="top-center" autoClose={5000} />
        </form>
      )}
    </div>
  );
};
export default LiqPayCheckout;
