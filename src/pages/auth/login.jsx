import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaUser, FaHome, FaBuilding } from "react-icons/fa";
import { AiFillEyeInvisible } from "react-icons/ai";
import { IoEyeSharp } from "react-icons/io5";
import { TbPassword, TbArrowRight } from "react-icons/tb";
import { MdOutlineApartment } from "react-icons/md";
import { toast } from "react-toastify";
import axios from "axios";
import { useAuth } from "../../store/auth";
import { useNavigate } from "react-router-dom";
import logoPusaka from "../../images/logo.png";

/* ─── Feature Card ─────────────────────────────────────── */
const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <div
    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 mb-2.5 opacity-0 -translate-x-4 animate-lkSlideIn transition-colors duration-200 hover:bg-white/15 hover:border-white/25 cursor-default"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[9px] border border-white/20 bg-white/20 text-white">
      <Icon size={15} />
    </div>
    <div>
      <p className="text-[12.5px] font-semibold text-white mb-0.5">{title}</p>
      <p className="text-[11px] text-white/60">{desc}</p>
    </div>
  </div>
);

/* ─── Login Component ──────────────────────────────────── */
const Login = () => {
  const { register, handleSubmit, formState } = useForm();
  const { setLoginResponse } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`/login`, {
        username: data.username,
        password: data.password,
      });
      if (response.data !== undefined && response.status === 200) {
        setLoginResponse(response.data.data);
        navigate("/");
        toast.success(`Selamat datang! 🎉`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login gagal. Coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        @keyframes lkSlideIn {
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-lkSlideIn {
          animation: lkSlideIn 0.55s cubic-bezier(.22,1,.36,1) forwards;
        }

        @keyframes lkpulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        .animate-lkpulse-dot {
          animation: lkpulse-dot 2s infinite;
        }

        .font-inter { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="font-inter relative min-h-screen overflow-hidden flex items-center justify-center px-4 bg-[#F0F0F0] bg-[radial-gradient(ellipse_70%_60%_at_5%_10%,rgba(99,102,241,0.09)_0%,transparent_65%),radial-gradient(ellipse_50%_50%_at_95%_90%,rgba(167,139,250,0.12)_0%,transparent_60%),radial-gradient(ellipse_40%_40%_at_80%_10%,rgba(251,191,36,0.07)_0%,transparent_55%)]">

        {/* noise texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
          }}
        />

        {/* dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(99,102,241,0.13)_1px,transparent_1px)] bg-[length:28px_28px] [mask-image:radial-gradient(ellipse_90%_90%_at_50%_50%,black_30%,transparent_100%)]"
        />

        {/* ── Main Card ─────────────────────────────────────────── */}
        <div
          className={`relative z-10 flex w-full max-w-[920px] min-h-[560px]  rounded-[32px] overflow-hidden bg-white shadow-[0_0_0_1px_rgba(99,102,241,0.08),0_8px_24px_rgba(0,0,0,0.06),0_40px_80px_rgba(99,102,241,0.10),0_2px_4px_rgba(0,0,0,0.04)] transition-all duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] ${mounted ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-7 scale-[0.975]"
            }`}
        >
          {/* ── LEFT PANEL ──────────────────────────────────────── */}
          <div className="relative hidden md:flex  flex-none w-[42%] flex-col justify-between overflow-hidden px-10 py-12 bg-[linear-gradient(155deg,#3730a3_0%,#4f46e5_35%,#7c3aed_70%,#6d28d9_100%)]">
            {/* decorative circles */}
            <div className="pointer-events-none absolute -top-20 -left-20 h-[340px] w-[340px] rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute -bottom-15 -right-15 h-60 w-60 rounded-full bg-white/[0.04]" />
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-[220px] bg-gradient-to-b from-white/10 to-transparent" />

            {/* Logo */}
            <div className="relative z-[2] flex items-center gap-2.5">
              <img
                className="h-11 object-contain [filter:brightness(0)_invert(1)_drop-shadow(0_2px_12px_rgba(255,255,255,0.3))]"
                src={logoPusaka}
                alt="eKost"
              />
              <span className="text-xl font-extrabold text-white tracking-tight">eKost</span>
            </div>

            {/* Center content */}
            <div className="relative z-[2] flex flex-1 flex-col justify-center py-7">
              <div className="mb-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.22] bg-white/[0.14] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-green-300 animate-lkpulse-dot" />
                Platform Kost Digital
              </div>

              <h1 className="mb-3 text-[30px] font-extrabold leading-[1.25] tracking-[-1px] text-white">
                Kelola kost Anda
                <br />
                dengan <span className="not-italic text-amber-200">cerdas</span>
                <br />
                &amp; efisien.
              </h1>

              <p className="mb-7 max-w-[240px] text-[13px] leading-relaxed text-white/65">
                Sistem terintegrasi untuk manajemen hunian, keuangan, dan penghuni kost secara real-time.
              </p>

              <FeatureCard icon={FaHome} title="Manajemen Kamar" desc="Kelola hunian & ketersediaan" delay={250} />
              <FeatureCard icon={MdOutlineApartment} title="Laporan Keuangan" desc="Rekap pembayaran otomatis" delay={400} />
              <FeatureCard icon={FaBuilding} title="Multi-Properti" desc="Kelola banyak lokasi sekaligus" delay={550} />
            </div>

            {/* Footer */}
            <p className="relative z-[2] text-[11px] text-white/40">© 2026 eKost System · All rights reserved</p>
          </div>

          {/* ── RIGHT PANEL ─────────────────────────────────────── */}
          <div className="relative flex flex-1 flex-col justify-center bg-white px-7 py-13 md:px-12 md:py-[52px]">
            <div className="pointer-events-none absolute top-0 right-0 h-[220px] w-[220px] bg-[radial-gradient(circle_at_top_right,rgba(240,240,240,1)_0%,transparent_70%)]" />

            <div className="relative z-[2] mx-auto w-full max-w-[340px]">
              {/* Top pill */}
              <div className="mb-4 md:inline-flex hidden items-center gap-1.5 rounded-full border border-[#e0e0e0] bg-[#F0F0F0] px-3 py-1 text-[11.5px] font-semibold tracking-wide text-indigo-600 ">
                ✦ &nbsp;Selamat Datang Kembali
              </div>

              {/* Title */}
              <h2 className="mb-2 text-[32px] font-extrabold leading-[1.1] tracking-[-1.2px] text-gray-900">
                Masuk ke
                <br />
                <span className="bg-gradient-to-br from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Akun Anda
                </span>
              </h2>
              <p className="mb-9 text-[13.5px] leading-relaxed text-gray-400">
                Masukkan username dan password Anda untuk login.
              </p>

              {/* Form */}
              <form autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
                {/* Username */}
                <div className="mb-[18px]">
                  <label
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500"
                    htmlFor="lk-username"
                  >
                    Username
                  </label>
                  <div
                    className={`flex items-center gap-2.5 rounded-2xl border-[1.5px] px-4 py-3 transition-all duration-200 ${formState.errors.username
                      ? "border-red-500 bg-red-50 shadow-[0_0_0_4px_rgba(239,68,68,0.06)]"
                      : focusedField === "u"
                        ? "border-indigo-600 bg-white shadow-[0_0_0_4px_rgba(79,70,229,0.08),0_1px_6px_rgba(79,70,229,0.06)]"
                        : "border-gray-200 bg-white"
                      }`}
                  >
                    <FaUser
                      size={13}
                      className={`flex-shrink-0 transition-colors duration-200 ${focusedField === "u" ? "text-indigo-600" : "text-gray-300"
                        }`}
                    />
                    <input
                      id="lk-username"
                      type="text"
                      className="w-full flex-1 bg-transparent border-none text-sm font-normal text-gray-900outline-none focus:outline-none focus:ring-0 focus:border-0 placeholder:text-gray-300"
                      placeholder="Masukkan username"
                      {...register("username", {
                        required: true,
                        maxLength: 75,
                        pattern: /^[A-Za-z0-9._@-]+$/i,
                      })}
                      onFocus={() => setFocusedField("u")}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                  {formState.errors.username && (
                    <p className="mt-1.5 pl-0.5 text-[11.5px] text-red-500">⚠ Username tidak valid.</p>
                  )}
                </div>

                {/* Password */}
                <div className="mb-[18px]">
                  <label
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500"
                    htmlFor="lk-password"
                  >
                    Password
                  </label>
                  <div
                    className={`flex items-center gap-2.5 rounded-2xl border-[1.5px] px-4 py-3 transition-all duration-200 ${formState.errors.password
                      ? "border-red-500 bg-red-50 shadow-[0_0_0_4px_rgba(239,68,68,0.06)]"
                      : focusedField === "p"
                        ? "border-indigo-600 bg-white shadow-[0_0_0_4px_rgba(79,70,229,0.08),0_1px_6px_rgba(79,70,229,0.06)]"
                        : "border-gray-200 bg-white"
                      }`}
                  >
                    <TbPassword
                      size={15}
                      className={`flex-shrink-0 transition-colors duration-200 ${focusedField === "p" ? "text-indigo-600" : "text-gray-300"
                        }`}
                    />
                    <input
                      id="lk-password"
                      type={showPassword ? "text" : "password"}
                      className="w-full flex-1 border-none bg-transparent text-sm font-normal text-gray-900 outline-none focus:outline-none focus:ring-0 focus:border-0 placeholder:text-gray-300"
                      placeholder="Masukkan password"
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-form-type="other"
                      {...register("password", { required: true })}
                      onFocus={() => setFocusedField("p")}
                      onBlur={() => setFocusedField(null)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="flex flex-shrink-0 items-center border-none bg-transparent p-0 text-gray-300 outline-none transition-colors duration-200 hover:text-indigo-600"
                      tabIndex={-1}
                      aria-label="Toggle password"
                    >
                      {showPassword ? <AiFillEyeInvisible size={17} /> : <IoEyeSharp size={17} />}
                    </button>
                  </div>
                  {formState.errors.password && (
                    <p className="mt-1.5 pl-0.5 text-[11.5px] text-red-500">⚠ Password harus diisi.</p>
                  )}
                </div>

                {/* Forgot */}
                <div className="-mt-1.5 mb-6 flex justify-end">
                  <a
                    href="#"
                    className="text-[12.5px] font-medium text-indigo-600 transition-colors duration-200 hover:text-violet-600 hover:underline"
                  >
                    Lupa password?
                  </a>
                </div>

                {/* Submit */}
                <button
                  id="login-submit-btn"
                  type="submit"
                  disabled={isLoading}
                  className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl border-none bg-[linear-gradient(135deg,#4f46e5_0%,#6d28d9_60%,#7c3aed_100%)] px-6 py-[14.5px] text-[14.5px] font-bold tracking-wide text-white shadow-[0_6px_20px_rgba(79,70,229,0.3),0_2px_6px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(79,70,229,0.38),0_4px_10px_rgba(0,0,0,0.1)] hover:brightness-105 active:translate-y-0 active:shadow-[0_4px_12px_rgba(79,70,229,0.25)] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  <span className="pointer-events-none absolute inset-0 -left-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-[left] duration-500 ease-in-out group-hover:left-full" />
                  {isLoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                      Memverifikasi...
                    </>
                  ) : (
                    <>
                      Masuk Sekarang
                      <TbArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="mt-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#F0F0F0]" />
                <span className="text-[10.5px] font-semibold tracking-wide text-gray-300">SISTEM INFORMASI</span>
                <div className="h-px flex-1 bg-[#F0F0F0]" />
              </div>

              {/* Footer note */}
              <p className="mt-4 text-center text-xs leading-relaxed text-gray-300">
                Butuh akses? Hubungi <strong className="font-semibold text-gray-400">admin</strong> sistem Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;