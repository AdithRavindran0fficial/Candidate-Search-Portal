import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { searchCandidates } from "../services/candidateService";
import type { Candidate, CandidateSearchParams } from "../types/candidate";

const educationOptions = ["BCA", "B.Tech", "M.Tech", "MBA", "MCA", "PhD"];
const dateLabel = (value: string) => value ? new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value)) : "—";
const initialFilters = { minAge: "0", maxAge: "0", gender: "", location: "", education: [] as string[], createdFrom: "", createdTo: "", lastLoginFrom: "", lastLoginTo: "" };

const asUtcDate = (value: string) => value ? `${value}T00:00:00.000Z` : undefined;

export default function Candidates() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    minAge: searchParams.get("minAge") ?? initialFilters.minAge,
    maxAge: searchParams.get("maxAge") ?? initialFilters.maxAge,
    gender: searchParams.get("gender") ?? "",
    location: searchParams.get("location") ?? "",
    education: searchParams.get("education")?.split(",").filter(Boolean) ?? [],
    createdFrom: searchParams.get("createdFrom") ?? "", createdTo: searchParams.get("createdTo") ?? "",
    lastLoginFrom: searchParams.get("lastLoginFrom") ?? "", lastLoginTo: searchParams.get("lastLoginTo") ?? "",
  }));
  const [search, setSearch] = useState(() => searchParams.get("search") ?? "");
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCandidates = useCallback(async (currentPage: number, applied = filters) => {
    setLoading(true); setError("");
    try {
      const params: CandidateSearchParams = {
        currentPage, perPage: 10,
        search: search.trim() || undefined,
        minAge: applied.minAge ? Number(applied.minAge) : undefined,
        maxAge: applied.maxAge ? Number(applied.maxAge) : undefined,
        gender: applied.gender || undefined, location: applied.location || undefined,
        education: applied.education.length ? applied.education.join(",") : undefined,
        createdFrom: asUtcDate(applied.createdFrom), createdTo: asUtcDate(applied.createdTo),
        lastLoginFrom: asUtcDate(applied.lastLoginFrom), lastLoginTo: asUtcDate(applied.lastLoginTo),
      };
      const response = await searchCandidates(params);
      if (!response.success) throw new Error(response.message || "Unable to load candidates");
      setCandidates(response.data.candidates ?? []);
      setPage(response.data.currentPage ?? currentPage);
      setTotalPages(response.data.totalPage ?? 1);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to load candidates."); }
    finally { setLoading(false); }
  }, [filters, search]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (search.trim()) next.set("search", search.trim());
    if (filters.minAge !== "0") next.set("minAge", filters.minAge);
    if (filters.maxAge !== "0") next.set("maxAge", filters.maxAge);
    if (filters.gender) next.set("gender", filters.gender);
    if (filters.location.trim()) next.set("location", filters.location.trim());
    if (filters.education.length) next.set("education", filters.education.join(","));
    for (const key of ["createdFrom", "createdTo", "lastLoginFrom", "lastLoginTo"] as const) if (filters[key]) next.set(key, filters[key]);
    setSearchParams(next, { replace: true });
  }, [filters, search, setSearchParams]);

  useEffect(() => {
    if (!sessionStorage.getItem("token")) { navigate("/", { replace: true }); return; }
    const timeout = window.setTimeout(() => { void loadCandidates(1); }, 400);
    return () => window.clearTimeout(timeout);
  }, [navigate, loadCandidates]);

  const set = (key: keyof typeof initialFilters, value: string) => setFilters((current) => ({ ...current, [key]: value }));
  const toggleEducation = (value: string) => setFilters((current) => ({ ...current, education: current.education.includes(value) ? current.education.filter((item) => item !== value) : [...current.education, value] }));
  const logout = () => { sessionStorage.clear(); navigate("/", { replace: true }); };
  const field = (label: string, key: "createdFrom" | "createdTo" | "lastLoginFrom" | "lastLoginTo", value: string) => <label className="block text-xs font-medium text-slate-600">{label}<input type="date" value={value} onChange={(e) => set(key, e.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs outline-none focus:border-blue-500" /></label>;

  return <main className="min-h-screen bg-slate-50 px-4 py-7 font-sans text-slate-900 sm:px-7">
    <div className="mx-auto max-w-7xl">
      <header className="mb-7 flex items-center justify-between"><div className="flex items-center gap-3"><div className="grid size-10 place-items-center rounded-xl bg-blue-600 font-bold text-white">C</div><div><p className="text-sm font-semibold">Candidate Search</p><p className="text-xs text-slate-500">Candidate directory</p></div></div><button onClick={logout} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:text-slate-900">Log out</button></header>
      <div className="mb-6"><p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Directory</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">Find candidates</h1><p className="mt-1 text-sm text-slate-500">Filter profiles to find the right fit for your team.</p></div>
      <form onSubmit={(e) => { e.preventDefault(); void loadCandidates(1); }} onReset={(e) => { e.preventDefault(); setFilters(initialFilters); setSearch(""); void loadCandidates(1, initialFilters); }} className="grid items-start gap-5 lg:grid-cols-[250px_1fr]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-5 flex items-center justify-between"><h2 className="font-semibold">Filters</h2><button type="reset" className="text-xs font-medium text-blue-700 hover:text-blue-900">Reset</button></div>
          <div className="space-y-5">
            <fieldset><legend className="mb-2 text-xs font-semibold text-slate-700">Age range</legend><div className="flex items-center gap-2"><input aria-label="Minimum age" type="number" min="0" placeholder="Min" value={filters.minAge} onChange={(e) => set("minAge", e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500"/><span className="text-slate-400">–</span><input aria-label="Maximum age" type="number" min="0" placeholder="Max" value={filters.maxAge} onChange={(e) => set("maxAge", e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500"/></div></fieldset>
            <label className="block text-xs font-semibold text-slate-700">Gender<select value={filters.gender} onChange={(e) => set("gender", e.target.value)} className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-blue-500"><option value="">Any gender</option><option>Male</option><option>Female</option><option>Other</option></select></label>
            <label className="block text-xs font-semibold text-slate-700">Location<input value={filters.location} onChange={(e) => set("location", e.target.value)} placeholder="City or region" className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-blue-500"/></label>
            <fieldset><legend className="mb-2 text-xs font-semibold text-slate-700">Education</legend><div className="space-y-2">{educationOptions.map((option) => <label key={option} className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600"><input type="checkbox" checked={filters.education.includes(option)} onChange={() => toggleEducation(option)} className="size-4 rounded border-slate-300 accent-blue-600"/>{option}</label>)}</div></fieldset>
            <fieldset className="space-y-3"><legend className="mb-2 text-xs font-semibold text-slate-700">Created date</legend>{field("From", "createdFrom", filters.createdFrom)}{field("To", "createdTo", filters.createdTo)}</fieldset>
            <fieldset className="space-y-3"><legend className="mb-2 text-xs font-semibold text-slate-700">Last login</legend>{field("From", "lastLoginFrom", filters.lastLoginFrom)}{field("To", "lastLoginTo", filters.lastLoginTo)}</fieldset>
            <button className="h-10 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700">Search candidates</button>
          </div>
        </aside>
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-semibold">Candidates</h2><p className="mt-0.5 text-xs text-slate-500">Page {page} of {totalPages}</p></div><div className="relative w-full sm:max-w-xs"><svg className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input aria-label="Search candidates" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search candidates by name…" className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"/></div><span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{candidates.length} results</span></div>
          {error ? <div role="alert" className="m-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</div> : loading ? <div role="status" className="p-14 text-center text-sm text-slate-500">Loading candidates…</div> : candidates.length === 0 ? <div className="p-14 text-center text-sm text-slate-500">No candidates match these filters.</div> : <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{["Candidate", "Age", "Education", "Location", "Gender", "Last login"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{candidates.map((c) => { const age = c.dob ? Math.floor((Date.now() - new Date(c.dob).getTime()) / 31557600000) : "—"; return <tr key={c.candidateId} className="hover:bg-slate-50/70"><td className="px-5 py-4"><p className="font-medium text-slate-900">{c.name}</p><p className="mt-0.5 text-xs text-slate-400">{c.address || "Candidate"}</p></td><td className="px-5 py-4 text-slate-600">{age}</td><td className="px-5 py-4 text-slate-600">{c.education || "—"}</td><td className="px-5 py-4 text-slate-600">{c.location || "—"}</td><td className="px-5 py-4 capitalize text-slate-600">{c.gender || "—"}</td><td className="px-5 py-4 text-slate-600">{dateLabel(c.lastLogin)}</td></tr>; })}</tbody></table></div>}
          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4"><span className="text-xs text-slate-500">Page {page} of {totalPages}</span><div className="flex gap-2"><button type="button" disabled={loading || page <= 1} onClick={() => void loadCandidates(page - 1)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium disabled:opacity-40">Previous</button><button type="button" disabled={loading || page >= totalPages} onClick={() => void loadCandidates(page + 1)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium disabled:opacity-40">Next</button></div></div>
        </section>
      </form>
    </div>
  </main>;
}
