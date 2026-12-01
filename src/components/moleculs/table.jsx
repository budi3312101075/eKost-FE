import React, { useState, useMemo, useEffect } from "react";
import {
  MdAdd,
  MdUpdate,
  MdEdit,
  MdCheckCircle,
  MdCancel,
  MdImageNotSupported,
  MdPendingActions,
  MdComment,
} from "react-icons/md";
import { TiDeleteOutline } from "react-icons/ti";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import axios from "axios";
import {
  ImagePreviewModal,
  ModalAddKamar,
  ModalUpdateKamar,
  ModalUpdateKost,
} from "../atoms/modal";
import { BULAN_LABEL, formatRupiah, statusBadge } from "../../utils/Utils";

export const KostTable = ({ data = [], loading, getData }) => {
  const [search, setSearch] = useState("");
  const [selectedData, setSelectedData] = useState({});
  const [expandedRows, setExpandedRows] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const toggleExpand = (id) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.lokasi?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const expandAll = () => {
    const allExpanded = {};
    paginatedData.forEach((item) => (allExpanded[item.id] = true));
    setExpandedRows(allExpanded);
  };

  const isAllExpanded =
    paginatedData.length > 0 &&
    paginatedData.every((item) => expandedRows[item.id]);

  // ── KOST ACTIONS ────────────────────────────────────────
  const deleteKost = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Konfirmasi Penghapusan",
        text: "Apakah Anda yakin ingin menghapus data kost ini?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Ya, Hapus",
        cancelButtonText: "Batal",
      });

      if (!result.isConfirmed) return;
      const response = await axios.delete(`/kost/${id}`);
      toast.success(response.data.message || "Deleted successfully");
      getData();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error.response?.data?.message || "Failed to delete data");
    }
  };

  // ── KAMAR ACTIONS ───────────────────────────────────────
  const deleteKamar = async (idKamar) => {
    try {
      const result = await Swal.fire({
        title: "Konfirmasi Penghapusan",
        text: "Apakah Anda yakin ingin menghapus data kamar ini?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Ya, Hapus",
        cancelButtonText: "Batal",
      });

      if (!result.isConfirmed) return;
      const response = await axios.delete(`/kamar/${idKamar}`);
      toast.success(response.data.message || "Deleted successfully");
      getData();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error.response?.data?.message || "Failed to delete data");
    }
  };

  return (
    <>
      <div className="bg-white p-3 sm:p-4 rounded-t-xl border-x border-t border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search Nama Kost or Lokasi..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={isAllExpanded ? () => setExpandedRows({}) : expandAll}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              isAllExpanded
                ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                : "bg-blue-50 text-blue-700 hover:bg-blue-100"
            }`}
          >
            {isAllExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-2 sm:p-3 w-8 sm:w-12"></th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-10 sm:w-16">
                  No
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider w-[28%]">
                  Nama Kost
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider w-[32%]">
                  Lokasi
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-20 sm:w-36">
                  Kamar
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-20 sm:w-28">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center h-[575px]">
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>
                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                <>
                  {/* DATA ROWS */}
                  {paginatedData.map((item, index) => (
                    <React.Fragment key={item.id}>
                      <tr
                        onClick={() => toggleExpand(item.id)}
                        className={`group cursor-pointer transition-colors duration-150 h-[51px] ${
                          expandedRows[item.id]
                            ? "bg-blue-50/40"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <td className="px-2 sm:px-3 text-center">
                          <svg
                            className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-300 ${
                              expandedRows[item.id]
                                ? "rotate-90 text-blue-500"
                                : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </td>

                        <td className="px-2 sm:px-3 text-xs sm:text-sm text-gray-400 text-center">
                          {(currentPage - 1) * itemsPerPage + index + 1}
                        </td>

                        <td
                          className="px-2 sm:px-3 truncate text-xs sm:text-sm text-gray-600 font-medium"
                          title={item.name}
                        >
                          {item.name}
                        </td>

                        <td
                          className="px-2 sm:px-3 truncate text-xs sm:text-sm text-gray-600"
                          title={item.lokasi}
                        >
                          {item.lokasi}
                        </td>

                        <td className="px-2 sm:px-3 text-center">
                          <span className="inline-flex items-center px-1.5 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-indigo-100 text-indigo-700 whitespace-nowrap">
                            {item.jumlahKamar}
                            <span className="hidden sm:inline">
                              &nbsp;Kamar
                            </span>
                          </span>
                        </td>

                        <td
                          className="px-2 sm:px-3 text-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                            <button
                              onClick={() => {
                                setSelectedData(item);
                                document
                                  .getElementById("ModalUpdateKost")
                                  .showModal();
                              }}
                              title="Edit Kost"
                              className="text-yellow-500 hover:text-yellow-700"
                            >
                              <MdEdit size={18} className="sm:size-5" />
                            </button>
                            <button
                              onClick={() => deleteKost(item.id)}
                              title="Delete Kost"
                              className="text-red-500 hover:text-red-700"
                            >
                              <TiDeleteOutline
                                size={20}
                                className="sm:size-6"
                              />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* EXPANDED DETAIL */}
                      {expandedRows[item.id] && (
                        <tr>
                          <td className="bg-gray-50/50"></td>

                          <td colSpan="5" className="p-0 bg-gray-50/50">
                            <div className="p-3 sm:p-6 overflow-hidden animate-fadeIn">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="h-px flex-1 bg-gray-200"></div>
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                  Daftar Kamar
                                </span>
                                <div className="h-px flex-1 bg-gray-200"></div>
                              </div>

                              <div className="flex justify-end gap-3 mb-4">
                                <button
                                  onClick={() => {
                                    setSelectedData(item.id);
                                    document
                                      .getElementById("ModalAddKamar")
                                      .showModal();
                                  }}
                                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow-md"
                                >
                                  <MdAdd className="text-lg" />
                                  Add Kamar
                                </button>
                              </div>

                              <div className="bg-white rounded-lg shadow-inner border border-gray-200 overflow-hidden overflow-x-auto">
                                <table className="w-full text-sm table-fixed min-w-[480px]">
                                  <thead className="bg-gray-100/50">
                                    <tr>
                                      <th className="px-2 sm:px-4 py-3 text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase w-10 sm:w-16 text-center">
                                        No
                                      </th>
                                      <th className="px-2 sm:px-4 py-3 text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase">
                                        Nama Kamar
                                      </th>
                                      <th className="px-2 sm:px-4 py-3 text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase text-center w-24 sm:w-48">
                                        Harga
                                      </th>
                                      <th className="px-2 sm:px-4 py-3 text-[10px] sm:text-[11px] font-bold text-gray-500 uppercase text-center w-16 sm:w-40">
                                        Actions
                                      </th>
                                    </tr>
                                  </thead>

                                  <tbody className="divide-y divide-gray-100">
                                    {item.kamar?.length > 0 ? (
                                      item.kamar.map((kamar, kIndex) => (
                                        <tr
                                          key={kamar.id}
                                          className="hover:bg-blue-50/30 transition-colors"
                                        >
                                          <td className="px-2 sm:px-4 py-3 text-center text-gray-400">
                                            {kIndex + 1}
                                          </td>

                                          <td
                                            className="px-2 sm:px-4 py-3 truncate"
                                            title={kamar.name}
                                          >
                                            <span className="text-xs sm:text-sm font-semibold text-gray-700">
                                              {kamar.name}
                                            </span>
                                          </td>

                                          <td className="px-2 sm:px-4 py-3 text-center">
                                            <span className="font-bold text-gray-800 text-xs sm:text-sm whitespace-nowrap">
                                              {formatRupiah(kamar.harga)}
                                            </span>
                                          </td>

                                          <td className="flex px-2 sm:px-4 py-3 text-center gap-1.5 sm:gap-2 items-center justify-center">
                                            <button
                                              onClick={() => {
                                                setSelectedData({
                                                  idKost: item.id,
                                                  idKamar: kamar.id,
                                                  name: kamar.name,
                                                  harga: kamar.harga,
                                                  jatuhTempo: kamar.jatuhTempo,
                                                });
                                                document
                                                  .getElementById(
                                                    "ModalUpdateKamar",
                                                  )
                                                  .showModal();
                                              }}
                                              title="Update Kamar"
                                              className="text-yellow-500 hover:text-yellow-700"
                                            >
                                              <MdUpdate
                                                size={18}
                                                className="sm:size-5"
                                              />
                                            </button>
                                            <button
                                              onClick={() => {
                                                deleteKamar(kamar.id);
                                              }}
                                              title="Delete Kamar"
                                              className="text-red-500 hover:text-red-700"
                                            >
                                              <TiDeleteOutline
                                                size={18}
                                                className="sm:size-5"
                                              />
                                            </button>
                                          </td>
                                        </tr>
                                      ))
                                    ) : (
                                      <tr>
                                        <td
                                          colSpan="5"
                                          className="px-4 py-8 text-center text-gray-400 italic text-xs sm:text-sm"
                                        >
                                          Belum ada kamar untuk kost ini.
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}

                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr
                      key={`empty-${i}`}
                      className="h-[51px] hidden sm:table-row"
                    >
                      <td colSpan="6" className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="h-[400px] sm:h-[575px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-12 h-12 sm:w-16 sm:h-16 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                        />
                      </svg>
                      <p className="text-lg sm:text-xl font-semibold">
                        No Data
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && totalPages > 1 && (
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs sm:text-sm text-gray-500 order-2 sm:order-1">
              Showing{" "}
              <span className="font-bold">
                {(currentPage - 1) * itemsPerPage + 1}
              </span>{" "}
              to{" "}
              <span className="font-bold">
                {Math.min(currentPage * itemsPerPage, filteredData.length)}
              </span>{" "}
              of <span className="font-bold">{filteredData.length}</span>
            </span>

            <div className="flex items-center gap-1 order-1 sm:order-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-1 sm:px-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      Math.abs(p - currentPage) <= 1,
                  )
                  .map((p, i, arr) => (
                    <React.Fragment key={p}>
                      {i > 0 && p - arr[i - 1] > 1 && (
                        <span className="px-1 sm:px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                          currentPage === p
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                            : "text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  ))}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }
      `,
        }}
      />

      <ModalUpdateKost
        idModal="ModalUpdateKost"
        selectedData={selectedData}
        onSuccess={getData}
      />

      <ModalAddKamar
        idModal="ModalAddKamar"
        idKost={selectedData}
        onSuccess={getData}
      />

      <ModalUpdateKamar
        idModal="ModalUpdateKamar"
        selectedData={selectedData}
        onSuccess={getData}
      />
    </>
  );
};

export const PembayaranTable = ({ data = [], loading, getData }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  const [commentItem, setCommentItem] = useState(null);
  const itemsPerPage = 10;

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.fullname?.toLowerCase().includes(search.toLowerCase()) ||
        item.namaKost?.toLowerCase().includes(search.toLowerCase()) ||
        item.namaKamar?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const kirimKonfirmasi = async (item, statusAdmin, commentAdmin = "") => {
    setProcessingId(item.id);
    try {
      const response = await axios.patch("/konfirmasiPembayaran", {
        id: item.id,
        statusAdmin,
        commentAdmin,
      });
      toast.success(response.data.message || "Pembayaran berhasil diproses");
      getData();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Gagal memproses pembayaran",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleKonfirmasi = async (item) => {
    const result = await Swal.fire({
      title: "Konfirmasi pembayaran?",
      html: `Pembayaran <b>${item.fullname}</b> untuk periode <b>${BULAN_LABEL[item.bulan]} ${item.tahun}</b> akan ditandai <b>Lunas</b>.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, Konfirmasi",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;
    kirimKonfirmasi(item, "Selesai");
  };

  const handleTerimaNunggak = async (item) => {
    const result = await Swal.fire({
      title: "Terima pengajuan nunggak?",
      input: "text",
      inputLabel: "Keterangan",
      inputPlaceholder: "Contoh: 1 minggu lagi",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Terima",
      cancelButtonText: "Batal",
      inputValidator: (value) => {
        if (!value) return "Keterangan wajib diisi";
      },
    });

    if (!result.isConfirmed) return;
    kirimKonfirmasi(item, "Nunggak", result.value);
  };

  const handleTolak = async (item) => {
    const result = await Swal.fire({
      title: "Tolak pembayaran?",
      input: "text",
      inputLabel: "Alasan penolakan",
      inputPlaceholder: "Contoh: bukti transfer tidak sesuai nominal",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Tolak",
      cancelButtonText: "Batal",
      inputValidator: (value) => {
        if (!value) return "Alasan penolakan wajib diisi";
      },
    });

    if (!result.isConfirmed) return;
    kirimKonfirmasi(item, "Ditolak", result.value);
  };

  const badgeBase =
    "inline-flex items-center justify-center w-full px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold whitespace-nowrap";

  return (
    <>
      <div className="bg-white p-3 sm:p-4 rounded-t-xl border-x border-t border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search Penghuni, Kost, atau Kamar..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-left border-collapse min-w-[1100px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[7%]">
                  Bukti
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[11%]">
                  Penghuni
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[12%]">
                  Kost / Kamar
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[11%]">
                  Periode
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[12%]">
                  Tagihan
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[10%]">
                  Diajukan
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[17%]">
                  Status Admin
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[8%]">
                  Comment
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[12%]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="9" className="py-20 text-center h-[575px]">
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>
                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                <>
                  {paginatedData.map((item) => {
                    const buktiUrl = item.buktiPembayaran
                      ? `${import.meta.env.VITE_IP_URL}/public/${item.buktiPembayaran}`
                      : null;
                    const isProcessing = processingId === item.id;
                    const hasComment = !!(
                      item.commentUsers || item.commentAdmin
                    );
                    const badgeAdmin = statusBadge(item.statusAdmin);

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-gray-50 transition-colors h-[64px]"
                      >
                        <td className="px-2 sm:px-3 text-center">
                          <button
                            type="button"
                            onClick={() => buktiUrl && setPreviewUrl(buktiUrl)}
                            className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center mx-auto"
                          >
                            {buktiUrl ? (
                              <img
                                src={buktiUrl}
                                alt="Bukti bayar"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <MdImageNotSupported
                                size={18}
                                className="text-gray-400"
                              />
                            )}
                          </button>
                        </td>

                        <td className="px-2 sm:px-3 truncate">
                          <p
                            className="text-xs sm:text-sm font-semibold text-gray-700 truncate capitalize"
                            title={item.fullname}
                          >
                            {item.fullname}
                          </p>
                          <p className="text-[10px] sm:text-xs text-gray-400">
                            {item.phone || "-"}
                          </p>
                        </td>

                        <td className="px-2 sm:px-3 truncate">
                          <p
                            className="text-xs sm:text-sm text-gray-600 truncate"
                            title={item.namaKost}
                          >
                            {item.namaKost}
                          </p>
                          <p className="text-[10px] sm:text-xs text-gray-400 truncate">
                            {item.namaKamar}
                          </p>
                        </td>

                        <td className="px-2 sm:px-3 text-center">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-indigo-100 text-indigo-700 whitespace-nowrap">
                            {BULAN_LABEL[item.bulan] || item.bulan} {item.tahun}
                          </span>
                        </td>

                        <td className="px-2 sm:px-3 text-center text-xs sm:text-sm font-bold text-gray-800 whitespace-nowrap">
                          {formatRupiah(item.harga)}
                        </td>

                        <td className="px-2 sm:px-3 text-center text-xs sm:text-sm text-gray-500 whitespace-nowrap">
                          {new Date(item.tanggalPembayaran).toLocaleDateString(
                            "id-ID",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </td>

                        <td className="px-2 sm:px-3 text-center">
                          <span
                            title={badgeAdmin.label}
                            className={`${badgeBase} ${badgeAdmin.className}`}
                          >
                            {badgeAdmin.label}
                          </span>
                        </td>

                        <td className="px-2 sm:px-3 text-center">
                          <button
                            type="button"
                            onClick={() => setCommentItem(item)}
                            title="Lihat Comment"
                            className={`relative mx-auto flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
                              hasComment
                                ? "text-blue-600 hover:bg-blue-50"
                                : "text-gray-300 hover:bg-gray-100"
                            }`}
                          >
                            <MdComment size={20} />
                            {hasComment && (
                              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-500" />
                            )}
                          </button>
                        </td>

                        <td className="px-1 sm:px-2 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              disabled={isProcessing}
                              onClick={() => handleKonfirmasi(item)}
                              title="Konfirmasi Pembayaran (Lunas)"
                              className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-green-600 bg-green-50 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <MdCheckCircle size={18} />
                            </button>
                            <button
                              type="button"
                              disabled={isProcessing}
                              onClick={() => handleTerimaNunggak(item)}
                              title="Terima Pengajuan Nunggak"
                              className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-amber-600 bg-amber-50 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <MdPendingActions size={18} />
                            </button>
                            <button
                              type="button"
                              disabled={isProcessing}
                              onClick={() => handleTolak(item)}
                              title="Tolak Pembayaran"
                              className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-red-600 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <MdCancel size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr
                      key={`empty-${i}`}
                      className="h-[64px] hidden sm:table-row"
                    >
                      <td colSpan="9" className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="h-[400px] sm:h-[575px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-12 h-12 sm:w-16 sm:h-16 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <p className="text-lg sm:text-xl font-semibold">
                        Tidak Ada Pembayaran Menunggu Konfirmasi
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && totalPages > 1 && (
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs sm:text-sm text-gray-500 order-2 sm:order-1">
              Showing{" "}
              <span className="font-bold">
                {(currentPage - 1) * itemsPerPage + 1}
              </span>{" "}
              to{" "}
              <span className="font-bold">
                {Math.min(currentPage * itemsPerPage, filteredData.length)}
              </span>{" "}
              of <span className="font-bold">{filteredData.length}</span>
            </span>

            <div className="flex items-center gap-1 order-1 sm:order-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-1 sm:px-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      Math.abs(p - currentPage) <= 1,
                  )
                  .map((p, i, arr) => (
                    <React.Fragment key={p}>
                      {i > 0 && p - arr[i - 1] > 1 && (
                        <span className="px-1 sm:px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                          currentPage === p
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                            : "text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  ))}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }
      `,
        }}
      />

      <ImagePreviewModal url={previewUrl} onClose={() => setPreviewUrl(null)} />
      <CommentModal item={commentItem} onClose={() => setCommentItem(null)} />
    </>
  );
};

const CommentModal = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-4 border-b border-gray-200">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-gray-800">Comment</h3>
            <p className="text-xs text-gray-500 truncate capitalize">
              {item.fullname} • {BULAN_LABEL[item.bulan] || item.bulan}{" "}
              {item.tahun}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none px-1"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">
                Comment User
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${statusBadge(item.statusUser).className}`}
              >
                {statusBadge(item.statusUser).label}
              </span>
            </div>
            <p className="text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg p-3 whitespace-pre-wrap break-words">
              {item.commentUsers || "-"}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">
                Comment Admin
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${statusBadge(item.statusAdmin).className}`}
              >
                {statusBadge(item.statusAdmin).label}
              </span>
            </div>
            <p className="text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg p-3 whitespace-pre-wrap break-words">
              {item.commentAdmin || "-"}
            </p>
          </div>
        </div>

        <div className="p-3 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 transition-all"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

const statusPenghuniBadge = (status) => {
  if (status === undefined || status === null)
    return { label: "-", className: "bg-gray-100 text-gray-500" };
  return status === 0
    ? { label: "Aktif", className: "bg-green-100 text-green-700" }
    : { label: "Keluar", className: "bg-gray-200 text-gray-600" };
};

const adminBadge = (isAdmin) =>
  isAdmin
    ? { label: "Admin", className: "bg-indigo-100 text-indigo-700" }
    : { label: "User", className: "bg-blue-100 text-blue-700" };

export const DataPenggunaTable = ({ data = [], loading }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.fullname?.toLowerCase().includes(search.toLowerCase()) ||
        item.email?.toLowerCase().includes(search.toLowerCase()) ||
        item.name_kost?.toLowerCase().includes(search.toLowerCase()) ||
        item.name_kamar?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      <div className="bg-white p-3 sm:p-4 rounded-t-xl border-x border-t border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search Nama, Email, Kost, atau Kamar..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-left border-collapse min-w-[860px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[5%]">
                  No
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[14%]">
                  Nama
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[9%]">
                  Gender
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[17%]">
                  Kontak
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[16%]">
                  Kost / Kamar
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[9%]">
                  Tgl Masuk
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[7%]">
                  Jth Tempo
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[11%]">
                  Status
                </th>
                <th className="p-2 sm:p-3 text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider text-center w-[11%]">
                  Role
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-20 text-center h-[575px]">
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>
                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                <>
                  {paginatedData.map((item, i) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 transition-colors h-[64px]"
                    >
                      <td className="px-2 sm:px-3 text-center text-xs sm:text-sm text-gray-500 font-medium">
                        {(currentPage - 1) * itemsPerPage + i + 1}
                      </td>

                      <td className="px-2 sm:px-3 truncate">
                        <p
                          className="text-xs sm:text-sm font-semibold text-gray-700 truncate capitalize"
                          title={item.fullname}
                        >
                          {item.fullname}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400 truncate">
                          {item.username}
                        </p>
                      </td>

                      <td className="px-2 sm:px-3 text-center text-xs sm:text-sm text-gray-600 capitalize">
                        {item.gender || "-"}
                      </td>

                      <td className="px-2 sm:px-3 truncate">
                        <p
                          className="text-xs sm:text-sm text-gray-600 truncate"
                          title={item.email}
                        >
                          {item.email || "-"}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400">
                          {item.phone || "-"}
                        </p>
                      </td>

                      <td className="px-2 sm:px-3 truncate">
                        <p
                          className="text-xs sm:text-sm text-gray-600 truncate"
                          title={item.name_kost}
                        >
                          {item.name_kost || "-"}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400 truncate">
                          {item.name_kamar || "-"}
                        </p>
                      </td>

                      <td className="px-2 sm:px-3 text-center text-xs sm:text-sm text-gray-500 whitespace-nowrap">
                        {item.tanggal_masuk
                          ? new Date(item.tanggal_masuk).toLocaleDateString(
                              "id-ID",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : "-"}
                      </td>

                      <td className="px-2 sm:px-3 text-center text-xs sm:text-sm text-gray-600">
                        {item.jatuh_tempo ? `Tgl ${item.jatuh_tempo}` : "-"}
                      </td>

                      <td className="px-2 sm:px-3 text-center overflow-hidden">
                        <span
                          className={`inline-flex max-w-full items-center px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold whitespace-nowrap overflow-hidden text-ellipsis ${statusPenghuniBadge(item.status_penghuni).className}`}
                        >
                          {statusPenghuniBadge(item.status_penghuni).label}
                        </span>
                      </td>

                      <td className="px-2 sm:px-3 text-center overflow-hidden">
                        <span
                          className={`inline-flex max-w-full items-center px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold whitespace-nowrap overflow-hidden text-ellipsis ${adminBadge(item.is_admin).className}`}
                        >
                          {adminBadge(item.is_admin).label}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr
                      key={`empty-${i}`}
                      className="h-[64px] hidden sm:table-row"
                    >
                      <td colSpan="8" className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan="8"
                    className="h-[400px] sm:h-[575px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-12 h-12 sm:w-16 sm:h-16 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <p className="text-lg sm:text-xl font-semibold">
                        Tidak Ada Data Pengguna
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && totalPages > 1 && (
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs sm:text-sm text-gray-500 order-2 sm:order-1">
              Showing{" "}
              <span className="font-bold">
                {(currentPage - 1) * itemsPerPage + 1}
              </span>{" "}
              to{" "}
              <span className="font-bold">
                {Math.min(currentPage * itemsPerPage, filteredData.length)}
              </span>{" "}
              of <span className="font-bold">{filteredData.length}</span>
            </span>

            <div className="flex items-center gap-1 order-1 sm:order-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-1 sm:px-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      Math.abs(p - currentPage) <= 1,
                  )
                  .map((p, i, arr) => (
                    <React.Fragment key={p}>
                      {i > 0 && p - arr[i - 1] > 1 && (
                        <span className="px-1 sm:px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                          currentPage === p
                            ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                            : "text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  ))}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }
      `,
        }}
      />
    </>
  );
};
