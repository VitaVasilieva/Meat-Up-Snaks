// import { Route, Outlet, Navigate } from "react-router-dom";

// const PrivateRoute = () => {
//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");

//   if (!token || role !== "admin") {
//     return <Navigate to="/login" />;
//   }
//   return <Outlet />;
// };
// export default PrivateRoute;

// src/components/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContexts.jsx";

const PrivateRoute = () => {
  const { role, isAuthenticated, loading } = useAuth();

  // поки перевіряється авторизація (щоб не блимала сторінка)
  if (loading) {
    return <p>Завантаження...</p>;
  }

  // якщо користувач не залогінений або не адмін — перенаправляємо
  if (!isAuthenticated || role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  // якщо все добре — показуємо дочірні елементи (адмін панель)
  return <Outlet />;
};

export default PrivateRoute;
