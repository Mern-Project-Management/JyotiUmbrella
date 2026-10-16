"use client";

import React, { useState, useEffect } from "react";
import { X, Mail, Phone, FileText, CheckCircle2, Sparkles, Send, Download } from "lucide-react";
import { useCatalogueModal } from "@/context/CatalogueModalContext";

export default function CatalogueRequestModal() {
  const { isOpen, closeModal } = useCatalogueModal();

  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    description: "",
  });

  const [errors, setErrors] = useState<{
    email?: string;
    mobile?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Close on Escape key press & prevent background scrolling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
      setIsSuccess(false);
      setFormData({ email: "", mobile: "", description: "" });
      setErrors({});
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: { email?: string; mobile?: string } = {};

    // Valid email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    // Valid mobile regex (10-15 digits, allows optional +, spaces, dashes)
    const mobileDigits = formData.mobile.replace(/\D/g, "");
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Static simulation of sending request to owner via email
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={closeModal}
      />

      {/* Modal Dialog Card (Wider & Compact to completely eliminate vertical scroll) */}
      <div className="relative w-full max-w-[560px] bg-white rounded-2xl shadow-2xl border border-zinc-200/90 overflow-hidden z-10 transition-all duration-300 animate-in zoom-in-95 my-auto">
        {/* Top Accent Gradient */}
        <div className="h-1 w-full bg-gradient-to-r from-[#ed2690] via-purple-600 to-blue-600 flex-shrink-0" />

        {/* Close Button */}
        <button
          onClick={closeModal}
          type="button"
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-500 hover:text-zinc-900 flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="p-5 sm:p-7">
          {isSuccess ? (
            /* Success State */
            <div className="text-center py-4 space-y-3 animate-in fade-in zoom-in-95">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 stroke-[2.2]" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-zinc-900">
                  Request Sent Successfully!
                </h3>
                <p className="text-zinc-600 text-xs mt-1.5 max-w-xs mx-auto leading-relaxed">
                  Thank you! Your catalogue request has been sent. We will send the PDF copy to{" "}
                  <span className="font-semibold text-zinc-900">{formData.email}</span> shortly.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 rounded-full bg-zinc-900 hover:bg-black text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Form State */
            <>
              {/* Header */}
              <div className="mb-4 pr-8">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-pink-50 border border-pink-100 text-[#ed2690] text-[10px] font-mono uppercase tracking-wider font-semibold mb-1.5">
                  <Sparkles className="w-3 h-3 fill-[#ed2690]" />
                  <span>Product Catalog</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-light text-zinc-900 tracking-tight leading-snug">
                  Request Our <span className="font-semibold text-[#ed2690]">Catalogue</span>
                </h2>
                <p className="text-zinc-500 text-xs mt-1 leading-normal font-normal">
                  Enter your details to receive our wholesale &amp; corporate product catalogue.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
                {/* 2-Column Grid: Email & Mobile Number Side by Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {/* Email Address */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-700 mb-1">
                      Email Address <span className="text-[#ed2690]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                        <Mail className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        className={`w-full pl-9 pr-3 py-2 rounded-lg border text-xs text-zinc-900 placeholder:text-zinc-400 bg-zinc-50/50 focus:bg-white focus:outline-none transition-all ${
                          errors.email
                            ? "border-rose-400 focus:ring-1 focus:ring-rose-200"
                            : "border-zinc-300 focus:border-[#ed2690] focus:ring-1 focus:ring-pink-100"
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-[10px] text-rose-500 font-medium mt-0.5">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-700 mb-1">
                      Mobile Number <span className="text-[#ed2690]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                        <Phone className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.mobile}
                        onChange={(e) => {
                          setFormData({ ...formData, mobile: e.target.value });
                          if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                        }}
                        className={`w-full pl-9 pr-3 py-2 rounded-lg border text-xs text-zinc-900 placeholder:text-zinc-400 bg-zinc-50/50 focus:bg-white focus:outline-none transition-all ${
                          errors.mobile
                            ? "border-rose-400 focus:ring-1 focus:ring-rose-200"
                            : "border-zinc-300 focus:border-[#ed2690] focus:ring-1 focus:ring-pink-100"
                        }`}
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-[10px] text-rose-500 font-medium mt-0.5">
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                {/* Description / Requirement */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-700 mb-1">
                    Requirement / Description{" "}
                    <span className="text-zinc-400 font-normal normal-case">(Optional)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-2.5 left-3 pointer-events-none text-zinc-400">
                      <FileText className="w-3.5 h-3.5" />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="e.g. Inquiring for corporate gifting, custom branding, bulk orders..."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-zinc-300 text-xs text-zinc-900 placeholder:text-zinc-400 bg-zinc-50/50 focus:bg-white focus:border-[#ed2690] focus:ring-1 focus:ring-pink-100 focus:outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#ed2690] hover:bg-[#d81b7d] text-white font-semibold text-xs transition-all duration-200 shadow-md shadow-pink-500/20 active:scale-[0.98] cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending Request...</span>
                      </span>
                    ) : (
                      <>
                        <span>Submit Request</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-zinc-400 mt-1.5 font-normal">
                    PDF catalogue link will be delivered directly to your inbox.
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
