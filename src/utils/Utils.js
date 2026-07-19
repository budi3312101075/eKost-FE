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
  belum_bayar: {
    label: "Belum Bayar",
    tone: "text-warning",
    bg: "bg-warning/15",
    ring: "ring-warning/30",
  },
};
