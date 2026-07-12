import React, { useState, useMemo, useEffect, useRef } from "react";
import Paper from "@mui/material/Paper";
import { DataGrid } from "@mui/x-data-grid";
import {
  MdAdd,
  MdDelete,
  MdDeleteForever,
  MdEdit,
  MdUpdate,
} from "react-icons/md";
import { TiDeleteOutline } from "react-icons/ti";
import {
  ModalAddPartInBOM,
  ModalDetailPartList,
  ModalExportBom,
  ModalUpdatedFinishGood,
  ModalUpdatedPartInBOM,
  ModalUpdatedPartList,
  ModalUpdatedStock,
} from "../atoms/modal";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import axios from "axios";
import dayjs from "dayjs";
import { LuInfo } from "react-icons/lu";
import { MdInventory, MdEventNote } from "react-icons/md";
import { LuCalculator } from "react-icons/lu";
import { Link } from "react-router-dom";
import { RiExportFill } from "react-icons/ri";

export const DataTablePartList = ({ data = [], loading = false, getData }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedData, setSelectedData] = useState({});

  const itemsPerPage = 10;

  const deletePartList = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This data will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await axios.delete(`/partlist/${id}`);
        toast.success(res.data.message || "Deleted successfully");
        getData();
      } catch (error) {
        console.error("Delete error:", error);
        toast.error(error.response?.data?.message || "Failed to delete data");
      }
    }
  };

  const exportPartList = async () => {
    try {
      const res = await axios.get("/exportPartlist", {
        responseType: "blob",
      });
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Data Partlist (${dayjs().format("YYYY-MM-DD HH:mm:ss")}).xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
      toast.error(error.response?.data?.message || "Failed to export data");
    }
  };

  const columns = [
    {
      header: "Part Code",
      accessor: "partcode",
      width: "w-[100px]",
    },
    {
      header: "Part Name",
      accessor: "partname",
      width: "min-w-max",
      render: (value) => (
        <div className="max-w-max line-clamp-2 leading-5" title={value}>
          {value || "-"}
        </div>
      ),
    },
    {
      header: "UoM",
      accessor: "bomUnit",
      width: "w-[45px]",
      render: (_, item) => (
        <span className="flex items-center justify-center h-full w-full">
          {item.bomUnit}
        </span>
      ),
    },
    {
      header: "Purchase Unit",
      accessor: "poUnit",
      width: "w-[120px]",
      render: (_, item) => (
        <span className="flex items-center justify-center h-full w-full">
          {item.poUnit}
        </span>
      ),
    },
    {
      header: "SBQ",
      accessor: "sbq",
      width: "w-[45px]",
    },
    {
      header: "MOQ",
      accessor: "moq",
      width: "w-[45px]",
    },
    {
      header: "Conversion",
      accessor: "conversion",
      width: "min-w-[150px]",
      render: (_, item) => (
        <div className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-lg inline-block">
          {item.x} {item.poUnit} = {item.y} {item.bomUnit}
        </div>
      ),
    },
    {
      header: "Lead Time",
      accessor: "leadTime",
      width: "w-[90px]",
      render: (value) => (
        <span className="text-orange-600 font-medium">{value || 0} Days</span>
      ),
    },
    {
      header: "Vendor Code",
      accessor: "vendorCode",
      width: "w-[120px]",
    },
    {
      header: "Vendor",
      accessor: "vendorName",
      width: "min-w-max",
      render: (value) => (
        <div className="max-w-max line-clamp-2 leading-5" title={value}>
          {value || "-"}
        </div>
      ),
    },
  ];

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      columns.some((col) =>
        String(item[col.accessor] || "")
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex justify-between gap-3 items-center">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search Partcode, Part Name, Vendor..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <img
          onClick={exportPartList}
          src="./excel.svg"
          alt="export excel"
          title="Export Data To Excel"
          className="size-9 cursor-pointer"
        />
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 h-12">
                <th className="p-3 text-xs font-bold text-gray-500 text-center w-16">
                  No
                </th>

                {columns.map((col) => (
                  <th
                    key={col.accessor}
                    className={`p-3 text-xs font-bold text-gray-500 text-center uppercase bg-gray-50 ${col.width || ""}`}
                  >
                    {col.header}
                  </th>
                ))}

                <th className="p-3 text-xs font-bold text-gray-500 uppercase text-center w-28">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="py-20 text-center h-[570px]"
                  >
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>

                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                <>
                  {paginatedData.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="hover:bg-gray-50 transition h-[51px]"
                    >
                      <td className="px-3 text-sm text-gray-400 text-center">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      {columns.map((col) => (
                        <td
                          key={col.accessor}
                          className="px-3  text-sm text-gray-600 border border-l-1"
                        >
                          {col.render
                            ? col.render(item[col.accessor], item)
                            : String(item[col.accessor] ?? "-")}
                        </td>
                      ))}

                      <td className="px-3 py-2 flex gap-2">
                        <div className="flex gap-2 items-center justify-center">
                          <button
                            onClick={() => {
                              setSelectedData(item);

                              document
                                .getElementById("ModalDetailPartList")
                                .showModal();
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-semibold transition-all"
                          >
                            <LuInfo size={22} />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedData(item);

                              document
                                .getElementById("ModalUpdatedPartList")
                                .showModal();
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-600 hover:bg-yellow-100 text-xs font-semibold transition-all"
                          >
                            <MdUpdate size={22} />
                          </button>
                        </div>
                        <div className="flex gap-2 items-center justify-center">
                          <button
                            onClick={() => {
                              deletePartList(item.id);
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-all"
                          >
                            <MdDelete size={22} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[51px]">
                      <td colSpan={columns.length + 2} className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="h-[570px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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

                      <p className="text-xl font-semibold">No Data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {!loading && totalPages > 1 && (
          <div className="p-2.5 bg-gray-50 border-t flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Showing <b>{(currentPage - 1) * itemsPerPage + 1}</b> to{" "}
              <b>{Math.min(currentPage * itemsPerPage, filteredData.length)}</b>{" "}
              of <b>{filteredData.length}</b>
            </span>

            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-2">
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
                        <span className="px-2 text-gray-400">...</span>
                      )}

                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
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
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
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
              to {
                transform: rotate(360deg);
              }
            }

            .spinner {
              animation: spin 1s linear infinite;
            }
          `,
        }}
      />
      <ModalDetailPartList
        idModal="ModalDetailPartList"
        currentData={selectedData}
      />

      <ModalUpdatedPartList
        idModal="ModalUpdatedPartList"
        currentData={selectedData}
        onUpdateSuccess={getData}
      />
    </>
  );
};

export const BomTable = ({ data = [], loading, getData }) => {
  const [search, setSearch] = useState("");
  const [selectedData, setSelectedData] = useState({});
  const [expandedRows, setExpandedRows] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isOpenModalAddPart, setIsOpenModalAddPart] = useState(false);
  const itemsPerPage = 10;

  const toggleExpand = (id) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.fgCode?.toLowerCase().includes(search.toLowerCase()) ||
        item.fgDesc?.toLowerCase().includes(search.toLowerCase()) ||
        item.modelCode?.toLowerCase().includes(search.toLowerCase()),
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

  const deleteBom = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Delete Confirmation",
        text: "Are you sure you want to delete this item?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Delete!",
        cancelButtonText: "Cancel",
      });

      if (!result.isConfirmed) return;
      const response = await axios.delete(`/bom/${id}`);
      toast.success(response.data.message || "Deleted successfully");
      getData();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error.response?.data?.message || "Failed to delete data");
    }
  };

  const deletePartBom = async (idFG, idPart) => {
    try {
      const result = await Swal.fire({
        title: "Delete Confirmation",
        text: "Are you sure you want to delete this part?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Delete!",
        cancelButtonText: "Cancel",
      });

      if (!result.isConfirmed) return;
      const response = await axios.delete(`/deletePartBom/${idFG}/${idPart}`);
      toast.success(response.data.message || "Deleted successfully");
      getData();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(err.response?.data?.message || "Failed to delete data");
    }
  };

  return (
    <>
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search FG Code, Model, or Description..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={isAllExpanded ? () => setExpandedRows({}) : expandAll}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                isAllExpanded
                  ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  : "bg-blue-50 text-blue-700 hover:bg-blue-100"
              }`}
            >
              {isAllExpanded ? "Collapse All" : "Expand All Page"}
            </button>
          </div>

          <img
            onClick={() => {
              document.getElementById("ModalExportBom").showModal();
            }}
            src="./excel.svg"
            alt="export excel"
            title="Export Data To Excel"
            className="size-9 cursor-pointer"
          />
        </div>
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-3 w-12"></th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                  No
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  FG Code
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  FG Desc
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Model
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                  Quantity
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                  Unit
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                  MOQ
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                  Part
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-20 text-center  h-[575px]">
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
                        <td className="px-3 text-center">
                          <svg
                            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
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

                        <td className="px-3 text-sm text-gray-400 text-center">
                          {(currentPage - 1) * itemsPerPage + index + 1}
                        </td>

                        <td className="px-3 break-words text-sm text-gray-600 font-medium">
                          {item.fgCode}
                        </td>

                        <td className="px-3 break-words text-sm text-gray-600 font-medium">
                          {item.fgDesc}
                        </td>

                        <td className="px-3 break-words text-sm text-gray-600 font-medium">
                          {item.modelCode}
                        </td>

                        <td className="px-3 text-sm font-bold text-gray-800 text-center">
                          {item.qty?.toLocaleString()}
                        </td>

                        <td className="px-3 text-sm text-gray-500 uppercase font-semibold text-center">
                          {item.unit}
                        </td>

                        <td className="px-3 text-sm text-gray-500 uppercase font-semibold text-center">
                          {item.moq}
                        </td>

                        <td className="px-3 text-center">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${
                              item.parts?.length > 0
                                ? "bg-indigo-100 text-indigo-700"
                                : "bg-gray-100 text-gray-400"
                            }`}
                          >
                            {item.parts?.length || 0} Parts
                          </span>
                        </td>
                      </tr>

                      {/* EXPANDED DETAIL */}
                      {expandedRows[item.id] && (
                        <tr>
                          <td className="bg-gray-50/50"></td>

                          <td colSpan="7" className="p-0 bg-gray-50/50">
                            <div className="p-6 overflow-hidden animate-fadeIn">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="h-px flex-1 bg-gray-200"></div>

                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                  Part List
                                </span>

                                <div className="h-px flex-1 bg-gray-200"></div>
                              </div>

                              <div className="flex justify-end gap-3 mb-4">
                                <button
                                  onClick={() => {
                                    setSelectedData(item.id);
                                    setIsOpenModalAddPart(true);
                                  }}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow-md"
                                >
                                  <MdAdd className="text-lg" />
                                  Add Part
                                </button>
                              </div>

                              <div className="bg-white rounded-lg shadow-inner border border-gray-200 overflow-hidden">
                                <table className="w-full text-sm">
                                  <thead className="bg-gray-100/50">
                                    <tr>
                                      <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase w-48">
                                        Part Code
                                      </th>

                                      <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase">
                                        Part Name
                                      </th>

                                      <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase text-center w-40">
                                        Qty
                                      </th>
                                      <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase text-center w-40">
                                        Unit
                                      </th>
                                      <th className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase text-center w-40">
                                        Actions
                                      </th>
                                    </tr>
                                  </thead>

                                  <tbody className="divide-y divide-gray-100">
                                    {item.parts?.length > 0 ? (
                                      item.parts.map((part) => (
                                        <tr
                                          key={part.id}
                                          className="hover:bg-blue-50/30 transition-colors"
                                        >
                                          <td className="px-4 py-3">
                                            <span className="text-xs font-mono font-bold text-indigo-600">
                                              {part.partcode}
                                            </span>
                                          </td>

                                          <td className="px-4 py-3">
                                            <span className="text-sm text-gray-700">
                                              {part.partname}
                                            </span>
                                          </td>

                                          <td className="px-4 py-3 text-center">
                                            <span className="font-bold text-gray-800">
                                              {part.qty}
                                            </span>
                                          </td>

                                          <td className="px-4 py-3 text-center">
                                            <span className="font-bold text-gray-800">
                                              <span className="ml-1 text-xs text-gray-400 uppercase">
                                                {part.bomUnit}
                                              </span>
                                            </span>
                                          </td>

                                          <td className="flex px-4 py-3 text-center gap-2 items-center justify-center">
                                            <button
                                              onClick={() => {
                                                setSelectedData({
                                                  fgId: item.id,
                                                  partId: part.id,
                                                  qty: part.qty,
                                                });

                                                document
                                                  .getElementById(
                                                    "ModalUpdatedPartInBOM",
                                                  )
                                                  .showModal();
                                              }}
                                              title="Update Quantity"
                                              className="text-yellow-500 hover:text-yellow-700"
                                            >
                                              <MdUpdate size={22} />
                                            </button>
                                            <button
                                              onClick={() => {
                                                deletePartBom(item.id, part.id);
                                              }}
                                              title="Delete Part"
                                              className="text-red-500 hover:text-red-700"
                                            >
                                              <TiDeleteOutline size={22} />
                                            </button>
                                          </td>
                                        </tr>
                                      ))
                                    ) : (
                                      <tr>
                                        <td
                                          colSpan="3"
                                          className="px-4 py-8 text-center text-gray-400 italic"
                                        >
                                          No parts found for this assembly.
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

                  {/* EMPTY ROWS */}
                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[51px]">
                      <td colSpan="8" className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td colSpan="8" className="h-[575px] text-center">
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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
                      <p className="text-xl font-semibold">No Data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && totalPages > 1 && (
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-sm text-gray-500">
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

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Previous
              </button>

              <div className="flex items-center px-2">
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
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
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
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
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

      <ModalExportBom idModal="ModalExportBom" />

      <ModalUpdatedPartInBOM
        idModal="ModalUpdatedPartInBOM"
        currentData={selectedData}
        onAddSuccess={getData}
      />

      {isOpenModalAddPart && (
        <ModalAddPartInBOM
          idModal="ModalAddPartInBOM"
          currentData={selectedData}
          onAddSuccess={getData}
          onClose={() => setIsOpenModalAddPart(false)}
        />
      )}

      <ModalUpdatedFinishGood
        idModal="ModalUpdatedFinishGood"
        currentData={selectedData}
        onUpdateSuccess={getData}
      />
    </>
  );
};

export const WhereUsedTable = ({ data = [], loading = false, onSearch }) => {
  const [partCode, setPartCode] = useState("");
  const [partName, setPartName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  const handleSearch = (e) => {
    e.preventDefault();

    onSearch({
      partCode,
      partName,
    });
  };

  const flatRows = useMemo(() => {
    return data.flatMap((item) =>
      item.usedIn?.length > 0
        ? item.usedIn.map((fg) => ({ ...fg, _part: item }))
        : [{ _part: item, _noFg: true }],
    );
  }, [data]);

  const totalPages = Math.ceil(flatRows.length / ITEMS_PER_PAGE);

  const paginatedFlat = useMemo(() => {
    return flatRows.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE,
    );
  }, [flatRows, currentPage]);

  const groups = useMemo(() => {
    const result = [];

    paginatedFlat.forEach((row, i) => {
      if (row._noFg) {
        result.push({
          part: row._part,
          fgs: [],
          rowIndex: i,
        });
      } else {
        const last = result[result.length - 1];

        if (last && last.part.id === row._part.id) {
          last.fgs.push(row);
        } else {
          result.push({
            part: row._part,
            fgs: [row],
            rowIndex: i,
          });
        }
      }
    });

    return result;
  }, [paginatedFlat]);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, i) => i + 1,
  ).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1,
  );

  const exportPartList = async () => {
    try {
      const res = await axios.get(
        `/exportWhereUsedList/?partCode=${partCode}&partName=${partName}`,
        {
          responseType: "blob",
        },
      );
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Data Where Used List (${dayjs().format("YYYY-MM-DD HH:mm:ss")}).xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
      toast.error("No search parameter");
    }
  };

  return (
    <>
      <form
        onSubmit={handleSearch}
        className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex flex-wrap gap-3 items-center justify-between"
      >
        <div className="flex gap-3 w-1/2">
          <div className="relative flex-1 min-w-[160px]">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-sm">
              🔍
            </span>

            <input
              type="text"
              placeholder="Part Code..."
              className="block w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
              value={partCode}
              onChange={(e) => setPartCode(e.target.value)}
            />
          </div>

          <div className="relative flex-1 min-w-[160px]">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-sm">
              🏷️
            </span>

            <input
              type="text"
              placeholder="Part Name..."
              className="block w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
              value={partName}
              onChange={(e) => setPartName(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-sm"
          >
            Search
          </button>
        </div>

        <img
          onClick={exportPartList}
          src="./excel.svg"
          alt="export excel"
          title="Export Data To Excel"
          className="size-9 cursor-pointer"
        />
      </form>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 h-11">
                {/* LEFT: No + Part columns */}
                <th className="p-3 text-xs font-bold border-r text-gray-500 text-center w-12">
                  No
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase w-36 border-r border-gray-200">
                  Part Code
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase border-r border-gray-200">
                  Part Name
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase text-center w-32 border-r border-gray-200">
                  Bom Unit
                </th>

                {/* RIGHT: FG columns */}
                <th className="p-3 text-xs font-bold text-gray-500 uppercase w-40">
                  FG Code
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                  FG Desc
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase">
                  Model
                </th>
                <th className="p-3 pr-8 text-xs font-bold text-gray-500 uppercase w-16 text-center">
                  Qty
                </th>
              </tr>
            </thead>

            <tbody
              className={`${
                !loading && paginatedFlat.length > 0 ? "h-[526px]" : ""
              }`}
            >
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-20 text-center h-[592px]">
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>

                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedFlat.length === 0 ? (
                <tr>
                  <td colSpan="8" className="h-[592px] text-center">
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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

                      <p className="text-xl font-semibold">
                        No data <br />
                        Try searching a Part Code or Part Name.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                groups.map((group) => {
                  const { part, fgs, rowIndex } = group;

                  if (fgs.length === 0) {
                    const rowNo =
                      (currentPage - 1) * ITEMS_PER_PAGE + rowIndex + 1;
                    return (
                      <tr
                        key={part.id}
                        className="hover:bg-gray-50 transition h-[51px] border-t border-gray-100"
                      >
                        <td className="px-3 text-sm text-gray-400 text-center border-r border-gray-100">
                          {rowNo}
                        </td>

                        <td className="px-3 text-sm font-mono font-medium text-gray-700 border-r border-gray-200">
                          {part.partcode}
                        </td>

                        <td className="px-3 text-sm text-gray-700 border-r border-gray-200">
                          {part.partname}
                        </td>

                        <td className="px-3 text-center border-r border-gray-200">
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-xs font-semibold">
                            {part.bomUnit}
                          </span>
                        </td>

                        <td
                          colSpan={4}
                          className="px-3 text-sm text-gray-300 text-center"
                        >
                          Not used in any FG
                        </td>
                      </tr>
                    );
                  }

                  return fgs.map((fg, fgIndex) => {
                    const rowNo =
                      (currentPage - 1) * ITEMS_PER_PAGE +
                      rowIndex +
                      fgIndex +
                      1;

                    return (
                      <tr
                        key={`${part.id}-${fg.id}`}
                        className="hover:bg-gray-50 transition h-[51px] border-t border-gray-100"
                      >
                        <td className="px-3 text-sm text-gray-400 text-center border-r border-gray-100">
                          {rowNo}
                        </td>

                        {/* LEFT: Part columns — rowSpan for grouped rows */}
                        {fgIndex === 0 && (
                          <>
                            <td
                              rowSpan={fgs.length}
                              className="px-3 text-sm font-mono font-medium text-gray-700 align-middle border-r border-gray-200"
                            >
                              {part.partcode}
                            </td>

                            <td
                              rowSpan={fgs.length}
                              className="px-3 text-sm text-gray-700 align-middle border-r border-gray-200 break-words min-w-[160px] max-w-[240px]"
                            >
                              {part.partname}
                            </td>
                            <td
                              rowSpan={fgs.length}
                              className="px-3 text-center w-32 align-middle border-r border-gray-200"
                            >
                              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-xs font-semibold">
                                {part.bomUnit}
                              </span>
                            </td>
                          </>
                        )}

                        {/* RIGHT: FG columns */}
                        <td className="px-3 text-sm font-mono text-gray-600">
                          {fg.fgCode}
                        </td>

                        <td className="px-3 text-sm text-gray-600">
                          {fg.fgDesc}
                        </td>

                        <td className="px-3 text-sm text-gray-500">
                          {fg.modelCode}
                        </td>

                        <td className="pl-3 pr-8 text-center">
                          <span className="px-2 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-semibold">
                            {fg.qty}
                          </span>
                        </td>
                      </tr>
                    );
                  });
                })
              )}
            </tbody>
          </table>
        </div>

        {!loading && flatRows.length > 0 && (
          <div className="p-3 bg-gray-50 border-t flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Showing <b>{(currentPage - 1) * ITEMS_PER_PAGE + 1}</b> to{" "}
              <b>{Math.min(currentPage * ITEMS_PER_PAGE, flatRows.length)}</b>{" "}
              of <b>{flatRows.length}</b>
            </span>

            <div className="flex gap-1 items-center">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              {pageNumbers.map((p, i, arr) => (
                <React.Fragment key={p}>
                  {i > 0 && p - arr[i - 1] > 1 && (
                    <span className="px-2 text-gray-400">...</span>
                  )}

                  <button
                    onClick={() => setCurrentPage(p)}
                    className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                      currentPage === p
                        ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                        : "text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {p}
                  </button>
                </React.Fragment>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Next
              </button>
            </div>
          </div>
        )}

        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes spin {
                to {
                  transform: rotate(360deg);
                }
              }

              .spinner {
                animation: spin 1s linear infinite;
              }
            `,
          }}
        />
      </div>
    </>
  );
};

export const DataTableStock = ({ data = [], loading = false, getData, id }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedData, setSelectedData] = useState({});

  const itemsPerPage = 10;

  const deleteStock = async (item) => {
    const result = await Swal.fire({
      title: "Delete Stock?",
      text: "This data will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete!",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await axios.delete(`/stock/${item.partId}`);

      toast.success(res.data.message || "Deleted successfully");
      getData();
    } catch (error) {
      console.error("Delete error:", error);

      toast.error(error.response?.data?.message || "Failed to delete data");
    }
  };

  const columns = [
    {
      header: "Part Code",
      accessor: "partcode",
      width: "w-[100px]",
    },
    {
      header: "Part Name",
      accessor: "partname",
      width: "min-w-max",
      render: (value) => (
        <div className="max-w-max line-clamp-2 leading-5" title={value}>
          {value || "-"}
        </div>
      ),
    },
    {
      header: "Vendor Code",
      accessor: "vendorCode",
      width: "w-[120px]",
    },
    {
      header: "Vendor",
      accessor: "vendorName",
      width: "min-w-max",
      render: (value) => (
        <div className="max-w-max line-clamp-2 leading-5" title={value}>
          {value || "-"}
        </div>
      ),
    },
    {
      header: "Opening Stock",
      accessor: "openingStock",
      width: "w-[150px]",
      render: (_, item) => (
        <span className="px-2 h-full w-full ">
          {Number(item.openingStock) === 0
            ? "-"
            : `${Number(item.openingStock).toLocaleString("id-ID")} ${item.poUnit}`}
        </span>
      ),
    },
    {
      header: "OS PO",
      accessor: "osPo",
      width: "w-[150px]",
      render: (_, item) => (
        <span className="px-2 h-full w-full ">
          {Number(item.osPo) === 0
            ? "-"
            : `${Number(item.osPo).toLocaleString("id-ID")} ${item.poUnit}`}
        </span>
      ),
    },

    ...(id
      ? []
      : [
          {
            header: "Last Update",
            accessor: "updatedAt",
            width: "w-[180px]",
            render: (value) => (
              <div className="max-w-max line-clamp-2 leading-5" title={value}>
                {value ? dayjs(value).format("DD-M-YYYY HH:mm:ss") : "-"}
              </div>
            ),
          },
          {
            header: "Last Update By",
            accessor: "updatedBy",
            width: "w-[180px]",
            render: (value) => (
              <div className="max-w-max line-clamp-2 leading-5" title={value}>
                {value || "-"}
              </div>
            ),
          },
        ]),
  ];

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      columns.some((col) =>
        String(item[col.accessor] || "")
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search Partcode, Part Name, Vendor..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 h-12">
                <th className="p-3 text-xs font-bold text-gray-500 text-center w-16">
                  No
                </th>

                {columns.map((col) => (
                  <th
                    key={col.accessor}
                    className={`p-3 text-xs font-bold text-gray-500 text-center uppercase bg-gray-50 ${col.width || ""}`}
                  >
                    {col.header}
                  </th>
                ))}

                <th
                  className={`p-3 text-xs font-bold text-gray-500 uppercase text-center w-28 ${id ? "hidden" : ""}`}
                >
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="py-20 text-center h-[570px]"
                  >
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>

                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                <>
                  {paginatedData.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="hover:bg-gray-50 transition h-[51px]"
                    >
                      <td className="px-3 text-sm text-gray-400 text-center">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      {columns.map((col) => (
                        <td
                          key={col.accessor}
                          className="px-3  text-sm text-gray-600 border border-l-1"
                        >
                          {col.render
                            ? col.render(item[col.accessor], item)
                            : String(item[col.accessor] ?? "-")}
                        </td>
                      ))}

                      <td
                        className={`px-3 py-2 flex gap-2 ${id ? "hidden" : ""}`}
                      >
                        <div className="flex gap-2 items-center justify-center">
                          <button
                            onClick={() => {
                              document
                                .getElementById("ModalUpdatedStock")
                                .showModal();
                              setSelectedData(item);
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-600 hover:bg-yellow-100 text-xs font-semibold transition-all"
                          >
                            <MdUpdate size={22} />
                          </button>
                        </div>
                        <div className="flex gap-2 items-center justify-center">
                          <button
                            onClick={() => {
                              deleteStock(item);
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-all"
                          >
                            <MdDelete size={22} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[51px]">
                      <td colSpan={columns.length + 2} className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="h-[570px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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

                      <p className="text-xl font-semibold">No Data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {!loading && totalPages > 1 && (
          <div className="p-2.5 bg-gray-50 border-t flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Showing <b>{(currentPage - 1) * itemsPerPage + 1}</b> to{" "}
              <b>{Math.min(currentPage * itemsPerPage, filteredData.length)}</b>{" "}
              of <b>{filteredData.length}</b>
            </span>

            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-2">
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
                        <span className="px-2 text-gray-400">...</span>
                      )}

                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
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
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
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
              to {
                transform: rotate(360deg);
              }
            }

            .spinner {
              animation: spin 1s linear infinite;
            }
          `,
        }}
      />
      <ModalUpdatedStock
        idModal="ModalUpdatedStock"
        currentData={selectedData}
        onUpdateSuccess={getData}
      />
    </>
  );
};

export const DataFinnishGood = ({
  data = [],
  loading = false,
  pagination = { page: 1, limit: 10, total: 0, totalPages: 1 },
  getData,
}) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedData, setSelectedData] = useState({});
  const debounceRef = useRef(null);

  const itemsPerPage = pagination.limit || 10;

  // --- fetch ulang setiap page/search berubah ---
  useEffect(() => {
    getData({ page: currentPage, limit: itemsPerPage, search });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, search]);

  // --- debounce search biar gak nge-fetch tiap ketikan ---
  const handleSearchChange = (value) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setCurrentPage(1);
      setSearch(value);
    }, 400);
  };

  const deleteBom = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Delete Confirmation",
        text: "Are you sure you want to delete this item?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Delete!",
        cancelButtonText: "Cancel",
      });

      if (!result.isConfirmed) return;
      const response = await axios.delete(`/finishGood/${id}`);
      toast.success(response.data.message || "Deleted successfully");
      getData({ page: currentPage, limit: itemsPerPage, search });
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error.response?.data?.message || "Failed to delete data");
    }
  };

  const exportFinishGood = async () => {
    try {
      const res = await axios.get("/exportFinishGood", {
        responseType: "blob",
      });
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Data Finish Good (${dayjs().format("YYYY-MM-DD HH:mm:ss")}).xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
      toast.error(error.response?.data?.message || "Failed to export data");
    }
  };

  const columns = [
    { header: "FG Code", accessor: "fgCode", width: "w-[220px]" },
    {
      header: "FG Description",
      accessor: "fgDesc",
      width: "min-w-[250px]",
      render: (value) => (
        <div className="max-w-[300px] line-clamp-2 leading-5" title={value}>
          {value || "-"}
        </div>
      ),
    },
    {
      header: "Model Code",
      accessor: "modelCode",
      width: "w-[150px]",
      render: (value) => (
        <span className="font-medium text-blue-600">{value || "-"}</span>
      ),
    },
    {
      header: "Qty",
      accessor: "qty",
      width: "w-[70px]",
      render: (value) => (
        <span className="flex items-center justify-center">{value || 0}</span>
      ),
    },
    {
      header: "Unit",
      accessor: "unit",
      width: "w-[80px]",
      render: (value) => (
        <span className="flex items-center justify-center">{value || "-"}</span>
      ),
    },
    {
      header: "MOQ",
      accessor: "moq",
      width: "w-[80px]",
      render: (value) => (
        <span className="flex items-center justify-center">{value || 0}</span>
      ),
    },
    {
      header: "BOM Status",
      accessor: "statusBom",
      width: "w-[140px]",
      render: (value) => (
        <div className="flex justify-center">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              value === "Have Bom"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {value}
          </span>
        </div>
      ),
    },
  ];

  const totalPages = pagination.totalPages || 1;
  const total = pagination.total || 0;

  return (
    <>
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex justify-between gap-3 items-center">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search FG Code, FG Desc, Model Code..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
            defaultValue={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>

        <img
          onClick={exportFinishGood}
          src="./excel.svg"
          alt="export excel"
          title="Export Data To Excel"
          className="size-9 cursor-pointer"
        />
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 h-12">
                <th className="p-3 text-xs font-bold text-gray-500 text-center w-16">
                  No
                </th>

                {columns.map((col) => (
                  <th
                    key={col.accessor}
                    className={`p-3 text-xs font-bold text-gray-500 text-center uppercase bg-gray-50 ${col.width || ""}`}
                  >
                    {col.header}
                  </th>
                ))}

                <th className="p-3 text-xs font-bold text-gray-500 uppercase text-center w-28">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="py-20 text-center h-[570px]"
                  >
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner"></div>
                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : data.length > 0 ? (
                <>
                  {data.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="hover:bg-gray-50 transition h-[51px]"
                    >
                      <td className="px-3 text-sm text-gray-400 text-center">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      {columns.map((col) => (
                        <td
                          key={col.accessor}
                          className="px-3  text-sm text-gray-600 border border-l-1"
                        >
                          {col.render
                            ? col.render(item[col.accessor], item)
                            : String(item[col.accessor] ?? "-")}
                        </td>
                      ))}

                      <td className="px-3 py-2 flex gap-2">
                        <div className="flex gap-2 items-center justify-center">
                          <button
                            onClick={() => {
                              setSelectedData(item);
                              document
                                .getElementById("ModalUpdatedFinishGood")
                                .showModal();
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-600 hover:bg-yellow-100 text-xs font-semibold transition-all"
                          >
                            <MdUpdate size={22} />
                          </button>
                        </div>
                        <div className="flex gap-2 items-center justify-center">
                          <button
                            onClick={() => {
                              deleteBom(item.id);
                            }}
                            title="Update Part"
                            className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-all"
                          >
                            <MdDelete size={22} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {Array.from({
                    length: Math.max(itemsPerPage - data.length, 0),
                  }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[51px]">
                      <td colSpan={columns.length + 2} className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="h-[570px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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
                      <p className="text-xl font-semibold">No Data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {!loading && totalPages > 1 && (
          <div className="p-2.5 bg-gray-50 border-t flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Showing <b>{(currentPage - 1) * itemsPerPage + 1}</b> to{" "}
              <b>{Math.min(currentPage * itemsPerPage, total)}</b> of{" "}
              <b>{total}</b>
            </span>

            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-2">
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
                        <span className="px-2 text-gray-400">...</span>
                      )}

                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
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
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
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
              to {
                transform: rotate(360deg);
              }
            }

            .spinner {
              animation: spin 1s linear infinite;
            }
          `,
        }}
      />

      <ModalUpdatedFinishGood
        idModal="ModalUpdatedFinishGood"
        currentData={selectedData}
        onUpdateSuccess={() =>
          getData({ page: currentPage, limit: itemsPerPage, search })
        }
      />
    </>
  );
};

export const DataTablePlanning = ({
  data = [],
  loading = false,
  getData,
  search = "",
  onSearchChange,
  page = 1,
  onPageChange,
  limit = 10,
  totalData = 0,
  id,
}) => {
  const [selectedData, setSelectedData] = useState({});
  const [inputValue, setInputValue] = useState(search);
  const debounceRef = useRef(null);

  useEffect(() => {
    setInputValue(search);
  }, [search]);

  const handleSearchInput = (e) => {
    const val = e.target.value;
    setInputValue(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (onSearchChange) onSearchChange(val);
    }, 400);
  };

  const totalPages = Math.ceil(totalData / limit) || 1;

  const columns = [
    {
      header: "FG Code",
      accessor: "fgCode",
      width: "w-[130px]",
    },
    {
      header: "Model",
      accessor: "model",
      width: "min-w-max",
      render: (value) => (
        <div className="max-w-max line-clamp-2 leading-5" title={value}>
          {value || "-"}
        </div>
      ),
    },
    {
      header: "Planning Dates & Qty",
      accessor: "qtyPlanning",
      width: "min-w-[300px]",
      render: (value) => {
        if (!Array.isArray(value) || value.length === 0) return "-";
        return (
          <div className="flex flex-wrap gap-1.5">
            {value.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center bg-blue-50 border border-blue-100 rounded-lg px-2 py-0.5 min-w-[70px]"
              >
                <span className="text-[10px] text-blue-400 font-medium">
                  {dayjs(item.planningDate).format("MMM YY")}
                </span>
                <span className="text-sm font-bold text-blue-700">
                  {Number(item.qty).toLocaleString("id-ID")}
                </span>
              </div>
            ))}
          </div>
        );
      },
    },

    ...(id
      ? []
      : [
          {
            header: "Last Update",
            accessor: "updatedAt",
            width: "min-w-max",
            render: (value) => (
              <div className="max-w-max line-clamp-2 leading-5" title={value}>
                {value ? dayjs(value).format("DD-M-YYYY HH:mm:ss") : "-"}
              </div>
            ),
          },
          {
            header: "Last Update By",
            accessor: "updatedBy",
            width: "min-w-max",
            render: (value) => (
              <div className="max-w-max line-clamp-2 leading-5" title={value}>
                {value || "-"}
              </div>
            ),
          },
        ]),
  ];

  return (
    <>
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search FG Code..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
            value={inputValue}
            onChange={handleSearchInput}
          />
        </div>
      </div>

      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 h-12">
                <th className="p-3 text-xs font-bold text-gray-500 text-center w-16">
                  No
                </th>
                {columns.map((col) => (
                  <th
                    key={col.accessor}
                    className={`p-3 text-xs font-bold text-gray-500 text-center uppercase bg-gray-50 ${col.width || ""}`}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="py-20 text-center h-[570px]"
                  >
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner" />
                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : data.length > 0 ? (
                <>
                  {data.map((item, index) => (
                    <tr
                      key={item.fgCode || index}
                      className="hover:bg-gray-50 transition h-[51px]"
                    >
                      <td className="px-3 text-sm text-gray-400 text-center">
                        {(page - 1) * limit + index + 1}
                      </td>
                      {columns.map((col) => (
                        <td
                          key={col.accessor}
                          className="px-3 text-sm text-gray-600 border border-l-1"
                        >
                          {col.render
                            ? col.render(item[col.accessor], item)
                            : String(item[col.accessor] ?? "-")}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {Array.from({ length: limit - data.length }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[51px]">
                      <td colSpan={columns.length + 2} className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="h-[570px] text-center"
                  >
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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
                      <p className="text-xl font-semibold">No Data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && totalPages > 1 && (
          <div className="p-2.5 bg-gray-50 border-t flex justify-between items-center">
            <span className="text-sm text-gray-500">
              Showing <b>{totalData === 0 ? 0 : (page - 1) * limit + 1}</b> to{" "}
              <b>{Math.min(page * limit, totalData)}</b> of <b>{totalData}</b>
            </span>

            <div className="flex gap-1">
              <button
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 || p === totalPages || Math.abs(p - page) <= 1,
                  )
                  .map((p, i, arr) => (
                    <React.Fragment key={p}>
                      {i > 0 && p - arr[i - 1] > 1 && (
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => onPageChange(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                          page === p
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
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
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
            @keyframes spin { to { transform: rotate(360deg); } }
            .spinner { animation: spin 1s linear infinite; }
          `,
        }}
      />
    </>
  );
};

export const DataTableHistory = ({ data = [], loading = false, getData }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedData, setSelectedData] = useState({});
  const itemsPerPage = 10;

  const exportHistory = async (item) => {
    try {
      const res = await axios.get(`/exportHistory/${item.id}`, {
        responseType: "blob",
      });
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Data History MRP (${dayjs(item.updatedAt).format("YYYY-MM-DD HH:mm:ss")}).xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
      toast.error(error.response?.data?.message || "Failed to export data");
    }
  };

  const columns = [
    {
      header: "Name",
      accessor: "fullname",
      render: (_, item) => (
        <span className="flex items-center justify-center h-full w-full">
          {item.fullname}
        </span>
      ),
    },
    {
      header: "Running",
      accessor: "updatedAt",
      render: (value) => (
        <div
          className="flex items-center justify-center h-full w-full"
          title={value}
        >
          {value ? dayjs(value).format("DD-M-YYYY HH:mm:ss") : "-"}
        </div>
      ),
    },
  ];

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      columns.some((col) =>
        String(item[col.accessor] || "")
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    );
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      {/* ── Toolbar ── */}
      <div className="bg-white p-4 rounded-t-xl border-x border-t border-gray-200 flex justify-between gap-3">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search..."
            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* ── Table ── */}
      <div className="bg-white rounded-b-xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
          <table className="w-full border-collapse table-auto">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 h-12">
                <th className="p-3 text-xs font-bold text-gray-500 text-center w-12 md:w-16">
                  No
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 text-center uppercase bg-gray-50">
                  Name
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 text-center uppercase bg-gray-50">
                  Running
                </th>
                <th className="p-3 text-xs font-bold text-gray-500 uppercase text-center whitespace-nowrap w-[600px]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center h-[570px]">
                    <div className="inline-block rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent spinner" />
                    <p className="mt-2 text-gray-500 font-medium">
                      Loading Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                <>
                  {paginatedData.map((item, index) => (
                    <tr
                      key={item.id || index}
                      className="hover:bg-gray-50 transition h-[51px]"
                    >
                      {/* No */}
                      <td className="px-3 text-sm text-gray-400 text-center">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      {/* Data columns */}
                      {columns.map((col) => (
                        <td
                          key={col.accessor}
                          className="px-3 text-sm text-gray-600 border border-l-1 truncate"
                        >
                          {col.render
                            ? col.render(item[col.accessor], item)
                            : String(item[col.accessor] ?? "-")}
                        </td>
                      ))}

                      {/* Action */}
                      <td className="py-2 px-2 border text-sm w-fit whitespace-nowrap">
                        <div className="flex gap-1.5 items-center justify-center flex-wrap">
                          <Link
                            to={`/history-stock/${item.id}`}
                            title="History Stock"
                            className="flex p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all items-center gap-2"
                          >
                            <MdInventory size={20} />
                            <span className="hidden md:inline text-xs font-medium whitespace-nowrap">
                              History Stock
                            </span>
                          </Link>

                          <Link
                            to={`/history-planning/${item.id}`}
                            title="History Planning"
                            className="flex p-2 rounded-lg bg-cyan-50 text-cyan-600 hover:bg-cyan-100 transition-all items-center gap-2"
                          >
                            <MdEventNote size={20} />
                            <span className="hidden md:inline text-xs font-medium whitespace-nowrap">
                              History Planning
                            </span>
                          </Link>

                          <Link
                            to={`/history-calculation/${item.id}`}
                            title="History MRP"
                            className="flex p-2 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-all items-center gap-2"
                          >
                            <LuCalculator size={20} />
                            <span className="hidden md:inline text-xs font-medium whitespace-nowrap">
                              History MRP
                            </span>
                          </Link>

                          <button
                            onClick={() => exportHistory(item)}
                            title="Export History"
                            className="flex p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-all items-center gap-2"
                          >
                            <RiExportFill size={20} />
                            <span className="hidden md:inline text-xs font-medium whitespace-nowrap">
                              Export History
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {Array.from({
                    length: itemsPerPage - paginatedData.length,
                  }).map((_, i) => (
                    <tr key={`empty-${i}`} className="h-[51px]">
                      <td colSpan={4} className="border-0" />
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td colSpan={4} className="h-[570px] text-center">
                    <div className="flex flex-col items-center opacity-40">
                      <svg
                        className="w-16 h-16 mb-4"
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
                      <p className="text-xl font-semibold">No Data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && totalPages > 1 && (
          <div className="p-2.5 bg-gray-50 border-t flex flex-wrap justify-between items-center gap-2">
            <span className="text-sm text-gray-500">
              Showing <b>{(currentPage - 1) * itemsPerPage + 1}</b> to{" "}
              <b>{Math.min(currentPage * itemsPerPage, filteredData.length)}</b>{" "}
              of <b>{filteredData.length}</b>
            </span>

            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
              >
                Prev
              </button>

              <div className="flex items-center px-2">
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
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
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
                className="px-4 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-all"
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
          @keyframes spin { to { transform: rotate(360deg); } }
          .spinner { animation: spin 1s linear infinite; }
        `,
        }}
      />

      <ModalUpdatedStock
        idModal="ModalUpdatedStock"
        currentData={selectedData}
        onUpdateSuccess={getData}
      />
    </>
  );
};
