import React from "react";
import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import "./index.css";
import "./css/style.css";
import { useAuth } from "./store/auth";
import Login from "./pages/auth/login";
import NotFound from "./pages/auth/404";
import Dashboard from "./pages/admin/dashboard";
import Kost from "./pages/admin/kost";
import DataKost from "./pages/admin/dataKost";
import Beranda from "./pages/users/beranda";
import Tagihan from "./pages/users/tagihan";
import Riwayat from "./pages/users/riwayat";
import Profil from "./pages/users/profil";
import Pembayaran from "./pages/users/pembayaran";

function App() {
  const navigate = useNavigate();
  axios.defaults.baseURL = import.meta.env.VITE_API_URL;

  const { loginResponse } = useAuth();
  let role;
  let decoded;

  if (loginResponse) {
    const token = loginResponse;

    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    decoded = jwtDecode(token);

    const currentTime = Date.now() / 1000;
    if (decoded.exp < currentTime) {
      localStorage.removeItem("eKost");
      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 100);
    }
  }

  role = decoded?.isAdmin;

  if (role === 1) {
    return (
      <>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/kost/:id" element={<Kost />} />
          <Route path="/data-kost/" element={<DataKost />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </>
    );
  }

  if (role === 0) {
    return (
      <>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/tagihan" element={<Tagihan />} />
          <Route path="/riwayat" element={<Riwayat />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/pembayaran" element={<Pembayaran />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </>
    );
  }

  return (
    <>
      <Routes>
        <Route exact path="/" element={<Login />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
