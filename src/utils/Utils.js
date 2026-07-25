import resolveConfig from "tailwindcss/resolveConfig";
import tailwindConfigFile from "@tailwindConfig";
import { useAuth } from "../store/auth";
import { jwtDecode } from "jwt-decode";
import { v4 as uuidv4 } from "uuid";

export const tailwindConfig = () => {
  return resolveConfig(tailwindConfigFile);
};

export const hexToRGB = (h) => {
  let r = 0;
  let g = 0;
  let b = 0;
  if (h.length === 4) {
    r = `0x${h[1]}${h[1]}`;
    g = `0x${h[2]}${h[2]}`;
    b = `0x${h[3]}${h[3]}`;
  } else if (h.length === 7) {
    r = `0x${h[1]}${h[2]}`;
    g = `0x${h[3]}${h[4]}`;
    b = `0x${h[5]}${h[6]}`;
  }
  return `${+r},${+g},${+b}`;
};

export const formatValue = (value) =>
  Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumSignificantDigits: 3,
    notation: "compact",
  }).format(value);

export const formatThousands = (value) =>
  Intl.NumberFormat("en-US", {
    maximumSignificantDigits: 3,
    notation: "compact",
  }).format(value);

export const detailUser = () => {
  const { loginResponse } = useAuth();

  if (!loginResponse) {
    return {
      idUser: null,
      username: "Guest",
      fullname: "Guest",
      role: "Guest",
    };
  }

  try {
    return jwtDecode(loginResponse);
  } catch (error) {
    console.error("Invalid token", error);
    return {
      idUser: null,
      username: "Guest",
      fullname: "Guest",
      role: "Guest",
    };
  }
};

export const generateUUID = () => {
  return uuidv4();
};

export const sanitizePathName = (value = "") => {
  return value
    .toString()
    .trim()
    .replace(/[\\\/:*?"<>|]/g, "-");
};

export const formatRupiah = (value) => {
  if (value === undefined || value === null || value === "") return "";
  const clean = String(value).replace(/[^0-9]/g, "");
  if (!clean) return "";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(clean);
};

export const statusMap = {
  lunas: {
    label: "Lunas",
    tone: "text-success",
    bg: "bg-success/15",
    ring: "ring-success/30",
  },
  menunggu_konfirmasi: {
    label: "Menunggu Konfirmasi",
    tone: "text-warning",
    bg: "bg-warning/15",
    ring: "ring-warning/30",
  },
  nunggak: {
    label: "Nunggak",
    tone: "text-error",
    bg: "bg-error/15",
    ring: "ring-error/30",
  },
  ditolak: {
    label: "Ditolak",
    tone: "text-error",
    bg: "bg-error/15",
    ring: "ring-error/30",
  },
};

export const BULAN_LABEL = {
  "01": "Januari",
  "02": "Februari",
  "03": "Maret",
  "04": "April",
  "05": "Mei",
  "06": "Juni",
  "07": "Juli",
  "08": "Agustus",
  "09": "September",
  10: "Oktober",
  11: "November",
  12: "Desember",
};

export const statusBadge = (statusAdmin) => {
  const s = (statusAdmin || "").toLowerCase().trim();
  if (s === "selesai" || s === "lunas") {
    return { label: "Lunas", className: "bg-green-100 text-green-700" };
  }
  if (s === "nunggak") {
    return { label: "Nunggak", className: "bg-amber-100 text-amber-700" };
  }
  if (s === "ditolak") {
    return { label: "Ditolak", className: "bg-red-100 text-red-700" };
  }
  return {
    label: "Menunggu Konfirmasi",
    className: "bg-blue-100 text-blue-700",
  };
};
