import React from "react";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import { formatRupiah, statusMap } from "../../utils/Utils";
import { BellRing, ChevronRight, History, ReceiptText } from "lucide-react";

const dummyUser = {
  nama: "Budi Prayoga",
  kamar: "Kamar - 1",
  kost: "Kost Batam Center 1",
  jatuhTempo: 31,
  status: "nunggak",
  tagihan: 850000,
};

const dummyRiwayat = [
  { bulan: "Jun 2026", status: "lunas", tanggal: "11 Jul 2026" },
  { bulan: "Jul 2026", status: "belum_bayar", tanggal: null },
];

const Beranda = () => {
  const status = statusMap[dummyUser.status];

  return (
    <>
      <LayoutMobile tab="home" user={dummyUser}>
        <div className="px-4 py-4 space-y-4">
          {/* Kost / kamar card */}
          <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-content p-4 shadow-lg shadow-primary/20">
            <p className="text-xs opacity-80">Tinggal di</p>
            <p className="font-bold text-lg leading-tight">{dummyUser.kost}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="badge badge-ghost bg-white/15 border-white/20 text-primary-content font-medium">
                {dummyUser.kamar}
              </span>
              <span className="text-xs opacity-80">
                Jatuh tempo tgl {dummyUser.jatuhTempo}
              </span>
            </div>
          </div>

          {/* Payment status card */}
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
                  {formatRupiah(dummyUser.tagihan)}
                </p>
              </div>
            </div>
            {dummyUser.status !== "lunas" && (
              <button className="btn btn-sm btn-primary w-full mt-3 rounded-xl">
                Bayar Sekarang
              </button>
            )}
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Tagihan", icon: ReceiptText },
              { label: "Riwayat", icon: History },
              { label: "Bantuan", icon: BellRing },
            ].map((a) => (
              <button
                key={a.label}
                className="rounded-2xl bg-base-100 border border-base-300 p-3 flex flex-col items-center gap-1.5"
              >
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <a.icon />
                </span>
                <span className="text-xs font-medium">{a.label}</span>
              </button>
            ))}
          </div>

          {/* Riwayat pembayaran */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-sm">Riwayat Pembayaran</h2>
              <button className="text-xs text-primary font-medium flex items-center gap-0.5">
                Lihat semua <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-2">
              {dummyRiwayat.map((r, i) => {
                const s = statusMap[r.status];
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl bg-base-100 border border-base-300 p-3"
                  >
                    <div>
                      <p className="font-semibold text-sm">{r.bulan}</p>
                      <p className="text-xs text-base-content/60">
                        {r.tanggal || "Belum dibayar"}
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
          </div>

          {/* Spacer bawah agar kalau konten lebih panjang ada jarak ekstra sedikit */}
          <div className="h-4"></div>
        </div>
      </LayoutMobile>
    </>
  );
};

export default Beranda;
