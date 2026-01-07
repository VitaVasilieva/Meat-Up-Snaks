// Profile.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Bag from "../Bag/Bag.jsx";
import { SlBasket } from "react-icons/sl";
import { useAuth } from "../../../context/AuthContexts.jsx";
import styles from "../Profile/Profile.module.css";
import { IoBag } from "react-icons/io5";
import AOS from "aos";
import profile from "../../assets/image/Profile.webp";
import Footer from "../../components/Footer/Footer.jsx";

axios.defaults.withCredentials = true;

const Profile = () => {
  const { logout, user } = useAuth();
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    AOS.init({ duration: 3000 });
  }, []);

  // useEffect(() => {
  //   if (!token) {
  //     navigate("/"); // якщо не авторизований
  //     return;
  //   }

  //   const fetchProfile = async () => {
  //     try {
  //       const res = await axios.get("http://localhost:3000/api/auth/me", {
  //         headers: { Authorization: `Bearer ${token}` },
  //       });
  //       setUser(res.data);
  //     } catch (err) {
  //       console.log(err);
  //       navigate("/login");
  //     }
  //   };

  //   fetchProfile();
  // }, [token, navigate]);

  // const handleLogout = () => {
  //   localStorage.removeItem("token");
  //   localStorage.removeItem("role");
  //   window.location.reload();
  //   navigate("/");
  // };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // if (!user) return <p>Loading profile...</p>;

  return (
    <>
      <div>
        <h1 className={styles.title}>Профіль користувача</h1>

        <div className={styles.container}>
          <div data-aos="fade-right">
            <img className={styles.img} src={profile} />
          </div>
          <div data-aos="fade-left">
            <h2 className={styles.titleEmail}>
              Вітаємо в особистому кабінеті, {user?.email}
            </h2>
            <div className={styles.textContainer}>
              <p className={styles.text}>
                Рада бачити тебе в клубі справжніх гурманів 🥩
              </p>
              <p className={styles.text}>
                Перевір свої замовлення або додай щось новеньке до кошика.
              </p>
              <p className={styles.text}>Свіжі снеки вже чекають!</p>
            </div>
            {/* <p>Роль: {user.role}</p> */}
            <div className={styles.bagContainer}>
              <h3 className={styles.bagTitle}>
                Тут ти можеш зробити своїх замовлення, повторити улюблені
                покупки.
              </h3>
              <p className={styles.bagText}>
                Нагадуємо: чим раніше замовиш — тим швидше отримаєш свіженьке
                м’ясце 😉
              </p>
              <div className={styles.buttonBag}>
                <button
                  className={styles.button}
                  onClick={() => setVisible(!visible)}
                >
                  <IoBag />
                </button>
              </div>
            </div>
          </div>
          {visible && (
            <div className={styles.overlay}>
              <div className={styles.modal}>
                <button onClick={() => setVisible(false)}>X</button>
                <Bag currentUser={user} />
              </div>
            </div>
          )}
        </div>
        <div className={styles.buttonContainer}>
          <button className={styles.buttonLogout} onClick={handleLogout}>
            Вийти
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
