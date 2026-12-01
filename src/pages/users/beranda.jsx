import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import { formatRupiah, statusMap } from "../../utils/Utils";
import { BellRing, ChevronRight, History, ReceiptText } from "lucide-react";
import { useUserProvider } from "../../utils/UserContext";
import LoadingMobile from "../../components/atoms/LoadingMobile";

const BULAN_LABEL = {
  "01": "Jan",
  "02": "Feb",
  "03": "Mar",
  "04": "Apr",
  "05": "Mei",
  "06": "Jun",
  "07": "Jul",
  "08": "Agu",
  "09": "Sep",
  10: "Okt",
  11: "Nov",
  12: "Des",
};

const mapStatusAdminToKey = (statusAdmin) => {
  const s = (statusAdmin || "").toLowerCase().trim();
  if (s === "lunas") return "lunas";
  if (s === "ditolak") return "ditolak";
  return "menunggu_konfirmasi";
};

const Beranda = () => {
  const { user, loading, refetchUser } = useUserProvider();
  const [riwayat, setRiwayat] = useState([]);
  const [loadingRiwayat, setLoadingRiwayat] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      refetchUser();
    }
  }, []);

  useEffect(() => {
    const fetchRiwayat = async () => {
      setLoadingRiwayat(true);
      try {
        const res = await axios.get("/riwayatPembayaran");
        setRiwayat((res.data.data || []).slice(0, 3));
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingRiwayat(false);
      }
    };

    fetchRiwayat();
  }, []);

  if (loading || !user) {
    return <LoadingMobile />;
  }

  const status = statusMap[user?.statusPembayaranBulanIni];

  return (
    <>
      <LayoutMobile tab="home" user={user}>
        <div className="px-4 py-4 space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-content p-4 shadow-lg shadow-primary/20">
            <p className="text-xs opacity-80">Tinggal di</p>
            <p className="font-bold text-lg leading-tight capitalize">
              {user?.nameKost}
            </p>
            <div className="flex items-center justify-between mt-3">
              <span className="badge badge-ghost bg-white/15 border-white/20 text-primary-content font-medium">
                {user?.nameKamar}
              </span>
              <span className="text-xs opacity-80">
                Jatuh tempo tgl {user?.jatuhTempo}
              </span>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-4 ${status.bg} ${status.ring} ring-1`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-base-content/60">
                  Status pembayaran bulan ini
                </p>
                <p className={`font-bold text-lg ${status.tone}`}>
                  {status.label}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-base-content/60">Tagihan</p>
                <p className="font-bold text-base">
                  {formatRupiah(user?.tagihan)}
                </p>
              </div>
            </div>
            {user?.statusPembayaranBulanIni !== "lunas" && (
              <Link
                to="/pembayaran"
                className="btn btn-sm btn-primary w-full mt-3 rounded-xl"
              >
                Bayar Sekarang
              </Link>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Tagihan", icon: ReceiptText, link: "/pembayaran" },
              { label: "Riwayat", icon: History, link: "/riwayat" },
              {
                label: "Bantuan",
                icon: BellRing,
                link: "http://wa.me/6281927199463",
              },
            ].map((a) => (
              <Link
                key={a.label}
                to={a.link}
                className="rounded-2xl bg-base-100 border border-base-300 p-3 flex flex-col items-center gap-1.5"
              >
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <a.icon />
                </span>
                <span className="text-xs font-medium">{a.label}</span>
              </Link>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-sm">Riwayat Pembayaran</h2>
              <Link
                to="/riwayat"
                className="text-xs text-primary font-medium flex items-center gap-0.5"
              >
                Lihat semua <ChevronRight size={16} />
              </Link>
            </div>

            {loadingRiwayat && (
              <p className="text-xs text-base-content/50 text-center py-4">
                Memuat riwayat...
              </p>
            )}

            {!loadingRiwayat && riwayat.length === 0 && (
              <p className="text-xs text-base-content/50 text-center py-4">
                Belum ada riwayat pembayaran
              </p>
            )}

            {!loadingRiwayat && riwayat.length > 0 && (
              <div className="space-y-2">
                {riwayat.map((r) => {
                  const s = statusMap[mapStatusAdminToKey(r.status_admin)];
                  return (
                    <div
                      key={r.id}
                      className="flex items-center justify-between rounded-xl bg-base-100 border border-base-300 p-3"
                    >
                      <div>
                        <p className="font-semibold text-sm">
                          {BULAN_LABEL[r.bulan] || r.bulan} {r.tahun}
                        </p>
                        <p className="text-xs text-base-content/60">
                          {r.tanggal_pembayaran
                            ? new Date(r.tanggal_pembayaran).toLocaleDateString(
                                "id-ID",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                },
                              )
                            : "Belum dibayar"}
                        </p>
                      </div>
                      <span
                        className={`badge badge-sm font-medium ${s.tone} ${s.bg} border-0`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="h-4"></div>
        </div>
      </LayoutMobile>
    </>
  );
};

export default Beranda;
