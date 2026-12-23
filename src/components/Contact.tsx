"use client";

import { useState } from "react";
import Image from "next/image";
import { Eyebrow, Reveal } from "@/components/ui";
import { galleryPhoto } from "@/lib/gallery-data";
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
    <section id="contact" aria-labelledby="contact-title" className="on-dark relative isolate overflow-hidden bg-navy-950 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10">
        <Image
          src={galleryPhoto("terraced-hillside-village").image}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/35 to-navy-950/80" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="on-dark lg:col-span-5">
            <Eyebrow tone="light">Contact</Eyebrow>
            <h2 id="contact-title" className="mt-4 font-display text-4xl font-bold leading-tight text-cream-50 sm:text-5xl">
              Plan Your Journey With Tshewang
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream-100/85 sm:text-lg">
              Reach out directly or send an inquiry below — Tshewang personally responds to every
              message.
            </p>

            <ul className="mt-10 space-y-3">
              {DETAILS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50/10 text-gold-300">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cream-100/65">
                        {label}
                      </span>
                      <span className="mt-0.5 block text-base font-medium text-cream-50 [overflow-wrap:anywhere]">{value}</span>
                    </span>
                  </span>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-2xl border border-cream-50/15 bg-navy-950/40 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-gold-400/50 hover:bg-navy-950/60"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="rounded-2xl border border-cream-50/15 bg-navy-950/40 p-4 backdrop-blur-sm">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <a
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                "Hello Tshewang, I am interested in hiring you as a guide for my trip to Bhutan."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-6 w-full shadow-lg"
            >
              <MessageCircle size={18} />
              Chat Instantly on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="theme-scope rounded-[1.75rem] bg-cream-50 p-6 text-navy-950 shadow-2xl shadow-black/40 sm:p-10"
            >
              <p className="font-display text-2xl font-semibold text-navy-950">Send an inquiry</p>
              <p className="mt-1 text-base text-navy-800/85">Fields marked * are required.</p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Name" required>
                  <input
                    required
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="Your full name…"
                    className={inputClass}
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </Field>
                <Field label="Preferred Travel Dates">
                  <input
                    type="text"
                    name="dates"
                    autoComplete="off"
                    value={form.dates}
                    onChange={handleChange("dates")}
                    placeholder="e.g. 12–20 October 2027…"
                    className={inputClass}
                  />
                </Field>
                <Field label="Group Size">
                  <input
                    type="text"
                    name="groupSize"
                    autoComplete="off"
                    value={form.groupSize}
                    onChange={handleChange("groupSize")}
                    placeholder="e.g. 2 adults…"
                    className={inputClass}
                  />
                </Field>
                <Field label="Special Interests" full>
                  <input
                    type="text"
                    name="interests"
                    autoComplete="off"
                    value={form.interests}
                    onChange={handleChange("interests")}
                    placeholder="e.g. festivals, hiking, monasteries…"
                    className={inputClass}
                  />
                </Field>
                <Field label="Message" full>
                  <textarea
                    name="message"
                    autoComplete="off"
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder="Tell Tshewang about the trip you’re dreaming of…"
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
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
                  className="btn border border-navy-950/25 text-navy-950 hover:bg-navy-950/5"
                >
                  <MessageCircle size={17} />
                  Or Send via WhatsApp
                </button>
              </div>

              <div aria-live="polite">
                {status === "success" && (
                  <p className="mt-4 flex items-center gap-2 text-base font-medium text-green-700">
                    <CheckCircle2 size={16} className="shrink-0" />
                    Thank you — your inquiry has been emailed to Tshewang at {CONTACT.email}.
                  </p>
                )}
                {status === "error" && (
                  <p className="mt-4 flex items-center gap-2 text-base font-medium text-red-700">
                    <AlertCircle size={16} className="shrink-0" />
                    Something went wrong sending the email. Please try WhatsApp instead.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "min-h-12 w-full rounded-xl border border-navy-950/25 bg-white px-4 py-3 text-base text-navy-950 placeholder:text-navy-800/60 dark:bg-cream-100 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30";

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
      <span className="mb-1.5 block text-[0.8125rem] font-semibold uppercase tracking-wide text-navy-800/85">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      {children}
    </label>
  );
}
