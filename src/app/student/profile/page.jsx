"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildApiUrl } from "@/lib/courseenglishApi";
import { useCourseEnglishSettings } from "@/lib/courseenglishSettings";

function getAuth() {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
  const tokenType = typeof window !== "undefined" ? localStorage.getItem("auth_token_type") || "Bearer" : "Bearer";
  return { token, tokenType };
}

export default function StudentProfilePage() {
  const { isArabic } = useCourseEnglishSettings();
  const fileRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
    birth_date: "",
    gender: "",
    country: "",
    city: "",
    address: "",
    postal_code: "",
    national_id: "",
    alt_phone: "",
  });

  const t = useMemo(
    () =>
      isArabic
        ? {
            title: "الملف الشخصي",
            subtitle: "قم بإدارة معلوماتك الشخصية وإعدادات الحساب.",
            save: "حفظ التغييرات",
            changingPhone: "تغيير رقم الجوال",
            changingPassword: "تغيير كلمة المرور",
            name: "الاسم",
            email: "البريد الإلكتروني",
            phone: "رقم الجوال",
            password: "كلمة المرور",
            birthDate: "تاريخ الميلاد",
            gender: "النوع",
            country: "الدولة",
            city: "المدينة",
            address: "العنوان",
            postalCode: "الرمز البريدي",
            nationalId: "رقم الهوية",
            altPhone: "رقم جوال بديل",
            success: "تم تحديث البيانات بنجاح",
            error: "حدث خطأ، حاول مرة أخرى",
            genderPlaceholder: "اختر النوع",
            male: "ذكر",
            female: "أنثى",
          }
        : {
            title: "Profile",
            subtitle: "Manage your account information.",
            save: "Save changes",
            changingPhone: "Change phone",
            changingPassword: "Change password",
            name: "Name",
            email: "Email",
            phone: "Phone",
            password: "Password",
            birthDate: "Birth date",
            gender: "Gender",
            country: "Country",
            city: "City",
            address: "Address",
            postalCode: "Postal code",
            nationalId: "National ID",
            altPhone: "Alternative phone",
            success: "Profile updated successfully",
            error: "Something went wrong",
            genderPlaceholder: "Select gender",
            male: "Male",
            female: "Female",
          },
    [isArabic]
  );

  useEffect(() => {
    let ignore = false;

    async function loadMe() {
      const { token, tokenType } = getAuth();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(buildApiUrl("/student/me"), {
          headers: {
            Accept: "application/json",
            Authorization: `${tokenType} ${token}`,
          },
          cache: "no-store",
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.message || "Failed");

        const user = json?.data || {};
        if (ignore) return;

        setForm((prev) => ({
          ...prev,
          name: user?.name || "",
          email: user?.email || "",
          phone: user?.phone || "",
          birth_date: user?.birth_date || "",
          gender: user?.gender || "",
          country: user?.country || "",
          city: user?.city || "",
          address: user?.address || "",
          postal_code: user?.postal_code || "",
          national_id: user?.national_id || "",
          alt_phone: user?.alt_phone || "",
        }));
        setAvatarPreview(user?.avatar || "");
      } catch {
        if (!ignore) setMessage(t.error);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadMe();
    return () => {
      ignore = true;
    };
  }, [t.error]);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (saving) return;

    const { token, tokenType } = getAuth();
    if (!token) return;

    setSaving(true);
    setMessage("");

    try {
      const data = new FormData();
      data.append("name", form.name || "");
      data.append("email", form.email || "");
      data.append("phone", form.phone || "");
      if (form.password) {
        data.append("password", form.password);
        data.append("password_confirmation", form.password_confirmation || "");
      }
      if (avatarFile) data.append("avatar", avatarFile);

      const res = await fetch(buildApiUrl("/student/update-profile"), {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `${tokenType} ${token}`,
        },
        body: data,
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.message || t.error);
      }

      const user = json?.data || {};
      localStorage.setItem("auth_user", JSON.stringify(user));
      setForm((prev) => ({ ...prev, password: "", password_confirmation: "" }));
      setMessage(t.success);
    } catch (err) {
      setMessage(err?.message || t.error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500">...</div>;
  }

  return (
    <div className="space-y-6">
      <section className="text-right">
        <h1 className="text-3xl font-black text-[#102233]">{t.title}</h1>
        <p className="mt-1 text-lg text-slate-500">{t.subtitle}</p>
      </section>

      <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 space-y-8">
        <div className="flex flex-col gap-4 mg:gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="grid h-32 w-32 place-items-center overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="avatar" className="h-full w-full object-cover" />
                ) : (
                  <i className="fa-regular fa-user text-[40px] text-slate-300" />
                )}
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-2 right-0 grid h-9 w-9 place-items-center rounded-full bg-[#1277BE] text-white shadow"
              >
                <i className="fa-solid fa-pen" />
              </button>
              <input ref={fileRef} type="file" className="hidden" accept="image/*" onChange={onAvatarChange} />
            </div>

            <div className="">
              <p className="text-lg font-black text-[#102233]">{form.name || (isArabic ? "الاسم" : "Name")}</p>
              <p className="text-slate-500">{form.email || "—"}</p>
              {message ? <p className="mt-1 text-[14px] font-semibold text-[#1277BE]">{message}</p> : null}
            </div>
          </div>

          <div className="flex flex-wrap gap-3"></div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
          <Field label={t.name} value={form.name} onChange={(v) => setField("name", v)} />
          <Field label={t.email} value={form.email} onChange={(v) => setField("email", v)} type="email" />
          <Field
            label={t.phone}
            value={form.phone}
            onChange={(v) => setField("phone", v)}
            after={
              <button type="button" className="rounded-xl border border-[#1277BE] px-3 py-1.5 text-[12px] font-bold text-[#1277BE]">
                {t.changingPhone}
              </button>
            }
          />
          <Field
            label={t.password}
            value={form.password}
            onChange={(v) => setField("password", v)}
            type="password"
            after={
              <button type="button" className="rounded-xl border border-[#1277BE] px-3 py-1.5 text-[12px] font-bold text-[#1277BE]">
                {t.changingPassword}
              </button>
            }
          />
          <Field label={t.birthDate} value={form.birth_date} onChange={(v) => setField("birth_date", v)} placeholder={isArabic ? "يوم / شهر / سنة" : "DD/MM/YYYY"} />
          <div className="space-y-2 ">
            <label className="block text-[15px] font-bold text-[#102233]">{t.gender}</label>
            <select
              value={form.gender}
              onChange={(e) => setField("gender", e.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-300 bg-white px-4 text-[16px] text-slate-500"
            >
              <option value="">{t.genderPlaceholder}</option>
              <option value="male">{t.male}</option>
              <option value="female">{t.female}</option>
            </select>
          </div>
          <Field label={t.country} value={form.country} onChange={(v) => setField("country", v)} />
          <Field label={t.city} value={form.city} onChange={(v) => setField("city", v)} />
          <Field label={t.address} value={form.address} onChange={(v) => setField("address", v)} />
          <Field label={t.postalCode} value={form.postal_code} onChange={(v) => setField("postal_code", v)} />
          <Field label={t.nationalId} value={form.national_id} onChange={(v) => setField("national_id", v)} />
          <Field label={t.altPhone} value={form.alt_phone} onChange={(v) => setField("alt_phone", v)} />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-2xl bg-[#1277BE] px-8 py-3 text-[15px] font-bold text-white shadow disabled:opacity-60"
          >
            {saving ? "..." : t.save}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", after }) {
  return (
    <div className="space-y-2">
      <label className="block text-[15px] font-bold text-[#102233]">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || ""}
          className="h-12 w-full rounded-2xl border border-slate-300 px-4 text-[16px] text-[#102233] placeholder:text-slate-400"
        />
        {after ? after : null}
      </div>
    </div>
  );
}
