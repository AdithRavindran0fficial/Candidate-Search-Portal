import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await register({ email, password });
      if (!response.success) {
        const errors = Array.isArray(response.errors) ? response.errors.join(" ") : "";
        throw new Error(errors || response.message || "Unable to create account.");
      }
      navigate("/", { replace: true, state: { registrationSuccess: response.message || "Successfully registered. Please sign in." } });
    } catch (err: unknown) {
      const data = (err as { response?: { data?: unknown } })?.response?.data;
      if (data && typeof data === "object") {
        const payload = data as Record<string, unknown>;
        const message = payload.message ?? payload.Message;
        const errors = payload.errors ?? payload.Errors;
        const detail = Array.isArray(errors) ? errors.filter((item): item is string => typeof item === "string").join(" ") : typeof errors === "string" ? errors : "";
        if (detail || typeof message === "string") {
          setError(detail || (message as string));
          return;
        }
      }
      setError(err instanceof Error && !err.message.startsWith("Request failed with status code") ? err.message : "Unable to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7fb] px-5 py-12 font-sans text-slate-900">
    <div className="pointer-events-none absolute -top-40 -left-32 size-[440px] rounded-full bg-blue-200/40 blur-3xl" />
    <div className="pointer-events-none absolute -right-32 -bottom-48 size-[520px] rounded-full bg-indigo-200/40 blur-3xl" />
    <section className="relative w-full max-w-[440px] rounded-[26px] border border-white/80 bg-white/95 p-8 shadow-[0_24px_80px_-28px_rgba(35,54,92,.24)] sm:p-11">
      <div className="mb-9 flex items-center gap-3"><div className="flex size-11 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-blue-600/20">C</div><div><p className="text-sm font-semibold tracking-tight">Candidate Search</p><p className="mt-0.5 text-xs text-slate-500">Find your next opportunity</p></div></div>
      <div className="mb-8"><p className="mb-2 text-xs font-semibold uppercase tracking-[.16em] text-blue-700">Get started</p><h1 className="text-[27px] font-semibold tracking-[-.04em]">Create your account</h1><p className="mt-2 text-sm leading-6 text-slate-500">Register with your email and password to start searching.</p></div>
      <form className="space-y-5" onSubmit={handleRegister}>
        <div><label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="register-email">Email address</label><input className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10" id="register-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div><label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="register-password">Password</label><div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50/70 pr-4 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10"><input className="h-full min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm outline-none placeholder:text-slate-400" id="register-password" name="password" type={showPassword ? "text" : "password"} placeholder="At least 8 characters" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required /><button className="ml-2 text-xs font-semibold text-slate-400 hover:text-blue-700" type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button></div><p className="mt-2 text-xs text-slate-400">Use at least 8 characters.</p></div>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}
        <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
      </form>
      <p className="mt-7 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">Already registered? <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/">Sign in</Link></p>
    </section>
  </main>;
}
