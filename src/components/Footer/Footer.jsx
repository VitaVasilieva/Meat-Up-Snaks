import styles from "../Footer/Footer.module.css";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import Header from "../Header/Header";
import { BsTelegram } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { FaTiktok } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.nav}>
        <Link className={styles.navLink} to="/">
          Головна
        </Link>
        <Link className={styles.navLink} to="/shop">
          Продукція
        </Link>
        <Link className={styles.navLink} to="/">
          Про нас
        </Link>
      </div>
      <div>
        <img className={styles.logo} src={logo} />
        <div className={styles.link}>
          <Link to="https://www.tiktok.com/@11vita24" target="_blank">
            <FaTiktok className={styles.img} />
          </Link>
          <Link to="/" target="_blank">
            <BsInstagram className={styles.img} />
          </Link>
          <Link to="/" target="_blank">
            <BsTelegram className={styles.img} />
          </Link>
        </div>
      </div>

      <div>
        <Link
          className={styles.address}
          to="https://share.google/Z9pfa5CoR8NTkk4bT"
          target="_blank"
        >
          Адреса: Володимирський майдан, 20, Лубни, Полтавська область, Україна,
          37500
        </Link>
      </div>
    </footer>
  );
};
export default Footer;
