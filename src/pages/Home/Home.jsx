import styles from "../Home/Home.module.css";
import { NavLink } from "react-router-dom";
import logo from "../../assets/image/logo.png";
import imageOne from "../../assets/image/image1.jpg";
import imageTwo from "../../assets/image/pastela1.png";
import imageThree from "../../assets/image/2.jpg";
import mediumZoom from "medium-zoom";
import { useContext, useEffect, useState } from "react";
import Footer from "../../components/Footer/Footer";
import { ThemeContext } from "../../context/ThemeContext";
import { BsMoonFill } from "react-icons/bs";
import { LuSun } from "react-icons/lu";

const Home = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  useEffect(() => {
    const zoom = mediumZoom(".zoomable", {
      margin: 20,
      background: "#00000080",
      scrollOffset: 0,
    });
    return () => zoom.detach();
  }, []);

  return (
    <>
      <div className={styles.container}></div>
      <div className={styles.buttonSection}>
        <button onClick={toggleTheme}>
          {theme === "light" ? (
            <BsMoonFill className={styles.buttonMoon} />
          ) : (
            <LuSun className={styles.buttonSun} />
          )}
        </button>
      </div>

      <h1 className={styles.title}>
        🔥 MEAT-UP SNACKS - натуральні м’ясні снеки преміум якості
      </h1>
      <p className={styles.text}>
        Ми виробляємо продукцію, яка поєднує натуральний склад, яскравий смак і
        максимальну користь.
      </p>
      <NavLink to="/">
        <img src={logo} alt="logo" className={styles.img} />
      </NavLink>
      <div className={styles.flex}>
        <div className={styles.hero}>
          <ul className={styles.heroUl}>
            Наші джерки, ковбаски та пастила — це:
            <li className={styles.heroLi}>✔️ 100% натуральне м’ясо</li>
            <li className={styles.heroLi}>✔️ пряні авторські маринади</li>
            <li className={styles.heroLi}>
              ✔️ сушіння при низьких температурах
            </li>
            <li className={styles.heroLi}>
              ✔️ без консервантів та підсилювачів смаку
            </li>
            <li className={styles.heroLi}>
              ✔️ зручно брати з собою у дорогу, на роботу, у спортзал або на
              відпочинок
            </li>
          </ul>
          <img
            className={`${styles.image} zoomable`}
            src={imageOne}
            alt="Image"
          />
          <ul className={styles.heroUl}>
            Наші снеки — це не просто перекус. Це ідеальний варіант для тих, хто
            цінує:
            <li className={styles.heroLi}>✔️ здорове харчування </li>
            <li className={styles.heroLi}>✔️ якісний білок</li>
            <li className={styles.heroLi}>✔️ справжній натуральний смак</li>
          </ul>
        </div>
      </div>
      <div></div>
      <div className={styles.hero}>
        <img className={`${styles.image} zoomable`} src={imageTwo} />
        <ul className={styles.heroUl}>
          У нас ти знайдеш:
          <li className={styles.heroLi}>🥩 джерки з курятини та свинини</li>
          <li className={styles.heroLi}>🌶 пряні та гострі варіанти</li>
          <li className={styles.heroLi}>🧂 класичні солоні снеки</li>
          <li className={styles.heroLi}>🍭 фруктова пастила</li>
          <li className={styles.heroLi}>🚚 Швидка доставка по всій Україні.</li>
          <li className={styles.heroLi}>
            Замовляй у два кліки — і свіжі снеки вже прямують до тебе.
          </li>
          <li className={styles.heroLi}>
            Якість, яку ти відчуєш з першого шматочка.
          </li>
        </ul>
        <img className={`${styles.image} zoomable`} src={imageThree} />
      </div>
      <div></div>
      <Footer />
    </>
  );
};
export default Home;
