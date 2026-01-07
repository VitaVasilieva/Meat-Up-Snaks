import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContexts.jsx";
import PasswordStrength from "../../components/PasswordStrength/PasswordStrength.jsx";
import styles from "../Login/Login.module.css";
import { useEffect } from "react";
import AOS from "aos";
import { ToastContainer, toast } from "react-toastify";

import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import Footer from "../../components/Footer/Footer.jsx";

axios.defaults.withCredentials = true;
const Login = () => {
  const { login } = useAuth();
  const [loginData, setLoginData] = useState({ email: "", pass: "" });
  const [registerData, setRegisterData] = useState({ email: "", pass: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordLogin, setShowPasswordLogin] = useState(false);
  const navigate = useNavigate();

  //ефект випливання
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  //Глазік відкритий закритий
  const passwordOpenCloseRegister = () => {
    setShowPassword((prev) => !prev);
  };
  const passwordOpenCloseLogin = () => {
    setShowPasswordLogin((prev) => !prev);
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const validatePassword = (pass) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pass);
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };
  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
  };
  //cokis//
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateEmail(loginData.email)) {
      return setError("Не вірний формат email");
    }
    if (!validatePassword(loginData.pass)) {
      return setError(
        "Пароль повинен містити великі, малі літери та цифри (мін. 8)"
      );
    }
    try {
      await login(loginData.email, loginData.pass);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Помилка логіну");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateEmail(registerData.email)) {
      return setError("Не вірний формат email");
    }
    if (!validatePassword(registerData.pass)) {
      return setError(
        "Пароль повинен містити великі, малі літери та цифри (мін. 8)"
      );
    }
    try {
      await axios.post("http://localhost:3000/api/auth/register", registerData);

      toast.success("Реєстрація успішна! Увійдіть у свій профіль! ");
      //
      setRegisterData({ email: "", pass: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Помилка реєстрації");
    }
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.loginContainer} data-aos="zoom-in-left">
          <h2 className={styles.title}>Увійти у свій профіль</h2>

          <form onSubmit={handleLogin}>
            <div className={styles.formContainer}>
              <div className={styles.containerForm}>
                <label className={styles.label} htmlFor="email">
                  Ваша пошта:
                </label>
                <input
                  className={styles.input}
                  id="email"
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className={styles.containerForm}>
                <label className={styles.label} htmlFor="pass">
                  Пароль:
                </label>
                <input
                  className={styles.input}
                  id="pass"
                  type={showPasswordLogin ? "text" : "password"}
                  name="pass"
                  value={loginData.pass}
                  onChange={handleLoginChange}
                  required
                />
                <button
                  className={styles.buttonEyeLogin}
                  type="button"
                  onClick={passwordOpenCloseLogin}
                >
                  {showPasswordLogin ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>
              <button className={styles.button} type="submit">
                Увійти
              </button>
            </div>
            {error && <p style={{ color: "green" }}>{error}</p>}
          </form>
        </div>
        <div className={styles.loginContainer} data-aos="zoom-in-right">
          <h2 className={styles.title}>Зареєструватися</h2>
          <ToastContainer position="top-center" autoClose={5000} />

          <form onSubmit={handleRegister}>
            <div className={styles.formContainer}>
              <div className={styles.containerForm}>
                <label className={styles.label} htmlFor="em">
                  Ваша пошта:
                </label>
                <input
                  className={styles.input}
                  id="em"
                  type="email"
                  name="email"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div className={styles.containerForm}>
                <label className={styles.label} htmlFor="pas">
                  Пароль:
                </label>
                <input
                  className={styles.input}
                  id="pas"
                  type={showPassword ? "text" : "password"}
                  name="pass"
                  value={registerData.pass}
                  onChange={handleRegisterChange}
                  required
                />
                <button
                  className={styles.buttonEyeLogin}
                  type="button"
                  onClick={passwordOpenCloseRegister}
                >
                  {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>
              <div className={styles.passwordStrength}>
                {registerData.pass.length > 0 && (
                  <>
                    <PasswordStrength password={registerData.pass} />
                    <p className={styles.text}>
                      Мінімум 8 символів, малі літери, великі літери, цифри,
                      спецсимволи @$!%*?&{" "}
                    </p>
                  </>
                )}
              </div>
              <button className={styles.button} type="submit">
                Зареєструватися
              </button>
            </div>
          </form>
          {error && <p>{error}</p>}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
