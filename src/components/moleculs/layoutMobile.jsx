import React from "react";
import {
  House,
  ReceiptText,
  History,
  User,
  BellRing,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";

const NAV_ITEMS = [
  {
    key: "home",
    label: "Beranda",
    link: "/",
    icon: House,
  },
  {
    key: "tagihan",
    label: "Tagihan",
    link: "/tagihan",
    icon: ReceiptText,
  },
  {
    key: "riwayat",
    label: "Riwayat",
    link: "/riwayat",
    icon: History,
  },
  {
    key: "profil",
    label: "Profil",
    link: "/profil",
    icon: User,
  },
];

const PAYMENT_ITEM = {
  key: "pembayaran",
  label: "Bayar",
  link: "/pembayaran",
  icon: Wallet,
};

// ──────────────────────────────────────────────────────── Top bar (Fixed) ────────────────────────────────────────────
const TopNav = ({ active, user }) => (
  <header className="flex-none bg-base-200 z-10">
    {active === "home" && (
      <div className="flex items-center justify-between  py-3 px-5">
        <div>
          <p className="text-sm text-base-content/60">Selamat datang,</p>
          <h1 className="text-xl font-bold leading-tight capitalize">
            {user.fullname.split(" ")[0]} 👋
          </h1>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-base-100 flex items-center justify-center shadow-sm border border-base-300">
          <BellRing size={18} />
        </button>
      </div>
    )}
    {active === "tagihan" && (
      <div className="flex items-center justify-between bg-white py-3 px-5">
        <div>
          <p className="text-sm text-base-content/60">Tagihan</p>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-base-100 flex items-center justify-center shadow-sm border border-base-300">
          <ReceiptText size={18} />
        </button>
      </div>
    )}
    {active === "riwayat" && (
      <div className="flex items-center justify-between bg-white py-3 px-5">
        <div>
          <p className="text-sm text-base-content/60">Riwayat</p>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-base-100 flex items-center justify-center shadow-sm border border-base-300">
          <History size={18} />
        </button>
      </div>
    )}
    {active === "profil" && (
      <div className="flex items-center justify-between bg-white py-3 px-5">
        <div>
          <p className="text-sm text-base-content/60">Profil</p>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-base-100 flex items-center justify-center shadow-sm border border-base-300">
          <User size={18} />
        </button>
      </div>
    )}
    {active === "pembayaran" && (
      <div className="flex items-center justify-between bg-white py-3 px-5">
        <div>
          <p className="text-sm text-base-content/60">Pembayaran</p>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-base-100 flex items-center justify-center shadow-sm border border-base-300">
          <Wallet size={18} />
        </button>
      </div>
    )}
  </header>
);

// ──────────────────────────────────────── Bottom navigation bar (Fixed) ────────────────────────────────────────────
const NavItem = ({ item, isActive }) => {
  const Icon = item.icon;
  return (
    <Link
      to={item.link}
      className="flex flex-col items-center justify-center gap-1 py-2.5 relative flex-1"
    >
      {isActive && (
        <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />
      )}
      <span className={isActive ? "text-primary" : "text-base-content/45"}>
        <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
      </span>
      <span
        className={`text-[11px] font-medium ${
          isActive ? "text-primary" : "text-base-content/45"
        }`}
      >
        {item.label}
      </span>
    </Link>
  );
};

const BottomNav = ({ active }) => {
  const half = Math.ceil(NAV_ITEMS.length / 2);
  const leftItems = NAV_ITEMS.slice(0, half);
  const rightItems = NAV_ITEMS.slice(half);
  const isPaymentActive = active === PAYMENT_ITEM.key;

  return (
    <nav className="relative bg-base-100 border-t border-base-300 pb-[env(safe-area-inset-bottom)]">
      {/* Lekukan setengah lingkaran di belakang FAB */}
      <svg
        viewBox="0 0 100 20"
        preserveAspectRatio="none"
        className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-24 h-5 text-base-100"
        aria-hidden="true"
      >
        <path
          d="M0,0 H32 C42,0 40,20 50,20 C60,20 58,0 68,0 H100 V0 H0 Z"
          fill="currentColor"
          stroke="currentColor"
        />
      </svg>

      <div className="flex items-stretch">
        {leftItems.map((item) => (
          <NavItem key={item.key} item={item} isActive={active === item.key} />
        ))}

        {/* Spacer buat ruang FAB */}
        <div className="w-16 flex-none" />

        {rightItems.map((item) => (
          <NavItem key={item.key} item={item} isActive={active === item.key} />
        ))}
      </div>

      {/* FAB Pembayaran */}
      <Link
        to={PAYMENT_ITEM.link}
        className="absolute left-1/2 -translate-x-1/2 -top-6 flex flex-col items-center gap-1"
      >
        <span
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95
            ${
              isPaymentActive
                ? "bg-primary text-primary-content shadow-primary/40"
                : "bg-primary text-primary-content shadow-primary/30"
            }`}
        >
          <Wallet size={24} strokeWidth={2.2} />
        </span>
        <span
          className={`text-[11px] font-medium ${
            isPaymentActive ? "text-primary" : "text-base-content/60"
          }`}
        >
          {PAYMENT_ITEM.label}
        </span>
      </Link>
    </nav>
  );
};

// ──────────────────────────────────────── Root: mobile frame + Layout management ──────────────────────────────────
const LayoutMobile = (props) => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="relative w-full max-w-[420px] h-[100dvh] bg-base-200 flex flex-col overflow-hidden shadow-2xl">
        <TopNav active={props.tab} user={props.user} />
        <main className="flex-1 overflow-y-auto">{props.children}</main>
        <div className="flex-none">
          <BottomNav active={props.tab} />
        </div>
      </div>
    </div>
  );
};

export default LayoutMobile;
