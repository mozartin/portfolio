"use client";

import { Button } from "../../Shared/Button";
import React, { useEffect, useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import { motion } from "framer-motion";
import { BiEnvelope, BiUser, BiMessageDetail, BiCheck, BiLogoLinkedin } from "react-icons/bi";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { StudioRule } from "../../Shared/StudioRule";

function FloatingInput({ id, label, type = "text", icon: Icon, value, onChange, error, required = true }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <div className="relative">
        {Icon && (
          <Icon className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors duration-200 ${
            focused ? "text-purple" : "text-plum/30"
          }`} />
        )}
        <input
          type={type}
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          aria-required={required}
          className={`
            w-full rounded-[8px] border bg-white px-4 py-4 font-regular text-sm text-plum
            outline-none transition-all duration-200
            ${Icon ? "pl-12" : ""}
            ${focused ? "border-button-primary ring-2 ring-button-primary/15" : "border-button-primary/25 hover:border-button-primary/45"}
            ${error ? "border-red-400 ring-2 ring-red-50" : ""}
          `}
          placeholder=" "
        />
        <label
          htmlFor={id}
          className={`
            pointer-events-none absolute font-regular text-sm transition-all duration-200
            ${Icon ? "left-12" : "left-4"}
            ${isActive
              ? `-top-2.5 bg-white px-1.5 text-xs ${focused ? "text-purple" : "text-plum/50"}`
              : "top-4 text-plum/40"
            }
          `}
        >
          {label}
          {required && <span className="ml-0.5 text-purple">*</span>}
        </label>
      </div>
      {error && (
        <p className="mt-1.5 font-regular text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}

function FloatingTextarea({ id, label, value, onChange, error, required = true }) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <div className="relative">
        <BiMessageDetail className={`absolute left-4 top-4 h-5 w-5 transition-colors duration-200 ${
          focused ? "text-purple" : "text-plum/30"
        }`} />
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          aria-required={required}
          rows={5}
          className={`
            w-full resize-none rounded-[8px] border bg-white py-4 pl-12 pr-4 font-regular text-sm text-plum
            outline-none transition-all duration-200
            ${focused ? "border-button-primary ring-2 ring-button-primary/15" : "border-button-primary/25 hover:border-button-primary/45"}
            ${error ? "border-red-400 ring-2 ring-red-50" : ""}
          `}
          placeholder=" "
        />
        <label
          htmlFor={id}
          className={`
            pointer-events-none absolute left-12 font-regular text-sm transition-all duration-200
            ${isActive
              ? `-top-2.5 bg-white px-1.5 text-xs ${focused ? "text-purple" : "text-plum/50"}`
              : "top-4 text-plum/40"
            }
          `}
        >
          {label}
          {required && <span className="ml-0.5 text-purple">*</span>}
        </label>
      </div>
      {error && (
        <p className="mt-1.5 font-regular text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}

function consumeStoredEstimate() {
  if (typeof window === "undefined") return "";
  try {
    const estimate = sessionStorage.getItem("services-estimate") ?? "";
    if (estimate) {
      sessionStorage.removeItem("services-estimate");
    }
    return estimate;
  } catch {
    return "";
  }
}

export function Contact7() {
  const [agreed, setAgreed] = useState(false);
  const m = useIsMobile();
  const { url } = usePage();

  const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const estimate = consumeStoredEstimate();
    if (estimate) {
      setData("message", estimate);
    }
    // Prefill when arriving from the services estimator.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;

    post("/contact", {
      onSuccess: () => {
        reset();
        setAgreed(false);
      },
    });
  };

  return (
    <section id="contact-form" className="relative overflow-hidden bg-mist px-[5%] py-16 text-plum md:py-24 lg:py-28">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left - titles & contact info */}
          <motion.div
            initial={m ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={m ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
          >
            <StudioRule align="left" className="mb-6" />
            <p className="mb-3 font-regular italic text-purple md:mb-4">Connect</p>
            <h1 className="mb-5 font-heading text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Let&apos;s work together
            </h1>
            <p className="mb-6 font-regular text-plum/70 md:text-md">
              Tell me about your project or idea - let&apos;s see how I can help.
            </p>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple/10 text-purple">
                  <BiEnvelope className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-regular text-sm text-plum/50">Email</p>
                  <a
                    href="mailto:olena.beliavska@icloud.com"
                    className="font-regular text-sm text-plum transition-colors hover:text-purple"
                  >
                    olena.beliavska@icloud.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple/10 text-purple">
                  <BiLogoLinkedin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-regular text-sm text-plum/50">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/in/olenabeliavska"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-regular text-sm text-plum transition-colors hover:text-purple"
                  >
                    linkedin.com/in/olenabeliavska
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={m ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={m ? { duration: 0 } : { duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <div className="rounded-[8px] border border-button-primary/20 bg-white/80 p-8 shadow-none backdrop-blur-sm md:p-10">
              {recentlySuccessful && (
                <div className="mb-6 rounded-xl bg-green-50 border border-green-100 p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <BiCheck className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-green-700 font-regular text-sm">
                    Message sent! I'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <FloatingInput
                  id="name"
                  label="Your name"
                  icon={BiUser}
                  value={data.name}
                  onChange={(e) => setData("name", e.target.value)}
                  error={errors.name}
                />

                <FloatingInput
                  id="email"
                  label="Email address"
                  type="email"
                  icon={BiEnvelope}
                  value={data.email}
                  onChange={(e) => setData("email", e.target.value)}
                  error={errors.email}
                />

                <FloatingTextarea
                  id="message"
                  label="Tell me about your project"
                  value={data.message}
                  onChange={(e) => setData("message", e.target.value)}
                  error={errors.message}
                />

                {/* Custom checkbox */}
                <label className="group flex cursor-pointer items-start gap-3">
                  <div className="relative mt-0.5">
                    <input
                      type="checkbox"
                      name="privacy"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                      aria-required="true"
                      className="peer sr-only"
                    />
                    <div className="flex h-5 w-5 items-center justify-center rounded-md border-2 border-button-primary/30 transition-all duration-200 peer-checked:border-button-primary peer-checked:bg-button-primary group-hover:border-button-primary/50">
                      {agreed && <BiCheck className="h-3.5 w-3.5 text-plum" />}
                    </div>
                  </div>
                  <span className="font-regular text-sm text-plum/60 transition-colors group-hover:text-plum/80">
                    I agree to the processing of my personal data
                    <span className="ml-0.5 text-purple">*</span>
                  </span>
                </label>

                <Button
                  variant="primary-light"
                  type="submit"
                  disabled={processing || !agreed || !data.name.trim() || !data.email.trim() || !data.message.trim()}
                  className={`w-full justify-center text-purple ${
                    processing || !agreed || !data.name.trim() || !data.email.trim() || !data.message.trim()
                      ? "cursor-not-allowed opacity-55"
                      : ""
                  }`}
                >
                  {processing ? "Sending..." : "Send message"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
