"use client";

import { useEffect, useMemo, useState } from "react";
import { buildApiUrl } from "@/lib/courseenglishApi";

export default function AgentDashboardPage() {
  const [agent, setAgent] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
  });

  const authHeaders = useMemo(() => {
    try {
      const token = localStorage.getItem("auth_token");
      const tokenType = localStorage.getItem("auth_token_type") || "Bearer";
      return token ? { Authorization: `${tokenType} ${token}` } : {};
    } catch {
      return {};
    }
  }, []);

  useEffect(() => {
    const fetchAgentData = async () => {
      try {
        setLoading(true);
        setError("");

        const [agentRes, studentsRes] = await Promise.all([
          fetch(buildApiUrl("/agent/me"), {
            headers: { ...authHeaders },
          }),
          fetch(buildApiUrl("/agent/students"), {
            headers: { ...authHeaders },
          }),
        ]);

        const agentJson = await agentRes.json();
        const studentsJson = await studentsRes.json();

        if (agentRes.ok && agentJson?.success) {
          setAgent(agentJson.data);
        }
        if (studentsRes.ok && studentsJson?.success) {
          setStudents(studentsJson.data || []);
        }
      } catch (err) {
        setError("Failed to load agent data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAgentData();
  }, [authHeaders]);

  const stats = useMemo(
    () => [
      { label: "Total students", value: students.length, change: "All time" },
      {
        label: "Active referrals",
        value: agent?.referral_discount ? `${agent.referral_discount}%` : "—",
        change: "Discount",
      },
      {
        label: "Commission",
        value: agent?.commission_percent
          ? `${agent.commission_percent}%`
          : "—",
        change: "Rate",
      },
      {
        label: "Status",
        value: agent?.status ? agent.status.toUpperCase() : "—",
        change: "Account",
      },
    ],
    [agent, students.length]
  );

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      const res = await fetch(buildApiUrl("/agent/new-student"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders,
        },
        body: JSON.stringify({ ...form }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error("Failed to add student.");
      }
      setStudents((prev) => [data.data, ...prev]);
      setForm({ name: "", email: "", phone: "", country: "" });
    } catch (err) {
      setError("Failed to add student.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
          Agent dashboard
        </p>
        <h1 className="text-2xl font-semibold text-slate-900">
          Welcome back{agent?.name ? `, ${agent.name}` : ""}.
        </h1>
        <p className="max-w-3xl text-slate-600">
          Manage students, referrals, and commission details from one workspace.
        </p>
        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
            {error}
          </div>
        ) : null}
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-[0_14px_48px_-32px_rgba(15,23,42,0.35)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {stat.label}
            </p>
            <p className="pt-3 text-3xl font-semibold text-slate-900">
              {stat.value}
            </p>
            <p className="text-sm font-semibold text-emerald-600">
              {stat.change}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_60px_-36px_rgba(15,23,42,0.35)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                Your students
              </p>
              <h2 className="text-lg font-semibold text-slate-900">
                Latest onboarded
              </h2>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
              {students.length} total
            </span>
          </div>
          <div className="space-y-3">
            {loading ? (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-sm text-slate-500">
                Loading students...
              </div>
            ) : students.length ? (
              students.map((student) => (
                <div
                  key={student.id}
                  className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {student.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {student.email || "No email"} •{" "}
                      {student.country || "Unknown country"}
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-slate-600">
                    {student.onboarded_at
                      ? `Onboarded ${student.onboarded_at}`
                      : "Pending onboarding"}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-sm text-slate-500">
                No students yet.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_60px_-36px_rgba(15,23,42,0.35)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
              Agent profile
            </p>
            <h2 className="text-lg font-semibold text-slate-900">Your details</h2>
          </div>
          <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-sm text-slate-700">
            <p>
              <span className="font-semibold text-slate-900">Company:</span>{" "}
              {agent?.company_name || "—"}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Referral:</span>{" "}
              {agent?.referral_code || "—"}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Commission:</span>{" "}
              {agent?.commission_percent ? `${agent.commission_percent}%` : "—"}
            </p>
            <p className="break-all">
              <span className="font-semibold text-slate-900">Link:</span>{" "}
              {agent?.referral_link || "—"}
            </p>
          </div>

          <form className="space-y-3" onSubmit={handleSubmit}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
              Add new student
            </p>
            <input
              type="text"
              placeholder="Student name"
              value={form.name}
              onChange={handleChange("name")}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-slate-300"
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange("email")}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-slate-300"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange("phone")}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-slate-300"
            />
            <input
              type="text"
              placeholder="Country"
              value={form.country}
              onChange={handleChange("country")}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-slate-300"
            />
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {saving ? "Saving..." : "Add student"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
