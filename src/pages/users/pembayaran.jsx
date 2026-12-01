import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { Upload, X, ImageIcon, Loader2 } from "lucide-react";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import { useUserProvider } from "../../utils/UserContext";
import LoadingMobile from "../../components/atoms/LoadingMobile";
import { formatRupiah } from "../../utils/Utils";
import { toast } from "react-toastify";

const BULAN_OPTIONS = [
  { value: "01", label: "Januari" },
  { value: "02", label: "Februari" },
  { value: "03", label: "Maret" },
  { value: "04", label: "April" },
  { value: "05", label: "Mei" },
  { value: "06", label: "Juni" },
  { value: "07", label: "Juli" },
  { value: "08", label: "Agustus" },
  { value: "09", label: "September" },
  { value: "10", label: "Oktober" },
  { value: "11", label: "November" },
  { value: "12", label: "Desember" },
];

const currentMonth = String(new Date().getMonth() + 1).padStart(2, "0");
const currentYear = String(new Date().getFullYear());

const Pembayaran = () => {
  const { user, loading, refetchUser } = useUserProvider();
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      bulan: currentMonth,
      tahun: currentYear,
      commentUsers: "",
      file: null,
    },
  });

  const fileValue = watch("file");

  const handleFileChange = (e, onChange) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      toast.error("Format file harus JPG atau PNG");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Ukuran file maksimal 5MB");
      return;
    }

    onChange(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeFile = () => {
    setValue("file", null);
    setPreview(null);
  };

  const onSubmit = async (data) => {
    if (!data.file) {
      toast.error("Bukti bayar harus dilampirkan");
      return;
    }

    const bulanLabel =
      BULAN_OPTIONS.find((b) => b.value === data.bulan)?.label || data.bulan;

    const result = await Swal.fire({
      title: "Ajukan pembayaran?",
      html: `Pembayaran <b>${user?.nameKamar || "-"}</b> untuk periode <b>${bulanLabel} ${data.tahun}</b> sebesar <b>${formatRupiah(user?.tagihan)}</b> akan diajukan ke admin.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, Ajukan",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    const formData = new FormData();
    formData.append("bulan", data.bulan);
    formData.append("tahun", data.tahun);
    formData.append("commentUsers", data.commentUsers);
    formData.append("file", data.file);

    setSubmitting(true);
    try {
      const res = await axios.post("/pembayaran", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Pembayaran berhasil diajukan");
      reset({
        bulan: currentMonth,
        tahun: currentYear,
        commentUsers: "",
        file: null,
      });
      setPreview(null);
      refetchUser();
    } catch (error) {
      const message =
        error?.response?.data?.message || "Gagal mengajukan pembayaran";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return <LoadingMobile />;
  }

  return (
    <LayoutMobile tab="pembayaran" user={user}>
      <form onSubmit={handleSubmit(onSubmit)} className="px-4 py-4 space-y-4">
        {/* Ringkasan tagihan */}
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-content p-4 shadow-lg shadow-primary/20">
          <p className="text-xs opacity-80">Ajukan pembayaran untuk</p>
          <p className="font-bold text-lg leading-tight">{user?.nameKamar}</p>
          <p className="text-2xl font-bold mt-1">
            {formatRupiah(user?.tagihan)}
          </p>
        </div>

        {/* Bulan & tahun */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-base-content/70 mb-1 block">
              Bulan
            </label>
            <select
              className="select select-bordered w-full rounded-xl"
              {...register("bulan", { required: true })}
            >
              {BULAN_OPTIONS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-base-content/70 mb-1 block">
              Tahun
            </label>
            <input
              type="number"
              className="input input-bordered w-full rounded-xl"
              {...register("tahun", { required: true })}
            />
          </div>
        </div>

        {/* Upload bukti bayar */}
        <div>
          <label className="text-xs font-medium text-base-content/70 mb-1 block">
            Bukti Pembayaran
          </label>

          <Controller
            name="file"
            control={control}
            render={({ field: { onChange } }) =>
              preview ? (
                <div className="relative rounded-2xl overflow-hidden border border-base-300">
                  <img
                    src={preview}
                    alt="Preview bukti bayar"
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeFile}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-base-300 py-8 cursor-pointer bg-base-100">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <ImageIcon size={20} />
                  </span>
                  <span className="text-sm font-medium">
                    Pilih foto bukti bayar
                  </span>
                  <span className="text-xs text-base-content/50">
                    JPG / PNG, maks 5MB
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, onChange)}
                  />
                </label>
              )
            }
          />
        </div>

        {/* Catatan */}
        <div>
          <label className="text-xs font-medium text-base-content/70 mb-1 block">
            Catatan (opsional)
          </label>
          <textarea
            rows={3}
            placeholder="Contoh: transfer via BCA a.n. Budi"
            className="textarea textarea-bordered w-full rounded-xl"
            {...register("commentUsers")}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full rounded-xl"
        >
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Mengirim...
            </>
          ) : (
            <>
              <Upload size={18} />
              Ajukan Pembayaran
            </>
          )}
        </button>

        <div className="h-4" />
      </form>
    </LayoutMobile>
  );
};

export default Pembayaran;
