import { useEffect, useState, type FormEvent } from "react";
import { submitContactToSheet } from "@/lib/submit-contact";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const result = await submitContactToSheet({ data: formData });
      if (!result.ok) {
        setStatus("error");
        setErrorMessage(result.message);
        return;
      }

      setStatus("success");
      setFormData({ name: "", phone: "", email: "", message: "", website: "" });
    } catch (error) {
      console.error("Contact submission error:", error);
      setStatus("error");
      setErrorMessage(
        "We couldn't send your message right now. Please try again.",
      );
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setErrorMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-deep/80 backdrop-blur-md transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="anim-fade-up relative w-full max-w-lg rounded-3xl border border-foam/20 bg-navy p-6 text-foam shadow-2xl backdrop-blur-xl sm:p-8">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-5 right-5 cursor-pointer rounded-full p-2 text-foam/60 transition-colors hover:bg-foam/10 hover:text-foam"
          aria-label="Close modal"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {status === "success" ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-aqua/20 text-3xl">
              💧
            </div>
            <h3 className="font-tight text-3xl font-bold text-foam">
              You&apos;re on the list!
            </h3>
            <p className="mt-3 text-sm text-foam/70">
              Thank you for signing up. We&apos;ll notify you with exclusive
              preview access for Aquatown.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 cursor-pointer rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-8 py-3 font-mono text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
            >
              CLOSE
            </button>
          </div>
        ) : (
          <>
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-aqua">
                AQUATOWN · VIP PREVIEW
              </p>
              <h3 className="font-tight mt-2 text-3xl font-black tracking-tight text-foam">
                Be the first in<span className="text-aqua">.</span>
              </h3>
              <p className="mt-2 text-sm text-foam/70">
                Receive private launch updates and exclusive opening day access.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-foam/60 uppercase">
                  Message (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any questions or group booking interest?"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-foam/20 bg-foam/5 px-4 py-3 text-sm text-foam transition-colors placeholder:text-foam/30 focus:border-aqua focus:ring-1 focus:ring-aqua focus:outline-none"
                />
              </div>

              {status === "error" && errorMessage ? (
                <p
                  role="alert"
                  className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200"
                >
                  {errorMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="font-tight w-full cursor-pointer rounded-xl bg-gradient-to-r from-aqua-500 to-ocean-600 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:opacity-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "SAVING..." : "NOTIFY ME 💧"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ContactModal;
