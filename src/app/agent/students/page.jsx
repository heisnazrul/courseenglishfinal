"use client";

import { useEffect, useMemo, useState } from "react";
import { buildApiUrl } from "@/lib/courseenglishApi";

export default function AgentStudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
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
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const res = await fetch(buildApiUrl("/agent/students"), {
          headers: { ...authHeaders },
        });
        const json = await res.json();
        if (res.ok && json?.success) {
          setStudents(json.data || []);
        }
      } catch {
        setError("Failed to load students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [authHeaders]);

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
      setShowModal(false);
    } catch {
      setError("Failed to add student.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            Students
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Manage your student list
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          Add new student
        </button>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      ) : null}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {loading ? (
          <div className="text-sm text-slate-500">Loading students...</div>
        ) : students.length ? (
          <div className="space-y-3">
            {students.map((student) => (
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
            ))}
          </div>
        ) : (
          <div className="text-sm text-slate-500">No students yet.</div>
        )}
      </div>

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-slate-900/50"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Add new student
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-sm font-semibold text-slate-500"
              >
                Close
              </button>
            </div>
            <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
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
                {saving ? "Saving..." : "Save student"}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
