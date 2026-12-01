import React, { useEffect, useState } from "react";
import axios from "axios";
import { CheckCircle2, ReceiptText } from "lucide-react";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import LoadingMobile from "../../components/atoms/LoadingMobile";
import { useUserProvider } from "../../utils/UserContext";
import { formatRupiah, statusBadge } from "../../utils/Utils";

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

const getStatusTagihan = (t) => {
  if (!t.sudahDiajukan) {
    return { label: "Belum Dibayar", className: "bg-amber-100 text-amber-700" };
  }
  return statusBadge(t.statusAdmin);
};

const Tagihan = () => {
  const { user } = useUserProvider();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const getData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/tagihanPembayaran");
      setData(res.data.data || null);
    } catch (error) {
      console.log(error);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (loading) {
    return <LoadingMobile />;
  }

  const tagihan = data?.tagihan || [];

  return (
    <LayoutMobile tab="tagihan" user={user}>
      <div className="px-4 py-4 space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-content p-4 shadow-lg shadow-primary/20">
          <div className="flex items-center justify-between">
            <p className="text-xs opacity-80">Total tagihan belum lunas</p>
            <span className="badge badge-ghost bg-white/15 border-white/20 text-primary-content font-medium">
              {data?.namaKamar || "-"}
            </span>
          </div>
          <p className="font-bold text-2xl mt-1">
            {formatRupiah(data?.totalTagihan || 0)}
          </p>
          <p className="text-xs opacity-80 mt-1">
            {data?.jumlahBulan || 0} bulan belum lunas
          </p>
        </div>

        <div>
          <h2 className="font-bold text-sm mb-2">Rincian Tagihan</h2>

          {tagihan.length === 0 ? (
            <div className="rounded-2xl bg-base-100 border border-base-300 p-6 flex flex-col items-center gap-2 text-center">
              <CheckCircle2 className="text-success" size={36} />
              <p className="font-semibold text-sm">Semua tagihan sudah lunas</p>
              <p className="text-xs text-base-content/60">
                Tidak ada tagihan yang perlu dibayar saat ini.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {tagihan.map((t) => {
                const status = getStatusTagihan(t);
                return (
                  <div
                    key={`${t.tahun}-${t.bulan}`}
                    className="rounded-xl bg-base-100 border border-base-300 p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                          <ReceiptText size={20} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm">
                            {BULAN_LABEL[t.bulan] || t.bulan} {t.tahun}
                          </p>
                          <p className="text-xs text-base-content/60">
                            Jatuh tempo tgl {t.jatuhTempo}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-bold text-sm">
                          {formatRupiah(t.harga)}
                        </p>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-full text-[10px] font-bold whitespace-nowrap ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </div>
                    </div>

                    {t.commentAdmin && (
                      <p className="mt-2 text-xs rounded-lg bg-base-200 p-2 text-base-content/70 break-words">
                        <span className="font-semibold">Catatan admin: </span>
                        {t.commentAdmin}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </LayoutMobile>
  );
};

export default Tagihan;
