import React from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  User,
  Mail,
  Phone,
  Home,
  DoorOpen,
  CalendarDays,
  LogOut,
  ChevronRight,
} from "lucide-react";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import { useUserProvider } from "../../utils/UserContext";
import LoadingMobile from "../../components/atoms/LoadingMobile";
import { useThemeProvider } from "../../utils/ThemeContext";

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 py-3">
    <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
      <Icon size={16} />
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-xs text-base-content/50">{label}</p>
      <p className="text-sm font-medium truncate capitalize">{value || "-"}</p>
    </div>
  </div>
);

const Profil = () => {
  const { user, loading } = useUserProvider();
  const { currentTheme, changeCurrentTheme } = useThemeProvider();
  const navigate = useNavigate();

  if (loading || !user) {
    return <LoadingMobile />;
  }

  const isDark = currentTheme === "dark";

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Keluar akun?",
      text: "Kamu perlu login lagi untuk mengakses aplikasi.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, keluar",
      cancelButtonText: "Batal",
      confirmButtonColor: "#dc2626",
    });

    if (result.isConfirmed) {
      localStorage.removeItem("eKost");
      delete window.axios?.defaults?.headers?.common?.["Authorization"];
      navigate("/", { replace: true });
      window.location.reload();
    }
  };

  return (
    <LayoutMobile tab="profil" user={user}>
      <div className="px-4 py-4 space-y-4">
        {/* Header profil */}
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-content p-5 flex flex-col items-center text-center shadow-lg shadow-primary/20">
          <div className="w-16 h-16 rounded-full bg-white/15 border-2 border-white/30 flex items-center justify-center text-2xl font-bold mb-3">
            {user?.fullname?.charAt(0).toUpperCase()}
          </div>
          <p className="font-bold text-lg capitalize leading-tight">
            {user?.fullname}
          </p>
          <p className="text-xs opacity-80">@{user?.username}</p>
        </div>

        {/* Info kost & kamar */}
        <div>
          <h2 className="font-bold text-sm mb-1 px-1">Informasi Kost</h2>
          <div className="rounded-2xl bg-base-100 border border-base-300 px-4 divide-y divide-base-300">
            <InfoRow icon={Home} label="Kost" value={user?.nameKost} />
            <InfoRow icon={DoorOpen} label="Kamar" value={user?.nameKamar} />
            <InfoRow
              icon={CalendarDays}
              label="Jatuh Tempo"
              value={user?.jatuhTempo ? `Tanggal ${user.jatuhTempo}` : "-"}
            />
          </div>
        </div>

        {/* Info akun */}
        <div>
          <h2 className="font-bold text-sm mb-1 px-1">Informasi Akun</h2>
          <div className="rounded-2xl bg-base-100 border border-base-300 px-4 divide-y divide-base-300">
            <InfoRow icon={User} label="Nama Lengkap" value={user?.fullname} />
            <InfoRow icon={Mail} label="Email" value={user?.email} />
            <InfoRow icon={Phone} label="No. Telepon" value={user?.phone} />
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between rounded-2xl bg-error/10 border border-error/20 px-4 py-3 text-error"
        >
          <span className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-error/15 flex items-center justify-center">
              <LogOut size={16} />
            </span>
            <span className="text-sm font-semibold">Keluar Akun</span>
          </span>
          <ChevronRight size={18} />
        </button>

        <div className="h-4" />
      </div>
    </LayoutMobile>
  );
};

export default Profil;
