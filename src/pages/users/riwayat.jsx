import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { Inbox, ImageOff, X } from "lucide-react";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import { useUserProvider } from "../../utils/UserContext";
import LoadingMobile from "../../components/atoms/LoadingMobile";

const BULAN_LABEL = {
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

// Samain sama logic mapStatusAdmin di backend: cuma "lunas" & "ditolak" yang khusus,
// selain itu dianggap masih menunggu konfirmasi.
const getStatusStyle = (statusAdmin) => {
  const s = (statusAdmin || "").toLowerCase().trim();
  if (s === "lunas") {
    return {
      label: "Lunas",
      tone: "text-success",
      bg: "bg-success/15",
      ring: "ring-success/30",
    };
  }
  if (s === "ditolak") {
    return {
      label: "Ditolak",
      tone: "text-error",
      bg: "bg-error/15",
      ring: "ring-error/30",
    };
  }
  return {
    label: "Menunggu Konfirmasi",
    tone: "text-warning",
    bg: "bg-warning/15",
    ring: "ring-warning/30",
  };
};

const RiwayatItem = ({ item, onPreview }) => {
  const style = getStatusStyle(item.status_admin);
  const buktiUrl = `${import.meta.env.VITE_IP_URL}/public/${item.bukti_pembayaran}`;

  return (
    <div
      className={`rounded-2xl border p-3 flex gap-3 ${style.bg} ${style.ring} ring-1`}
    >
      <button
        type="button"
        onClick={() => buktiUrl && onPreview(buktiUrl)}
        className="w-16 h-16 rounded-xl overflow-hidden bg-base-200 flex items-center justify-center shrink-0"
      >
        {buktiUrl ? (
          <img
            src={buktiUrl}
            alt="Bukti bayar"
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageOff size={20} className="text-base-content/40" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold text-sm">
            {BULAN_LABEL[item.bulan] || item.bulan} {item.tahun}
          </p>
          <span
            className={`badge badge-sm font-medium border-0 ${style.tone} ${style.bg} shrink-0`}
          >
            {style.label}
          </span>
        </div>
        <p className="text-xs text-base-content/60 mt-0.5">
          Diajukan {dayjs(item.tanggal_pembayaran).format("DD MMM YYYY, HH:mm")}
        </p>
        {item.comment_users && (
          <p className="text-xs text-base-content/70 mt-1.5 italic truncate">
            "{item.comment_users}"
          </p>
        )}
        {item.comment_admin && (
          <p className="text-xs text-error mt-1">
            Catatan admin: {item.comment_admin}
          </p>
        )}
      </div>
    </div>
  );
};

const ImagePreviewModal = ({ url, onClose }) => {
  if (!url) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center"
      >
        <X size={18} />
      </button>
      <img
        src={url}
        alt="Bukti bayar"
        className="max-w-full max-h-full rounded-xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

const Riwayat = () => {
  const { user, loading: loadingUser } = useUserProvider();
  const [riwayat, setRiwayat] = useState([]);
  const [loadingRiwayat, setLoadingRiwayat] = useState(true);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    const fetchRiwayat = async () => {
      setLoadingRiwayat(true);
      try {
        const res = await axios.get("/riwayatPembayaran");
        setRiwayat(res.data.data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingRiwayat(false);
      }
    };

    fetchRiwayat();
  }, []);

  if (loadingUser || !user) {
    return <LoadingMobile />;
  }

  return (
    <LayoutMobile tab="riwayat" user={user}>
      <div className="px-4 py-4 space-y-3">
        <h1 className="font-bold text-lg">Riwayat Pembayaran</h1>

        {loadingRiwayat && (
          <div className="flex items-center justify-center py-16 text-base-content/50 text-sm">
            Memuat riwayat...
          </div>
        )}

        {!loadingRiwayat && riwayat.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-base-content/40 gap-2">
            <Inbox size={32} />
            <p className="text-sm font-medium">Belum ada riwayat pembayaran</p>
          </div>
        )}

        {!loadingRiwayat && riwayat.length > 0 && (
          <div className="space-y-2.5">
            {riwayat.map((item) => (
              <RiwayatItem
                key={item.id}
                item={item}
                onPreview={setPreviewUrl}
              />
            ))}
          </div>
        )}

        <div className="h-4" />
      </div>

      <ImagePreviewModal url={previewUrl} onClose={() => setPreviewUrl(null)} />
    </LayoutMobile>
  );
};

export default Riwayat;
