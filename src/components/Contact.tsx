"use client";

import { useRef, useState } from "react";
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
type Errors = { name?: string; email?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: { name: string; email: string }, needEmail: boolean): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (needEmail) {
    if (!form.email.trim()) errors.email = "Please enter your email so Tshewang can reply.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "That email address looks incomplete. Please check it, for example you@example.com.";
  }
  return errors;
}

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
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  /** Shows the errors and moves focus to the first field that needs fixing. Returns true when all is well. */
  const check = (needEmail: boolean) => {
    const found = validate(form, needEmail);
    setErrors(found);
    const first = found.name ? "name" : found.email ? "email" : null;
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        if (field === "name" || field === "email") setErrors((prev) => ({ ...prev, [field]: undefined }));
      };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!check(true)) return;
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

      // FormSubmit answers 200 with success "false" when the form has not been activated yet.
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.success === false || data.success === "false") throw new Error("Request failed");

      setStatus("success");
      setForm({ name: "", email: "", dates: "", groupSize: "", interests: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleWhatsAppFallback = () => {
    if (!check(false)) return;
    const lines = [
      "Hello Tshewang, I would like to plan a trip to Bhutan.",
      "",
      `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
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
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              className="theme-scope rounded-[1.75rem] bg-cream-50 p-6 text-navy-950 shadow-2xl shadow-black/40 sm:p-10"
            >
              <p className="font-display text-2xl font-semibold text-navy-950">Send an inquiry</p>
              <p className="mt-1 text-base text-navy-800/85">Fields marked * are required.</p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Name" required error={errors.name} id="name">
                  <input
                    required
                    id="field-name"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange("name")}
                    placeholder="Your full name…"
                    className={inputClass}
                  />
                </Field>
                <Field label="Email" required error={errors.email} id="email">
                  <input
                    required
                    id="field-email"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "error-email" : undefined}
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

              <div role="status" aria-live="polite">
                {status === "success" && (
                  <p className="mt-4 flex items-start gap-2 rounded-xl bg-green-50 p-4 text-base font-medium text-green-800 dark:bg-green-950/40 dark:text-green-300">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Thank you. Your inquiry has been sent to Tshewang. He will reply to the email
                      address you gave.
                    </span>
                  </p>
                )}
              </div>
              <div role="alert">
                {status === "error" && (
                  <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-base font-medium text-red-800 dark:bg-red-950/40 dark:text-red-300">
                    <AlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Sorry, your inquiry could not be sent by email. Nothing was lost: please press
                      &ldquo;Or Send via WhatsApp&rdquo; to send the same details, or email{" "}
                      <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                    </span>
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
  error,
  id,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  full?: boolean;
  error?: string;
  id?: string;
}) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-[0.8125rem] font-semibold uppercase tracking-wide text-navy-800/85">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      {children}
      {error && (
        <span id={`error-${id}`} className="mt-1.5 flex items-start gap-1.5 text-base font-medium text-red-700 dark:text-red-300">
          <AlertCircle size={16} className="mt-1 shrink-0" aria-hidden="true" />
          {error}
        </span>
      )}
    </label>
  );
}
