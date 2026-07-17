import React, { useEffect, useState } from "react";
import Layout from "../../components/moleculs/layout";
import BreadCrumbs from "../../components/atoms/breadCrumbs";
import axios from "axios";
import { useParams } from "react-router-dom";

const BULAN = {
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

const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n || 0);

const StatusBadge = ({ status }) => {
  const map = {
    lunas: "bg-green-100 text-green-700 border-green-200",
    nunggak: "bg-red-100 text-red-700 border-red-200",
    belum_bayar: "bg-yellow-100 text-yellow-700 border-yellow-200",
  };
  const label = {
    lunas: "Lunas",
    nunggak: "Nunggak",
    belum_bayar: "Belum Bayar",
  };
  return (
    <span
      className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${
        map[status] || "bg-gray-100 text-gray-700 border-gray-200"
      }`}
    >
      {label[status] || status || "-"}
    </span>
  );
};

const Riwayat = ({ riwayat }) => (
  <div className="flex flex-wrap gap-1.5 mt-2">
    {riwayat.map((r, i) => (
      <div
        key={i}
        className="tooltip"
        data-tip={
          r.status === "lunas"
            ? `Dibayar ${new Date(r.tanggalPembayaran).toLocaleDateString("id-ID")}`
            : "Belum dibayar"
        }
      >
        <div
          className={`w-8 h-8 rounded-md flex items-center justify-center text-[10px] font-semibold border
            ${
              r.status === "lunas"
                ? "bg-green-50 border-green-200 text-green-600"
                : "bg-red-50 border-red-200 text-red-500"
            }`}
        >
          {BULAN[r.bulan]}
        </div>
      </div>
    ))}
  </div>
);

// Baris ringkas penghuni — dipakai di dalam card
const PenghuniRow = ({ p }) => (
  <div className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-gray-50 transition-colors">
    <div className="avatar placeholder shrink-0">
      <div className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center">
        <span className="text-xs font-bold">
          {p.fullname?.charAt(0).toUpperCase()}
        </span>
      </div>
    </div>
    <div className="min-w-0 flex-1">
      <p className="font-semibold text-sm text-gray-900 capitalize leading-tight truncate">
        {p.fullname}
      </p>
      <p className="text-xs text-gray-500 mt-0.5">
        Jatuh tempo: {p.jatuhTempo}
      </p>
    </div>
    <StatusBadge status={p.pembayaran.statusRingkas} />
  </div>
);

// Detail lengkap — cuma dipakai di dalam modal
const PenghuniDetail = ({ p }) => (
  <div className="rounded-lg bg-white p-4 border border-gray-200 shadow-sm">
    <div className="flex items-start justify-between gap-2">
      <div className="flex items-center gap-3">
        <div className="avatar placeholder">
          <div className="bg-blue-100 text-blue-600 rounded-full w-10 h-10 flex items-center justify-center">
            <span className="text-sm font-bold">
              {p.fullname?.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-900 capitalize leading-tight">
            {p.fullname}
          </p>
          <p className="text-xs text-gray-500 capitalize mt-0.5">
            {p.gender} · Masuk{" "}
            {new Date(p.tanggalMasuk).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
      <StatusBadge status={p.pembayaran.statusRingkas} />
    </div>

    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-xs text-gray-500">
      <span className="bg-gray-50 px-2 py-1 rounded border border-gray-100">
        Sudah bayar:{" "}
        <b className="text-gray-800">{p.pembayaran.totalSudahBayar}</b>
      </span>
      <span className="bg-gray-50 px-2 py-1 rounded border border-gray-100">
        Nunggak:{" "}
        <b
          className={
            p.pembayaran.totalNunggak > 0 ? "text-red-600" : "text-gray-800"
          }
        >
          {p.pembayaran.totalNunggak}
        </b>
      </span>
      <span className="bg-gray-50 px-2 py-1 rounded border border-gray-100">
        Jatuh tempo: <b className="text-gray-800">tgl {p.jatuhTempo}</b>
      </span>
    </div>

    <div className="mt-3">
      <p className="text-xs font-medium text-gray-400 mb-1">
        Riwayat Bulan Ini
      </p>
      <Riwayat riwayat={p.pembayaran.riwayat} />
    </div>
  </div>
);

const KamarModal = ({ kamar }) => {
  const modalId = `modal-kamar-${kamar.id}`;
  return (
    <dialog id={modalId} className="modal">
      <div className="modal-box bg-white max-w-lg shadow-xl border border-gray-100">
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost text-gray-500 absolute right-4 top-4">
            ✕
          </button>
        </form>
        <h3 className="font-bold text-lg text-gray-900 mb-1">{kamar.name}</h3>
        {kamar.harga > 0 && (
          <p className="text-sm text-gray-500 mb-4">
            {formatRupiah(kamar.harga)}/bulan
          </p>
        )}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 pb-2">
          {kamar.penghuni.map((p) => (
            <PenghuniDetail key={p.id} p={p} />
          ))}
        </div>
      </div>
      <form method="dialog" className="modal-backdrop bg-black/20">
        <button>close</button>
      </form>
    </dialog>
  );
};

const MAX_VISIBLE = 2;

const KamarCard = ({ kamar }) => {
  const penghuni = kamar.penghuni || [];
  const isEmpty = penghuni.length === 0;
  const anyNunggak = kamar.statusRingkasKamar === "nunggak";
  const visible = penghuni.slice(0, MAX_VISIBLE);
  const hiddenCount = penghuni.length - visible.length;
  const modalId = `modal-kamar-${kamar.id}`;

  return (
    <div
      className={`rounded-xl border p-4 h-full flex flex-col transition-all shadow-sm
        ${isEmpty ? "bg-gray-50 border-gray-300 border-dashed" : "bg-white border-gray-200"}
        ${anyNunggak ? "ring-1 ring-red-400 border-red-400" : "hover:shadow-md hover:border-gray-300"}`}
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
        <h3 className="font-bold text-base text-gray-900">{kamar.name}</h3>
        {kamar.harga > 0 && (
          <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
            {formatRupiah(kamar.harga)}/bln
          </span>
        )}
      </div>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center flex-1 py-8 text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 mb-2 opacity-60"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
            />
          </svg>
          <span className="text-sm font-medium">Kamar Kosong</span>
        </div>
      ) : (
        <>
          <div className="space-y-1 flex-1">
            {visible.map((p) => (
              <PenghuniRow key={p.id} p={p} />
            ))}
          </div>

          <button
            type="button"
            className="mt-4 w-full py-2 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            onClick={() => document.getElementById(modalId).showModal()}
          >
            {hiddenCount > 0
              ? `+${hiddenCount} Lainnya · Lihat Semua`
              : "Lihat Detail Kamar"}
          </button>

          <KamarModal kamar={kamar} />
        </>
      )}
    </div>
  );
};

const SummaryStat = ({ label, value, tone }) => (
  <div className="rounded-xl border border-gray-200 bg-white px-5 py-4 flex-1 min-w-[140px] shadow-sm">
    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
      {label}
    </p>
    <p className={`text-2xl font-bold mt-1.5 ${tone || "text-gray-900"}`}>
      {value}
    </p>
  </div>
);

const Kost = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  const getData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/kamarbykost/${id}`);
      setData(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  const kamarList = data?.kamar || [];
  const totalKamar = kamarList.length;
  const totalTerisi = kamarList.filter((k) => k.penghuni?.length > 0).length;
  const totalPenghuni = kamarList.reduce(
    (acc, k) => acc + (k.penghuni?.length || 0),
    0,
  );
  const totalNunggak = kamarList.reduce(
    (acc, k) =>
      acc +
      (k.penghuni?.filter((p) => p.pembayaran.statusRingkas === "nunggak")
        .length || 0),
    0,
  );

  return (
    <Layout>
      <div className="min-h-screen">
        <BreadCrumbs
          breadcrumbs={[
            { name: "Dashboard", link: "/" },
            { name: "Kost", link: "/" },
            { name: data?.name || "Detail" },
          ]}
        />

        {loading && (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-blue-600" />
          </div>
        )}

        {!loading && data && (
          <div className="space-y-6 mt-4">
            <div className="flex flex-wrap gap-4">
              <SummaryStat label="Total Kamar" value={totalKamar} />
              <SummaryStat
                label="Kamar Terisi"
                value={`${totalTerisi} / ${totalKamar}`}
                tone="text-blue-600"
              />
              <SummaryStat label="Total Penghuni" value={totalPenghuni} />
              <SummaryStat
                label="Status Nunggak"
                value={totalNunggak}
                tone={totalNunggak > 0 ? "text-red-600" : "text-green-600"}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 auto-rows-fr pt-4 border-t border-gray-100">
              {kamarList.map((kamar) => (
                <KamarCard key={kamar.id} kamar={kamar} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Kost;
