"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(formData: FormData) {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch (e) {
      setStatus("error");
    }
  }

  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-2 text-white/70 max-w-2xl">Tell us about your project and we’ll reply within 24 hours.</p>

      <form
        action={onSubmit}
        className="mt-8 grid gap-4 max-w-xl card p-6"
      >
        <label className="grid gap-2">
          <span className="text-sm text-white/70">Name</span>
          <input name="name" required className="rounded-lg bg-black/30 border border-[--border] px-3 py-2 outline-none focus:border-[--color-accent]" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-white/70">Email</span>
          <input name="email" type="email" required className="rounded-lg bg-black/30 border border-[--border] px-3 py-2 outline-none focus:border-[--color-accent]" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-white/70">Message</span>
          <textarea name="message" rows={5} required className="rounded-lg bg-black/30 border border-[--border] px-3 py-2 outline-none focus:border-[--color-accent]" />
        </label>
        <button disabled={status === "sending"} className="btn-primary px-5 py-2 text-sm font-medium">
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        {status === "success" && <div className="text-green-400 text-sm">Message sent!</div>}
        {status === "error" && <div className="text-red-400 text-sm">Something went wrong. Try again.</div>}
      </form>
    </div>
  );
}
