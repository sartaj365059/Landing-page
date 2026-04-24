"use client";

import { FormEvent, useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  practiceType: string;
  claimVolume: string;
  painPoints: string[];
  message: string;
  calendarPreference: string;
};

const painOptions = [
  "High denial rates",
  "AR over 60+ days",
  "Credentialing delays",
  "Billing staffing shortages",
  "Coding-related revenue leakage"
];

const initialState: FormData = {
  name: "",
  email: "",
  phone: "",
  practiceType: "",
  claimVolume: "",
  painPoints: [],
  message: "",
  calendarPreference: ""
};

export function LeadForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const togglePain = (value: string) => {
    setForm((prev) => ({
      ...prev,
      painPoints: prev.painPoints.includes(value)
        ? prev.painPoints.filter((item) => item !== value)
        : [...prev.painPoints, value]
    }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const payload = { ...form };
      await Promise.all([
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }),
        fetch("/api/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })
      ]);
      setStatus("success");
      setForm(initialState);
      setStep(1);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="glass rounded-3xl p-6 shadow-glass">
      <p className="text-sm font-semibold text-brand-secondary">Step {step} of 3</p>
      {step === 1 && (
        <div className="mt-4 grid gap-3">
          <input required placeholder="Full name" className="rounded-xl border p-3" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="email" placeholder="Work email" className="rounded-xl border p-3" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input required placeholder="Phone" className="rounded-xl border p-3" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
      )}
      {step === 2 && (
        <div className="mt-4 grid gap-3">
          <input required placeholder="Practice type (e.g., Cardiology)" className="rounded-xl border p-3" value={form.practiceType} onChange={(e) => setForm({ ...form, practiceType: e.target.value })} />
          <select required className="rounded-xl border p-3" value={form.claimVolume} onChange={(e) => setForm({ ...form, claimVolume: e.target.value })}>
            <option value="">Monthly claim volume</option>
            <option>1,000-5,000</option>
            <option>5,001-15,000</option>
            <option>15,001-50,000</option>
          </select>
          <input placeholder="Preferred calendar slot or link" className="rounded-xl border p-3" value={form.calendarPreference} onChange={(e) => setForm({ ...form, calendarPreference: e.target.value })} />
        </div>
      )}
      {step === 3 && (
        <div className="mt-4 grid gap-3">
          <div className="grid gap-2">
            {painOptions.map((pain) => (
              <label key={pain} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.painPoints.includes(pain)} onChange={() => togglePain(pain)} />
                {pain}
              </label>
            ))}
          </div>
          <textarea placeholder="Anything we should know?" className="min-h-28 rounded-xl border p-3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div>
      )}

      <div className="mt-6 flex gap-3">
        {step > 1 && (
          <button type="button" onClick={() => setStep(step - 1)} className="rounded-xl border px-4 py-2 text-sm font-medium">
            Back
          </button>
        )}
        {step < 3 ? (
          <button type="button" onClick={() => setStep(step + 1)} className="rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white">
            Continue
          </button>
        ) : (
          <button type="submit" className="rounded-xl bg-brand-secondary px-4 py-2 text-sm font-semibold text-white" disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : "Get Free Revenue Audit"}
          </button>
        )}
      </div>

      {status === "success" && <p className="mt-3 text-sm text-emerald-600">Thanks! Our team will contact you shortly.</p>}
      {status === "error" && <p className="mt-3 text-sm text-red-600">Unable to submit right now. Please try again.</p>}
    </form>
  );
}
