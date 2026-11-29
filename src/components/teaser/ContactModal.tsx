"use client";

import { useEffect, useState } from "react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send. Please try again."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-deep/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg rounded-3xl border border-foam/20 bg-navy p-6 sm:p-8 text-foam shadow-2xl backdrop-blur-xl anim-fade-up">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-foam/60 hover:bg-foam/10 hover:text-foam transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {status === "success" ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-aqua/20 text-3xl">
              💧
            </div>
            <h3 className="font-display text-3xl font-bold text-foam">You&apos;re on the list!</h3>
            <p className="mt-3 text-sm text-foam/70">
              Thank you for signing up. We&apos;ll notify you with exclusive preview access for Aquatown.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-aqua px-8 py-3 font-mono text-xs font-bold tracking-widest text-navy transition-transform hover:scale-105 cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        ) : (
          <>
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-aqua">AQUATOWN · VIP PREVIEW</p>
              <h3 className="font-display mt-2 text-3xl font-black tracking-tight text-foam">
                Be the first in<span className="text-coral">.</span>
              </h3>
              <p className="mt-2 text-sm text-foam/70">
                Receive private launch updates and exclusive opening day access.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] text-foam/60 mb-1.5 uppercase">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam placeholder:text-foam/30 focus:border-aqua focus:outline-none focus:ring-1 focus:ring-aqua transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] text-foam/60 mb-1.5 uppercase">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam placeholder:text-foam/30 focus:border-aqua focus:outline-none focus:ring-1 focus:ring-aqua transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] text-foam/60 mb-1.5 uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam placeholder:text-foam/30 focus:border-aqua focus:outline-none focus:ring-1 focus:ring-aqua transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] text-foam/60 mb-1.5 uppercase">
                  Message (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any questions or group booking interest?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam placeholder:text-foam/30 focus:border-aqua focus:outline-none focus:ring-1 focus:ring-aqua transition-colors resize-none"
                />
              </div>

              {status === "error" && (
                <p className="font-mono text-xs text-coral">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-xl bg-gradient-to-r from-aqua to-teal py-3.5 font-display text-base font-bold text-navy shadow-lg transition-all duration-300 hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                {status === "loading" ? "SUBMITTING..." : "NOTIFY ME 💧"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
