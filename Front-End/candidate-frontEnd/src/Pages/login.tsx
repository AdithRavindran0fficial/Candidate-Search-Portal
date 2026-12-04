import { useState } from 'react'
import { useLocation, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const registrationSuccess = (location.state as { registrationSuccess?: string } | null)?.registrationSuccess;
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      setLoading(true);
      setError("");
  
      const result = await login({ email, password });
  
      sessionStorage.setItem("token", result.token);
      sessionStorage.setItem("userId", result.userId.toString());
      sessionStorage.setItem("email", result.email);
  
      navigate("/candidates");
  
    } catch (error) {
      setError("Invalid email or password");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f7fb] px-5 py-12 font-sans text-slate-900">
      <div className="pointer-events-none absolute -top-40 -left-32 size-[440px] rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -bottom-48 size-[520px] rounded-full bg-indigo-200/40 blur-3xl" />
      <section className="relative w-full max-w-[440px] rounded-[26px] border border-white/80 bg-white/95 p-8 shadow-[0_24px_80px_-28px_rgba(35,54,92,.24)] sm:p-11">
        <div className="mb-9 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-blue-600/20" aria-hidden="true">C</div>
          <div><p className="text-sm font-semibold tracking-tight text-slate-900">Candidate Search</p><p className="mt-0.5 text-xs text-slate-500">Find your next opportunity</p></div>
        </div>
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.16em] text-blue-700">Welcome back</p>
          <h1 className="text-[27px] font-semibold tracking-[-.04em] text-slate-900">Sign in to your account</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Use your email and password to continue your search.</p>
        </div>
        {registrationSuccess && <p role="status" className="mb-5 rounded-lg bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700">{registrationSuccess}</p>}

        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">Email address</label>
            <input className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10" id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
            <div className="flex h-12 items-center rounded-xl border border-slate-200 bg-slate-50/70 pr-4 transition hover:border-slate-300 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
              <input className="h-full min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm outline-none placeholder:text-slate-400" id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              <button className="ml-2 text-xs font-semibold text-slate-400 transition hover:text-blue-700" type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>
            </div>
          </div>

          <button className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-600/20" type="submit" disabled={loading}> {loading ? "Logging in..." : "Login"} <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></button>
          {error && (
  <p className="text-red-500 text-sm">{error}</p>
)}
        </form>
        <div className="mt-8 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-400"><span className="size-1.5 rounded-full bg-emerald-500" />Secure candidate access</div>
        <p className="mt-5 text-center text-sm text-slate-500">New user? <a className="font-semibold text-blue-700 hover:text-blue-800" href="/register">Create an account</a></p>
      </section>
    </main>
  )
}
