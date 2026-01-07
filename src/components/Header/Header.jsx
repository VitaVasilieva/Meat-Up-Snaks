import { Link, NavLink, useNavigate } from "react-router-dom";
import { SlBasket } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";

import styles from "../Header/Header.module.css";
import { useAuth } from "../../../context/AuthContexts";

const Header = () => {
  const { role, logout } = useAuth();
  const text = [
    { text: "Вітаємо в нашому магазині!" },
    { text: "Скоріше замовляй смаколики!" },
    { text: "Смакуй усією сім'єю!" },
  ];
  const movingText = [...text, ...text];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.container}>
          <div className={styles.wrapper}>
            {movingText.map(({ text, color }, index) => (
              <p className={styles.texts} key={index}>
                {text}
              </p>
            ))}
          </div>
        </div>
        <div className={styles.link}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? styles.active : styles.pending
            }
          >
            Головна
          </NavLink>
          {/* <NavLink to="/">
            <img src="./logo.png" alt="logo" className={styles.img} />
          </NavLink> */}
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive ? styles.active : styles.pending
            }
          >
            Продукція
          </NavLink>
        </div>
        <div className={styles.icons}>
          <div className={styles.adminLink}>
            {role === "admin" && (
              <Link to="/admin" className={styles.admin}>
                Admin
              </Link>
            )}
            {role === "admin" && (
              <button onClick={logout} className={styles.buttonAdmin}>
                Вийти
              </button>
            )}
          </div>
        </div>
        <div className={styles.linkContainer}>
          <NavLink
            title="Реєстрація, Вхід"
            to="/login"
            className={({ isActive }) =>
              isActive ? styles.active : styles.pending
            }
          >
            <CgProfile className={styles.icon} />
          </NavLink>
          <NavLink
            to="/bag"
            className={({ isActive }) =>
              isActive ? styles.active : styles.pending
            }
          >
            <SlBasket className={styles.icon} />
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? styles.active : styles.pending
            }
          >
            <CgProfile className={styles.icon} />
          </NavLink>
        </div>
      </nav>
    </header>
  );
};
export default Header;
