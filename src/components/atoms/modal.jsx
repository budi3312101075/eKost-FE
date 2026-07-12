import axios from "axios";
import { toast } from "react-toastify";
import { useRef, useState } from "react";
import {
  FiUploadCloud,
  FiFileText,
  FiTrash2,
  FiCheckCircle,
  FiXCircle,
  FiDownload,
} from "react-icons/fi";


export const ModalUploadPartList = (props) => {
  const { idModal, onUploadSuccess } = props;
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const fileInputRef = useRef(null);

  const closeModalAndReset = () => {
    const modalElement = document.getElementById(idModal);
    if (modalElement && typeof modalElement.close === "function") {
      modalElement.close();
    }
    setSelectedFile(null);
    setUploadStatus("idle");
    setFeedbackMessage("");
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (
        file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel"
      ) {
        setSelectedFile(file);
        setUploadStatus("file-selected");
        setFeedbackMessage("");
      } else {
        setFeedbackMessage(
          "Format file tidak valid. Harap pilih file .xlsx atau .xls",
        );
        setSelectedFile(null);
        setUploadStatus("error-filetype");
      }
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadStatus("idle");
    setFeedbackMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Fungsi untuk Drag and Drop
  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      if (
        file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel"
      ) {
        setSelectedFile(file);
        setUploadStatus("file-selected");
        setFeedbackMessage("");
      } else {
        setFeedbackMessage(
          "Format file tidak valid. Harap pilih file .xlsx atau .xls",
        );
        setSelectedFile(null);
        setUploadStatus("error-filetype");
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setFeedbackMessage("Silakan pilih file terlebih dahulu.");
      setUploadStatus("error");
      return;
    }

    setUploadStatus("uploading");
    setFeedbackMessage("Sedang mengunggah dan memproses file...");

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await axios.post("/uploadPartList", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setUploadStatus("success");
      setFeedbackMessage(
        response.data.message ||
        "File berhasil diunggah dan data telah diperbarui!",
      );
      toast.success(response.data.message || "Data berhasil diupload!");
      if (onUploadSuccess) {
        onUploadSuccess();
      }
      setSelectedFile(null);
      setUploadStatus("idle");
      setFeedbackMessage("");
      document.getElementById(idModal).close();
    } catch (error) {
      setUploadStatus("error");
      const apiErrorMessage =
        error.response?.data?.message ||
        "Terjadi kesalahan saat mengunggah file.";
      setFeedbackMessage(`${apiErrorMessage}`);
      toast.error(`${apiErrorMessage}`);
      setSelectedFile(null);
      document.getElementById(idModal).close();
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <dialog id={idModal} className="modal modal-bottom sm:modal-middle">
      <div
        className={`modal-box bg-white text-slate-800 max-w-2xl p-0 rounded-lg shadow-xl transition-all duration-300 ease-in-out`}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-700 flex items-center">
            <FiUploadCloud className="mr-2 text-blue-600" size={24} /> Upload
            Part List (Excel)
          </h3>
          <button
            onClick={closeModalAndReset}
            className="btn btn-sm btn-circle btn-ghost bg-red-600 hover:bg-red-700 text-white"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5 space-y-6 max-h-[70vh] overflow-y-auto">
          <section className="p-4 border rounded-md bg-blue-50 border-blue-200 text-blue-800 space-y-2">
            <h4 className="font-semibold text-md flex items-center">
              <FiFileText className="mr-2" />
              Upload Guidelines
            </h4>
            <p className="text-sm">
              1. Make sure your Excel file format (<code>.xlsx</code> or
              <code>.xls</code>) follows the provided template.
            </p>
            <p className="text-sm">
              2. The required columns are (example):
              <strong> Partcode</strong>, <strong>Partname, </strong>
              <strong>Unit</strong>. Refer to the template for details.
            </p>
            <div>
              <a
                href={`${import.meta.env.VITE_IP_URL
                  }/Template Upload Part Indirect.xlsx`}
                download
                className="btn btn-sm btn-outline border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white mt-1"
              >
                <FiDownload className="mr-2" /> Download Template Excel
              </a>
            </div>
          </section>

          <section>
            <label
              htmlFor={`file-upload-input-${idModal}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center w-full h-48 border-2 
                         ${isDragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-300 hover:border-slate-400"
                } 
                         border-dashed rounded-lg cursor-pointer transition-colors`}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <FiUploadCloud
                  className={`w-10 h-10 mb-3 ${isDragging ? "text-blue-600" : "text-slate-400"
                    }`}
                />
                <p
                  className={`mb-2 text-sm ${isDragging ? "text-blue-600" : "text-slate-500"
                    }`}
                >
                  <span className="font-semibold">Click To Select File</span> Or
                  Drag Files Here
                </p>
                <p className="text-xs text-slate-400">XLSX OR XLS (MAX. 5MB)</p>
              </div>
              <input
                id={`file-upload-input-${idModal}`}
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".xlsx, .xls, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                onChange={handleFileChange}
              />
            </label>
          </section>

          {selectedFile &&
            uploadStatus !== "uploading" &&
            uploadStatus !== "success" && (
              <section className="p-3 border rounded-md bg-slate-50 border-slate-200 flex justify-between items-center">
                <div className="flex items-center space-x-2 text-sm text-slate-700">
                  <FiFileText className="text-blue-600" />
                  <span>{selectedFile.name}</span>
                  <span className="text-xs text-slate-500">
                    ({(selectedFile.size / 1024).toFixed(2)} KB)
                  </span>
                </div>
                <button
                  onClick={handleRemoveFile}
                  className="text-red-500 hover:text-red-700"
                  aria-label="Hapus file"
                >
                  <FiTrash2 size={18} />
                </button>
              </section>
            )}

          {feedbackMessage && (
            <div
              className={`p-3 rounded-md text-sm
              ${uploadStatus === "success"
                  ? "bg-green-50 border-green-300 text-green-700"
                  : ""
                }
              ${uploadStatus === "error" || uploadStatus === "error-filetype"
                  ? "bg-red-50 border-red-300 text-red-700"
                  : ""
                }
              ${uploadStatus === "uploading"
                  ? "bg-sky-50 border-sky-300 text-sky-700 flex items-center"
                  : ""
                }
            `}
            >
              {uploadStatus === "uploading" && (
                <span className="loading loading-spinner loading-xs mr-2"></span>
              )}
              {uploadStatus === "success" && (
                <FiCheckCircle className="inline mr-2 mb-0.5" />
              )}
              {(uploadStatus === "error" ||
                uploadStatus === "error-filetype") && (
                  <FiXCircle className="inline mr-2 mb-0.5" />
                )}
              <div className="whitespace-pre-wrap break-words leading-relaxed">
                {feedbackMessage}
              </div>
            </div>
          )}
        </div>

        {/* Aksi Modal */}
        <div className="modal-action px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-lg">
          <button
            type="button"
            className="btn btn-ghost text-white bg-red-600 hover:bg-red-700"
            onClick={closeModalAndReset}
            disabled={uploadStatus === "uploading"}
          >
            {uploadStatus === "success" ? "Close" : "Cancel"}
          </button>
          {uploadStatus !== "success" && (
            <button
              type="button"
              className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleUpload}
              disabled={!selectedFile || uploadStatus === "uploading"}
            >
              {uploadStatus === "uploading" ? (
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Uploading...
                </>
              ) : (
                "Upload File"
              )}
            </button>
          )}
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={closeModalAndReset}>
          close
        </button>
      </form>
    </dialog>
  );
};
