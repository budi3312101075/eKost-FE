import axios from "axios";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import {
  FiHome,
  FiMapPin,
  FiHash,
  FiCheckCircle,
  FiXCircle,
  FiPlusCircle,
  FiEdit3,
  FiDollarSign,
  FiCalendar,
} from "react-icons/fi";
import { formatRupiah } from "../../utils/Utils";

export const ModalAddKost = (props) => {
  const { idModal, onSuccess } = props;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      lokasi: "",
      jumlahKamar: "",
    },
  });

  const closeModalAndReset = () => {
    const modalElement = document.getElementById(idModal);
    if (modalElement && typeof modalElement.close === "function") {
      modalElement.close();
    }
    reset();
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        name: data.name,
        lokasi: data.lokasi,
        jumlahKamar: Number(data.jumlahKamar),
      };

      const response = await axios.post(`/kost`, payload);

      toast.success(response.data.message || "Kost berhasil ditambahkan!");

      if (onSuccess) {
        onSuccess();
      }

      closeModalAndReset();
    } catch (error) {
      const apiErrorMessage =
        error.response?.data?.message ||
        "Terjadi kesalahan saat menambahkan kost.";
      toast.error(apiErrorMessage);
    }
  };

  return (
    <dialog id={idModal} className="modal modal-bottom sm:modal-middle">
      <div className="modal-box bg-white text-slate-800 max-w-2xl p-0 rounded-lg shadow-xl transition-all duration-300 ease-in-out">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-700 flex items-center">
            <FiPlusCircle className="mr-2 text-blue-600" size={24} /> Tambah
            Data Kost
          </h3>
          <button
            type="button"
            onClick={closeModalAndReset}
            className="btn btn-sm btn-circle btn-ghost bg-red-600 hover:bg-red-700 text-white"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
            <section className="p-4 border rounded-md bg-blue-50 border-blue-200 text-blue-800 space-y-1">
              <h4 className="font-semibold text-md flex items-center">
                <FiHome className="mr-2" />
                Informasi Kost
              </h4>
              <p className="text-sm">
                Lengkapi data kost baru di bawah ini. Semua field wajib diisi.
              </p>
            </section>

            {/* Nama Kost */}
            <div>
              <label
                htmlFor={`name-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Nama Kost
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.name
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiHome className="text-slate-400 flex-shrink-0" size={16} />
                <input
                  id={`name-${idModal}`}
                  type="text"
                  placeholder="Contoh: Kost Batam Center 2"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("name", {
                    required: "Nama kost wajib diisi.",
                  })}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.name.message}
                </p>
              )}
            </div>

            {/* Lokasi */}
            <div>
              <label
                htmlFor={`lokasi-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Lokasi
              </label>
              <div
                className={`flex items-start gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.lokasi
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiMapPin
                  className="text-slate-400 flex-shrink-0 mt-0.5"
                  size={16}
                />
                <textarea
                  id={`lokasi-${idModal}`}
                  rows={3}
                  placeholder="Contoh: Jl. Bukit Palem Permai No.2B, Belian, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29464"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent resize-none text-slate-800 placeholder:text-slate-400"
                  {...register("lokasi", {
                    required: "Lokasi wajib diisi.",
                  })}
                />
              </div>
              {errors.lokasi && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.lokasi.message}
                </p>
              )}
            </div>

            {/* Jumlah Kamar */}
            <div>
              <label
                htmlFor={`jumlahKamar-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Jumlah Kamar
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.jumlahKamar
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiHash className="text-slate-400 flex-shrink-0" size={16} />
                <input
                  id={`jumlahKamar-${idModal}`}
                  type="number"
                  min="0"
                  placeholder="Contoh: 24"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("jumlahKamar", {
                    required: "Jumlah kamar wajib diisi.",
                    min: {
                      value: 0,
                      message: "Jumlah kamar tidak boleh negatif.",
                    },
                  })}
                />
              </div>
              {errors.jumlahKamar && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.jumlahKamar.message}
                </p>
              )}
            </div>
          </div>

          {/* Aksi Modal */}
          <div className="modal-action px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-lg m-0">
            <button
              type="button"
              className="btn btn-ghost text-white bg-red-600 hover:bg-red-700"
              onClick={closeModalAndReset}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Menyimpan...
                </>
              ) : (
                <>
                  <FiCheckCircle className="mr-2" /> Simpan Kost
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={closeModalAndReset}>
          close
        </button>
      </form>
    </dialog>
  );
};

export const ModalUpdateKost = (props) => {
  const { idModal, selectedData, onSuccess } = props;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      lokasi: "",
      jumlahKamar: "",
    },
  });

  // Isi ulang form setiap kali data yang mau diupdate berubah (modal dibuka utk row berbeda)
  useEffect(() => {
    if (selectedData) {
      reset({
        name: selectedData.name || "",
        lokasi: selectedData.lokasi || "",
        jumlahKamar: selectedData.jumlahKamar ?? "",
      });
    }
  }, [selectedData, reset]);

  const closeModalAndReset = () => {
    const modalElement = document.getElementById(idModal);
    if (modalElement && typeof modalElement.close === "function") {
      modalElement.close();
    }
    reset();
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        name: data.name,
        lokasi: data.lokasi,
        jumlahKamar: Number(data.jumlahKamar),
      };

      const response = await axios.patch(`/kost/${selectedData.id}`, payload);

      toast.success(response.data.message || "Kost berhasil diperbarui!");

      if (onSuccess) {
        onSuccess();
      }

      closeModalAndReset();
    } catch (error) {
      const apiErrorMessage =
        error.response?.data?.message ||
        "Terjadi kesalahan saat memperbarui kost.";
      toast.error(apiErrorMessage);
    }
  };

  return (
    <dialog id={idModal} className="modal modal-bottom sm:modal-middle">
      <div className="modal-box bg-white text-slate-800 max-w-2xl p-0 rounded-lg shadow-xl transition-all duration-300 ease-in-out">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-700 flex items-center">
            <FiEdit3 className="mr-2 text-yellow-600" size={22} /> Update Data
            Kost
          </h3>
          <button
            type="button"
            onClick={closeModalAndReset}
            className="btn btn-sm btn-circle btn-ghost bg-red-600 hover:bg-red-700 text-white"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
            <section className="p-4 border rounded-md bg-yellow-50 border-yellow-200 text-yellow-800 space-y-1">
              <h4 className="font-semibold text-md flex items-center">
                <FiHome className="mr-2" />
                Informasi Kost
              </h4>
              <p className="text-sm">
                Ubah data kost di bawah ini, lalu simpan perubahan.
              </p>
            </section>

            {/* Nama Kost */}
            <div>
              <label
                htmlFor={`update-name-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Nama Kost
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.name
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiHome className="text-slate-400 flex-shrink-0" size={16} />
                <input
                  id={`update-name-${idModal}`}
                  type="text"
                  placeholder="Contoh: Kost Batam Center 2"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("name", {
                    required: "Nama kost wajib diisi.",
                  })}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.name.message}
                </p>
              )}
            </div>

            {/* Lokasi */}
            <div>
              <label
                htmlFor={`update-lokasi-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Lokasi
              </label>
              <div
                className={`flex items-start gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.lokasi
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiMapPin
                  className="text-slate-400 flex-shrink-0 mt-0.5"
                  size={16}
                />
                <textarea
                  id={`update-lokasi-${idModal}`}
                  rows={3}
                  placeholder="Contoh: Jl. Bukit Palem Permai No.2B, Belian, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29464"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("lokasi", {
                    required: "Lokasi wajib diisi.",
                  })}
                />
              </div>
              {errors.lokasi && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.lokasi.message}
                </p>
              )}
            </div>

            {/* Jumlah Kamar */}
            <div>
              <label
                htmlFor={`update-jumlahKamar-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Jumlah Kamar
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.jumlahKamar
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiHash className="text-slate-400 flex-shrink-0" size={16} />
                <input
                  id={`update-jumlahKamar-${idModal}`}
                  type="number"
                  min="0"
                  placeholder="Contoh: 24"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("jumlahKamar", {
                    required: "Jumlah kamar wajib diisi.",
                    min: {
                      value: 0,
                      message: "Jumlah kamar tidak boleh negatif.",
                    },
                  })}
                />
              </div>
              {errors.jumlahKamar && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.jumlahKamar.message}
                </p>
              )}
            </div>
          </div>

          {/* Aksi Modal */}
          <div className="modal-action px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-lg m-0">
            <button
              type="button"
              className="btn btn-ghost text-white bg-red-600 hover:bg-red-700"
              onClick={closeModalAndReset}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Menyimpan...
                </>
              ) : (
                <>
                  <FiCheckCircle className="mr-2" /> Simpan Perubahan
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={closeModalAndReset}>
          close
        </button>
      </form>
    </dialog>
  );
};

export const ModalAddKamar = (props) => {
  const { idModal, idKost, onSuccess } = props;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      harga: "",
      jatuhTempo: "",
    },
  });

  const closeModalAndReset = () => {
    const modalElement = document.getElementById(idModal);
    if (modalElement && typeof modalElement.close === "function") {
      modalElement.close();
    }
    reset();
  };

  const onSubmit = async (data) => {
    if (!idKost) {
      toast.error("Kost belum dipilih.");
      return;
    }

    try {
      const payload = {
        name: data.name,
        harga: Number(String(data.harga).replace(/[^0-9]/g, "")),
        jatuhTempo: Number(data.jatuhTempo),
      };

      const response = await axios.post(`/kamar/${idKost}`, payload);

      toast.success(response.data.message || "Kamar berhasil ditambahkan!");

      if (onSuccess) {
        onSuccess();
      }

      closeModalAndReset();
    } catch (error) {
      const apiErrorMessage =
        error.response?.data?.message ||
        "Terjadi kesalahan saat menambahkan kamar.";
      toast.error(apiErrorMessage);
    }
  };

  return (
    <dialog id={idModal} className="modal modal-bottom sm:modal-middle">
      <div className="modal-box bg-white text-slate-800 max-w-2xl p-0 rounded-lg shadow-xl transition-all duration-300 ease-in-out">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-700 flex items-center">
            <FiPlusCircle className="mr-2 text-blue-600" size={24} /> Tambah
            Kamar
          </h3>
          <button
            type="button"
            onClick={closeModalAndReset}
            className="btn btn-sm btn-circle btn-ghost bg-red-600 hover:bg-red-700 text-white"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
            <section className="p-4 border rounded-md bg-blue-50 border-blue-200 text-blue-800 space-y-1">
              <h4 className="font-semibold text-md flex items-center">
                <FiHome className="mr-2" />
                Informasi Kamar
              </h4>
              <p className="text-sm">
                Lengkapi data kamar baru untuk kost ini. Semua field wajib
                diisi.
              </p>
            </section>

            {/* Nama Kamar */}
            <div>
              <label
                htmlFor={`name-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Nama / Nomor Kamar
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.name
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiHome className="text-slate-400 flex-shrink-0" size={16} />
                <input
                  id={`name-${idModal}`}
                  type="text"
                  placeholder="Contoh: 2"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("name", {
                    required: "Nama kamar wajib diisi.",
                  })}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.name.message}
                </p>
              )}
            </div>

            {/* Harga */}
            <div>
              <label
                htmlFor={`harga-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Harga
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.harga
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiDollarSign
                  className="text-slate-400 flex-shrink-0"
                  size={16}
                />
                <input
                  id={`harga-${idModal}`}
                  type="text"
                  placeholder="Contoh: Rp 250.000"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("harga", {
                    required: "Harga wajib diisi.",
                    validate: (value) => {
                      const raw = Number(String(value).replace(/[^0-9]/g, ""));
                      if (raw < 0) return "Harga tidak boleh negatif.";
                      return true;
                    },
                    onChange: (e) => {
                      e.target.value = formatRupiah(e.target.value);
                    },
                  })}
                />
              </div>
              {errors.harga && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.harga.message}
                </p>
              )}
            </div>

            {/* Jatuh Tempo */}
            <div>
              <label
                htmlFor={`jatuhTempo-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Jatuh Tempo (tanggal)
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.jatuhTempo
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiCalendar
                  className="text-slate-400 flex-shrink-0"
                  size={16}
                />
                <input
                  id={`jatuhTempo-${idModal}`}
                  type="number"
                  min="1"
                  max="31"
                  placeholder="Contoh: 24"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("jatuhTempo", {
                    required: "Jatuh tempo wajib diisi.",
                    min: { value: 1, message: "Tanggal minimal 1." },
                    max: { value: 31, message: "Tanggal maksimal 31." },
                  })}
                />
              </div>
              {errors.jatuhTempo && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.jatuhTempo.message}
                </p>
              )}
            </div>
          </div>

          {/* Aksi Modal */}
          <div className="modal-action px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-lg m-0">
            <button
              type="button"
              className="btn btn-ghost text-white bg-red-600 hover:bg-red-700"
              onClick={closeModalAndReset}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Menyimpan...
                </>
              ) : (
                <>
                  <FiCheckCircle className="mr-2" /> Simpan Kamar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={closeModalAndReset}>
          close
        </button>
      </form>
    </dialog>
  );
};

export const ModalUpdateKamar = (props) => {
  const { idModal, selectedData, onSuccess } = props;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      harga: "",
      jatuhTempo: "",
    },
  });

  useEffect(() => {
    if (selectedData) {
      reset({
        name: selectedData.name || "",
        harga: formatRupiah(selectedData.harga ?? ""),
        jatuhTempo: selectedData.jatuhTempo ?? "",
      });
    }
  }, [selectedData, reset]);

  const closeModalAndReset = () => {
    const modalElement = document.getElementById(idModal);
    if (modalElement && typeof modalElement.close === "function") {
      modalElement.close();
    }
    reset();
  };

  const onSubmit = async (data) => {
    if (!selectedData?.idKamar) {
      toast.error("Kamar belum dipilih.");
      return;
    }

    try {
      const payload = {
        name: data.name,
        harga: Number(String(data.harga).replace(/[^0-9]/g, "")),
        jatuhTempo: Number(data.jatuhTempo),
      };

      const response = await axios.patch(
        `/kamar/${selectedData.idKamar}`,
        payload,
      );

      toast.success(response.data.message || "Kamar berhasil diperbarui!");

      if (onSuccess) {
        onSuccess();
      }

      closeModalAndReset();
    } catch (error) {
      const apiErrorMessage =
        error.response?.data?.message ||
        "Terjadi kesalahan saat memperbarui kamar.";
      toast.error(apiErrorMessage);
    }
  };

  return (
    <dialog id={idModal} className="modal modal-bottom sm:modal-middle">
      <div className="modal-box bg-white text-slate-800 max-w-2xl p-0 rounded-lg shadow-xl transition-all duration-300 ease-in-out">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-700 flex items-center">
            <FiEdit3 className="mr-2 text-yellow-600" size={22} /> Update Kamar
          </h3>
          <button
            type="button"
            onClick={closeModalAndReset}
            className="btn btn-sm btn-circle btn-ghost bg-red-600 hover:bg-red-700 text-white"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
            <section className="p-4 border rounded-md bg-yellow-50 border-yellow-200 text-yellow-800 space-y-1">
              <h4 className="font-semibold text-md flex items-center">
                <FiHome className="mr-2" />
                Informasi Kamar
              </h4>
              <p className="text-sm">
                Ubah data kamar di bawah ini, lalu simpan perubahan.
              </p>
            </section>

            {/* Nama Kamar */}
            <div>
              <label
                htmlFor={`update-name-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Nama / Nomor Kamar
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.name
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiHome className="text-slate-400 flex-shrink-0" size={16} />
                <input
                  id={`update-name-${idModal}`}
                  type="text"
                  placeholder="Contoh: Kamar 2"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("name", {
                    required: "Nama kamar wajib diisi.",
                  })}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.name.message}
                </p>
              )}
            </div>

            {/* Harga */}
            <div>
              <label
                htmlFor={`update-harga-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Harga
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.harga
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiDollarSign
                  className="text-slate-400 flex-shrink-0"
                  size={16}
                />
                <input
                  id={`update-harga-${idModal}`}
                  type="text"
                  placeholder="Contoh: Rp 250.000"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("harga", {
                    required: "Harga wajib diisi.",
                    validate: (value) => {
                      const raw = Number(String(value).replace(/[^0-9]/g, ""));
                      if (raw < 0) return "Harga tidak boleh negatif.";
                      return true;
                    },
                    onChange: (e) => {
                      e.target.value = formatRupiah(e.target.value);
                    },
                  })}
                />
              </div>
              {errors.harga && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.harga.message}
                </p>
              )}
            </div>

            {/* Jatuh Tempo */}
            <div>
              <label
                htmlFor={`update-jatuhTempo-${idModal}`}
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Jatuh Tempo (tanggal)
              </label>
              <div
                className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 transition-colors ${
                  errors.jatuhTempo
                    ? "border-red-400 bg-red-50"
                    : "border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                }`}
              >
                <FiCalendar
                  className="text-slate-400 flex-shrink-0"
                  size={16}
                />
                <input
                  id={`update-jatuhTempo-${idModal}`}
                  type="number"
                  min="1"
                  max="31"
                  placeholder="Contoh: 24"
                  className="w-full text-sm outline-none border-0 focus:border-0 focus:ring-0 focus:ring-offset-0 bg-transparent text-slate-800 placeholder:text-slate-400"
                  {...register("jatuhTempo", {
                    required: "Jatuh tempo wajib diisi.",
                    min: { value: 1, message: "Tanggal minimal 1." },
                    max: { value: 31, message: "Tanggal maksimal 31." },
                  })}
                />
              </div>
              {errors.jatuhTempo && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <FiXCircle size={12} /> {errors.jatuhTempo.message}
                </p>
              )}
            </div>
          </div>

          {/* Aksi Modal */}
          <div className="modal-action px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-lg m-0">
            <button
              type="button"
              className="btn btn-ghost text-white bg-red-600 hover:bg-red-700"
              onClick={closeModalAndReset}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Menyimpan...
                </>
              ) : (
                <>
                  <FiCheckCircle className="mr-2" /> Simpan Perubahan
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={closeModalAndReset}>
          close
        </button>
      </form>
    </dialog>
  );
};
