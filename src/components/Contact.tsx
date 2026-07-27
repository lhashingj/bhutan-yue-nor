"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { CONTACT, WHATSAPP_BASE_URL } from "@/lib/constants";

const DETAILS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsappDisplay,
    href: WHATSAPP_BASE_URL,
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: CONTACT.location,
    href: undefined,
  },
];

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    dates: "",
    groupSize: "",
    interests: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Bhutan trip inquiry from ${form.name || "website visitor"}`,
          _template: "table",
          _captcha: "false",
          Name: form.name,
          Email: form.email,
          "Preferred Travel Dates": form.dates || "—",
          "Group Size": form.groupSize || "—",
          "Special Interests": form.interests || "—",
          Message: form.message || "—",
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({ name: "", email: "", dates: "", groupSize: "", interests: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleWhatsAppFallback = () => {
    const lines = [
      "Hello Tshewang, I would like to plan a trip to Bhutan.",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.dates && `Preferred Travel Dates: ${form.dates}`,
      form.groupSize && `Group Size: ${form.groupSize}`,
      form.interests && `Special Interests: ${form.interests}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);

    const url = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative bg-cream-100 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-green-600">
            Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Plan Your Journey With Tshewang
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-800/80">
            Reach out directly or send an inquiry below — Tshewang personally responds to every
            message.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            <div className="space-y-4 rounded-3xl bg-navy-950 p-8 shadow-xl">
              {DETAILS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">
                      <Icon size={20} />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-cream-100/60">
                        {label}
                      </p>
                      <p className="mt-0.5 text-base font-medium text-cream-50">{value}</p>
                    </div>
                  </div>
                );
                return (
                  <div key={label} className="rounded-2xl border border-white/10 p-5">
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}

              <a
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Tshewang, I am interested in hiring you as a guide for my trip to Bhutan."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <MessageCircle size={18} />
                Chat Instantly on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-3xl border border-navy-900/10 bg-cream-50 p-8 shadow-sm"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" required>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </Field>
              <Field label="Email" required>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </Field>
              <Field label="Preferred Travel Dates">
                <input
                  type="text"
                  value={form.dates}
                  onChange={handleChange("dates")}
                  placeholder="e.g. 12–20 October 2026"
                  className={inputClass}
                />
              </Field>
              <Field label="Group Size">
                <input
                  type="text"
                  value={form.groupSize}
                  onChange={handleChange("groupSize")}
                  placeholder="e.g. 2 adults"
                  className={inputClass}
                />
              </Field>
              <Field label="Special Interests" full>
                <input
                  type="text"
                  value={form.interests}
                  onChange={handleChange("interests")}
                  placeholder="e.g. festivals, hiking, monasteries, photography"
                  className={inputClass}
                />
              </Field>
              <Field label="Message" full>
                <textarea
                  value={form.message}
                  onChange={handleChange("message")}
                  placeholder="Tell Tshewang about the trip you're dreaming of..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                />
              </Field>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 text-sm font-semibold text-cream-50 transition-transform hover:scale-[1.01] hover:bg-navy-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Send size={17} />
                )}
                {status === "sending" ? "Sending…" : "Send Inquiry by Email"}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppFallback}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/15 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-navy-950/5"
              >
                <MessageCircle size={17} />
                Or Send via WhatsApp
              </button>
            </div>

            {status === "success" && (
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-green-700">
                <CheckCircle2 size={16} />
                Thank you — your inquiry has been emailed to Tshewang at {CONTACT.email}.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-red-700">
                <AlertCircle size={16} />
                Something went wrong sending the email. Please try WhatsApp instead.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-950 placeholder:text-navy-800/40 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30";

function Field({
  label,
  children,
  required,
  full,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-800/60">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      {children}
    </label>
  );
}
