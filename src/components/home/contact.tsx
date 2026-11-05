"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/social-links";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "sending" | "success" | "error";

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const openTo = [
  "PhD opportunities",
  "Research collaboration",
  "AI / ML roles",
  "Talks & workshops",
];

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Please share your name.";
  if (!form.email.trim()) {
    errors.email = "Please add an email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "That email address doesn't look quite right.";
  }
  if (!form.subject.trim()) errors.subject = "Please add a short subject.";
  if (form.message.trim().length < 20) {
    errors.message = "A few more details would help — at least 20 characters.";
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function updateField(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const field = event.target.name as keyof FormState;
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (status !== "idle") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0];
      document.getElementById(firstError)?.focus();
      return;
    }

    setStatus("sending");

    if (site.formEndpoint) {
      try {
        const data = new FormData();
        Object.entries(form).forEach(([key, value]) => data.append(key, value));
        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!response.ok) throw new Error("Request failed");
        setStatus("success");
        setForm(initialForm);
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry: ${form.subject}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("success");
    setForm(initialForm);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-forest text-paper"
      aria-labelledby="contact-heading"
    >
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-[0.16]" />
      <div className="pointer-events-none absolute -left-56 top-10 size-[34rem] rounded-full bg-accent/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[30rem] rounded-full bg-copper/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-[8%] top-14 hidden size-72 rounded-full border border-paper/10 lg:block" />
      <div className="pointer-events-none absolute right-[11%] top-24 hidden size-48 rounded-full border border-dashed border-paper/10 lg:block" />

      <div className="container-shell relative z-10 section-pad">
        <div className="mb-12 max-w-4xl lg:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/40">
              11 / Contact
            </span>
          </div>
          <h2
            id="contact-heading"
            className="font-serif text-[clamp(2.7rem,6vw,5.6rem)] font-normal leading-[0.94] tracking-[-0.05em]"
          >
            Let&apos;s discuss a<br />
            <span className="italic text-accent">question worth pursuing.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-paper/50">
            I am always interested in discussing research opportunities,
            Artificial Intelligence, Machine Learning, collaborative projects,
            and academic opportunities.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="flex flex-col">
            <div className="border-t border-paper/10 pt-6">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">
                Direct line
              </p>
              <a
                href={`mailto:${site.email}`}
                className="group mt-3 inline-flex items-start gap-3 font-serif text-[clamp(1.55rem,3vw,2.35rem)] leading-tight tracking-[-0.03em] text-paper transition-colors hover:text-accent"
              >
                {site.email}
                <ArrowUpRight className="mt-2 size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <div className="mt-6 grid gap-3 text-[11px] text-paper/45 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-3.5 text-copper" />
                  {site.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-3.5 text-copper" />
                  Usually replies within 2–3 days
                </span>
              </div>
            </div>

            <div className="mt-9 border-t border-paper/10 pt-6">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">
                Open to
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {openTo.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-paper/10 bg-paper/[0.04] px-3 py-1.5 text-[10px] text-paper/65"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-9 border-t border-paper/10 pt-6">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-paper/35">
                Find me
              </p>
              <SocialLinks variant="light" className="mt-4" />
            </div>

            <div className="mt-auto hidden items-center gap-3 pt-12 lg:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-25" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-paper/35">
                {site.availability}
              </p>
            </div>
          </div>

          <div className="relative rounded-[1.8rem] border border-paper/15 bg-paper p-5 text-forest shadow-[0_40px_100px_-45px_rgba(0,0,0,0.8)] sm:p-7 lg:p-8">
            <div className="mb-7 flex items-start justify-between gap-4 border-b border-[#d8d5ca] pb-5">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#6c7872]">
                  Start a conversation
                </p>
                <p className="mt-1.5 font-serif text-2xl tracking-[-0.03em]">
                  Send a message
                </p>
              </div>
              <span className="grid size-9 place-items-center rounded-full border border-[#d8d5ca] text-[#1d6b57]">
                <Mail className="size-4" strokeWidth={1.6} />
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-[#60706a]"
                  >
                    Name <span className="text-[#ad6335]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Your name"
                    className={cn(
                      "h-11 w-full rounded-lg border bg-[#f4f2eb]/70 px-3.5 text-[13px] text-[#10201b] outline-none transition-colors placeholder:text-[#8e9993] focus:border-[#1d6b57] focus:bg-white",
                      errors.name ? "border-[#b04d37]" : "border-[#d8d5ca]"
                    )}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-[10px] text-[#a34532]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-[#60706a]"
                  >
                    Email <span className="text-[#ad6335]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                    className={cn(
                      "h-11 w-full rounded-lg border bg-[#f4f2eb]/70 px-3.5 text-[13px] text-[#10201b] outline-none transition-colors placeholder:text-[#8e9993] focus:border-[#1d6b57] focus:bg-white",
                      errors.email ? "border-[#b04d37]" : "border-[#d8d5ca]"
                    )}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-[10px] text-[#a34532]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-[#60706a]"
                >
                  Subject <span className="text-[#ad6335]">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  placeholder="What would you like to discuss?"
                  className={cn(
                    "h-11 w-full rounded-lg border bg-[#f4f2eb]/70 px-3.5 text-[13px] text-[#10201b] outline-none transition-colors placeholder:text-[#8e9993] focus:border-[#1d6b57] focus:bg-white",
                    errors.subject ? "border-[#b04d37]" : "border-[#d8d5ca]"
                  )}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-[10px] text-[#a34532]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-[#60706a]"
                >
                  Message <span className="text-[#ad6335]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Tell me about the question, opportunity, or collaboration…"
                  className={cn(
                    "w-full resize-y rounded-lg border bg-[#f4f2eb]/70 px-3.5 py-3 text-[13px] leading-6 text-[#10201b] outline-none transition-colors placeholder:text-[#8e9993] focus:border-[#1d6b57] focus:bg-white",
                    errors.message ? "border-[#b04d37]" : "border-[#d8d5ca]"
                  )}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-[10px] text-[#a34532]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-1.5 flex justify-end">
                <span className="font-mono text-[8px] text-[#8e9993]">
                  Required fields marked *
                </span>
              </div>

              <div aria-live="polite">
                {status === "success" && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#1d6b57]/20 bg-[#dcebe2] p-3.5 text-[11px] leading-5 text-[#0d4a3d]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                    <p>
                      Thank you. Your message is ready — if your email app
                      didn&apos;t open, you can write directly to{" "}
                      <a
                        href={`mailto:${site.email}`}
                        className="font-semibold underline"
                      >
                        {site.email}
                      </a>
                      .
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <div className="mt-5 rounded-lg border border-[#b04d37]/20 bg-[#f7e6e0] p-3.5 text-[11px] leading-5 text-[#8a3b29]">
                    Something went wrong while sending. Please email{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-semibold underline"
                    >
                      {site.email}
                    </a>{" "}
                    directly.
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#d8d5ca] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-[10px] leading-5 text-[#6c7872]">
                  Your message opens in your email client unless a form endpoint
                  is configured.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0b1b16] px-5 text-[11px] font-semibold text-[#f7f5ef] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d6b57] disabled:pointer-events-none disabled:opacity-50"
                >
                  {status === "sending" ? "Preparing…" : "Send message"}
                  <Send className="size-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
