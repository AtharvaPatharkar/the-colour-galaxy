"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Lock, User, ArrowLeft, AlertCircle } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldsUnlocked, setFieldsUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.success) {
        setError(payload.message || "Invalid Admin ID or password.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <div className="h-[3px] w-full tcg-spectrum-bar" />

      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <Link href="/" className="inline-flex justify-center">
              <BrandLogo className="h-14 w-auto" width={170} height={72} />
            </Link>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#532C8C]">
                Restricted Access
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0D0E14] mt-1">
                Admin Panel Sign In
              </h1>
              <p className="text-xs text-[#525563] mt-1">
                Manage customer product enquiries and ImageKit gallery media.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6E4DF] shadow-xl p-6 sm:p-8 space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-bold text-[#272935]"
                >
                  Admin ID / Email
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-email"
                    name="tcg_admin_login_id"
                    type="text"
                    required
                    autoComplete="off"
                    readOnly={!fieldsUnlocked}
                    onFocus={() => setFieldsUnlocked(true)}
                    onMouseDown={() => setFieldsUnlocked(true)}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter admin email"
                    className="w-full pl-9 pr-3 py-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-[#532C8C]/15 bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold text-[#272935]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-password"
                    name="tcg_admin_login_secret"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    readOnly={!fieldsUnlocked}
                    onFocus={() => setFieldsUnlocked(true)}
                    onMouseDown={() => setFieldsUnlocked(true)}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-9 pr-10 py-3 text-xs rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-[#532C8C]/15 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="p-1.5 text-gray-400 hover:text-[#532C8C] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] disabled:opacity-60 text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md cursor-pointer"
              >
                {loading ? "Signing In..." : "Sign In to Admin Panel"}
              </button>
            </form>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525563] hover:text-[#0D0E14] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
