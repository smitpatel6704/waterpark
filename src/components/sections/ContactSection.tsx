"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleCheck, LoaderCircle, Mail, Phone } from "lucide-react";

const fieldClass =
  "w-full border-b border-[#032230]/25 bg-transparent px-0 py-3.5 text-[#032230] outline-none transition placeholder:text-[#032230]/35 focus:border-[#087ea4]";

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      next.phone = "Please enter a 10-digit mobile number.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setServerError("");
    setSubmitState("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message || "Unable to submit right now.");
      }

      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setSubmitState("success");
    } catch (error) {
      setSubmitState("error");
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again."
      );
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-[#f4f7f8] py-24 sm:py-32 text-[#032230] overflow-hidden"
    >
      <div className="container section-shell relative z-10">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#087ea4] mb-3">
              Early Access
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.04] mb-5">
              Be the first to{" "}
              <span className="text-[#087ea4]">know.</span>
            </h2>
            <p className="text-base text-[#032230]/70 leading-relaxed max-w-md mb-10">
              Register for launch announcements and early access updates ahead
              of 15 March 2027.
            </p>

            <div className="space-y-4 border-t border-[#032230]/15 pt-7 text-sm font-semibold">
              <a
                href="tel:+916355918057"
                className="flex items-center gap-3 text-[#032230]/80 hover:text-[#087ea4] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#087ea4]" />
                <span>+91 63559 18057</span>
              </a>

              <a
                href="mailto:info@aquatown.in"
                className="flex items-center gap-3 text-[#032230]/80 hover:text-[#087ea4] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#087ea4]" />
                <span>info@aquatown.in</span>
              </a>
            </div>
          </motion.div>

          {/* Right Underlined Architectural Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="border border-[#032230]/15 bg-white p-7 sm:p-10"
          >
            <AnimatePresence mode="wait">
              {submitState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative py-12 text-center overflow-hidden"
                >
                  {[0, 0.45, 0.9].map((delay) => (
                    <motion.span
                      key={delay}
                      initial={{ scale: 0.3, opacity: 0.6 }}
                      animate={{ scale: 3.2, opacity: 0 }}
                      transition={{ duration: 1.8, delay, ease: "easeOut" }}
                      className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#087ea4]/50"
                    />
                  ))}

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#087ea4]/10 text-[#087ea4]">
                      <CircleCheck className="h-7 w-7" />
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#032230] mb-2">
                      You&rsquo;re on the list!
                    </h3>
                    <p className="text-sm text-[#032230]/70 max-w-sm mb-6">
                      Thank you for registering. We&rsquo;ll notify you before
                      our 15 March 2027 launch.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitState("idle")}
                      className="border-b-2 border-[#032230] pb-1 text-xs font-bold uppercase tracking-widest text-[#032230] hover:border-[#087ea4] hover:text-[#087ea4] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#032230]/60"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      className={fieldClass}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#f25430]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#032230]/60"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={fieldClass}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#f25430]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#032230]/60"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="9876543210"
                        className={fieldClass}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-[#f25430]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#032230]/60"
                    >
                      Message <span className="opacity-50">(Optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any questions or early access notes..."
                      className={`${fieldClass} resize-y min-h-24`}
                    />
                  </div>

                  {submitState === "error" && serverError && (
                    <p
                      role="alert"
                      className="border-l-2 border-[#f25430] bg-[#f25430]/10 px-4 py-3 text-xs font-medium text-[#032230]"
                    >
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitState === "submitting"}
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#032230] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#087ea4] disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087ea4]"
                  >
                    {submitState === "submitting" ? (
                      <>
                        <span>Submitting...</span>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        <span>Notify Me</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
