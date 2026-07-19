import React, { useEffect, useMemo } from "react";
import { Route, Routes, useNavigate, useLocation } from "react-router-dom";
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
import PembayaranAdmin from "./pages/admin/pembayaranAdmin";
import DataPengguna from "./pages/admin/dataPengguna";

const TOKEN_CHECK_INTERVAL_MS = 60 * 1000;

const isTokenExpired = (token) => {
  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  axios.defaults.baseURL = import.meta.env.VITE_API_URL;

  const { loginResponse } = useAuth();

  const checkToken = () => {
    const tokenInStorage = localStorage.getItem("eKost");
    if (!tokenInStorage) {
      if (loginResponse) {
        delete axios.defaults.headers.common["Authorization"];
        navigate("/", { replace: true });
      }
      return;
    }

    if (isTokenExpired(tokenInStorage)) {
      localStorage.removeItem("eKost");
      delete axios.defaults.headers.common["Authorization"];
      navigate("/", { replace: true });
    }
  };

  useEffect(() => {
    checkToken();
  }, [location.pathname]);

  useEffect(() => {
    const interval = setInterval(checkToken, TOKEN_CHECK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [loginResponse]);

  const decoded = useMemo(() => {
    const tokenInStorage = localStorage.getItem("eKost");
    if (!tokenInStorage || !loginResponse) return null;
    if (isTokenExpired(tokenInStorage)) return null;
    try {
      return jwtDecode(tokenInStorage);
    } catch {
      return null;
    }
  }, [loginResponse, location.pathname]);

  if (decoded) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${loginResponse}`;
  }

  const role = decoded?.isAdmin;

  if (role === 1) {
    return (
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/kost/:id" element={<Kost />} />
        <Route path="/data-kost" element={<DataKost />} />
        <Route path="/pembayaran" element={<PembayaranAdmin />} />
        <Route path="/users" element={<DataPengguna />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    );
  }

  if (role === 0) {
    return (
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/tagihan" element={<Tagihan />} />
        <Route path="/riwayat" element={<Riwayat />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/pembayaran" element={<Pembayaran />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route exact path="/" element={<Login />} />
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
