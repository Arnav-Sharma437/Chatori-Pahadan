"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { ScrollGarnish } from "@/components/motion/ScrollGarnish";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { HimalayanBackdrop } from "@/components/ui/HimalayanBackdrop";
import { cn } from "@/lib/cn";

const SUBJECT_OPTIONS = [
  "Order & Delivery Support",
  "Festive & Corporate Gifting",
  "Wholesale & Stockist Inquiry",
  "Press & Collaborations",
] as const;

const SOCIAL_LINKS = [
  { label: "Instagram", handle: "@chatoripahadan", href: "https://instagram.com" },
  { label: "Facebook", handle: "/chatoripahadan", href: "https://facebook.com" },
  { label: "YouTube", handle: "@chatoripahadan", href: "https://youtube.com" },
] as const;

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: SUBJECT_OPTIONS[0],
  message: "",
};

export function ContactPageView() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  }

  return (
    <>
      {/* Minimal Himalayan Contact Hero */}
      <section className="relative overflow-hidden border-b border-parchment bg-cream/60 py-16 sm:py-24">
        <HimalayanBackdrop variant="peaks" />
        <ScrollGarnish
          variant="nimbu"
          degrees={260}
          className="absolute top-10 right-6 z-10 hidden h-20 w-20 md:block lg:right-16"
        />

        {/* Subtle Himalayan Ridge Contour */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full fill-ivory/75 sm:h-28"
        >
          <path d="M0,160 L0,115 L180,55 L340,105 L560,30 L780,95 L980,45 L1190,100 L1440,38 L1440,160 Z" />
        </svg>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-4"
          >
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-chilli uppercase">
              <Mountain className="h-4 w-4" aria-hidden="true" />
              Palampur, Himachal Pradesh · 1,472m
            </p>
            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-ink uppercase sm:text-6xl">
              Write to Our Mountain Kitchen
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Questions about a jar, festive gifting boxes, or stocking Chatori
              Pahadan? Drop us a note or message us directly on WhatsApp.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Contact Grid */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <HimalayanBackdrop variant="botanical" />
        <Container className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Direct Details, WhatsApp & Socials */}
            <ScrollReveal className="space-y-8 lg:col-span-5">
              <div className="glass-ivory space-y-5 rounded-3xl border border-parchment p-6 shadow-sm sm:p-8">
                <div className="space-y-1">
                  <p className="text-xs font-bold tracking-[0.2em] text-forest uppercase">
                    Direct Connect
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink uppercase sm:text-3xl">
                    Reach Us Anytime
                  </h2>
                </div>

                <div className="space-y-4 border-t border-parchment pt-5 text-sm">
                  <a
                    href="mailto:namaste@chatoripahadan.in"
                    className="flex items-start gap-3.5 text-ink transition-colors hover:text-chilli"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-ivory text-chilli">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                        Email
                      </p>
                      <p className="font-medium">namaste@chatoripahadan.in</p>
                    </div>
                  </a>

                  <a
                    href="tel:+919800000000"
                    className="flex items-start gap-3.5 text-ink transition-colors hover:text-chilli"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-ivory text-chilli">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                        Phone
                      </p>
                      <p className="font-medium">+91 98000 00000</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 text-ink">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-ivory text-forest">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                        Kitchen &amp; Dispatch
                      </p>
                      <p className="font-medium">
                        Palampur, Kangra Valley, Himachal Pradesh 176061
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 text-ink">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-ivory text-forest">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                        Hours
                      </p>
                      <p className="font-medium">Mon – Sat, 9:30 AM – 6:30 PM IST</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="pt-2">
                  <a
                    href="https://wa.me/919800000000?text=Namaste%20Chatori%20Pahadan!%20I%20would%20like%20to%20inquire%20about%20your%20jars."
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 border-2 border-ink bg-forest px-6 py-4 font-display text-sm font-bold tracking-wider text-ivory uppercase transition-colors hover:bg-mustard hover:text-ink"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-ivory rounded-3xl border border-parchment p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.2em] text-chilli uppercase">
                  Follow the Harvest
                </p>
                <div className="mt-4 divide-y divide-parchment">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between py-3 text-sm transition-colors hover:text-chilli"
                    >
                      <div>
                        <span className="font-display text-base font-bold text-ink uppercase group-hover:text-chilli">
                          {social.label}
                        </span>
                        <span className="ml-2.5 text-xs text-ink-muted">
                          {social.handle}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-chilli"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Contact Form */}
            <ScrollReveal delay={0.1} className="lg:col-span-7">
              <div className="glass-ivory rounded-3xl border border-parchment p-6 shadow-sm sm:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[380px] flex-col items-center justify-center space-y-5 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-mustard text-ink">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <div className="max-w-md space-y-2">
                      <h2 className="font-display text-3xl font-bold text-ink uppercase">
                        Dhanyavaad, {form.name}!
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                        Your message regarding{" "}
                        <strong className="font-semibold text-ink">
                          {form.subject}
                        </strong>{" "}
                        has been noted. Our Kangra kitchen team will get back to
                        you within 24 hours.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="border-2 border-ink bg-chilli px-7 py-3 font-display text-xs font-bold tracking-wider text-ivory uppercase transition-colors hover:bg-mustard hover:text-ink"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-xs font-bold tracking-[0.2em] text-chilli uppercase">
                        Send a Note
                      </p>
                      <h2 className="font-display text-3xl font-bold tracking-tight text-ink uppercase">
                        Tell Us What You&apos;re Looking For
                      </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold tracking-wider text-ink uppercase"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Aarna Sharma"
                          className="w-full border-2 border-parchment bg-cream/35 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-ivory focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold tracking-wider text-ink uppercase"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@example.com"
                          className="w-full border-2 border-parchment bg-cream/35 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-ivory focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold tracking-wider text-ink uppercase"
                        >
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+91 98XXX XXXXX"
                          className="w-full border-2 border-parchment bg-cream/35 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-ivory focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-bold tracking-wider text-ink uppercase"
                        >
                          Subject *
                        </label>
                        <select
                          id="contact-subject"
                          value={form.subject}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              subject: e.target.value,
                            }))
                          }
                          className="w-full border-2 border-parchment bg-cream/35 px-4 py-3 text-sm text-ink focus:border-ink focus:bg-ivory focus:outline-none"
                        >
                          {SUBJECT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold tracking-wider text-ink uppercase"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Share your order number, gifting quantity, or question..."
                        className="w-full resize-y border-2 border-parchment bg-cream/35 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-ivory focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className={cn(
                        "inline-flex w-full items-center justify-center gap-2 border-2 border-ink bg-chilli px-8 py-4 font-display text-sm font-bold tracking-wider text-ivory uppercase transition-colors hover:bg-mustard hover:text-ink sm:w-auto"
                      )}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </>
  );
}
