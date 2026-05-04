"use client";

import { Metadata } from "next";
import {
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  MapPin,
} from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <section className="bg-hero-gradient py-20 text-primary-foreground md:py-28">
        <div className="container-x">
          <p className="eyebrow text-gold">Get in touch</p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">Contact Us</h1>
          <div className="gold-divider mt-5" />
          <p className="mt-5 max-w-2xl text-white/80">
            Looking for high-quality rubber products or have any inquiries? Get
            in touch with us today!
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Ask us anything
              </h2>
              <div className="gold-divider mt-4" />
            </div>

            <div className="space-y-4 text-sm">
              <a
                href="tel:+919904670230"
                className="card-elevated flex items-center gap-4 p-5 hover:border-gold/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-gold">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif text-base font-semibold text-navy">
                    +91 9904670230 &nbsp;·&nbsp; +91 9016250960
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Mon – Sat, 9:30 AM – 7:00 PM IST
                  </div>
                </div>
              </a>

              <a
                href="mailto:info@parshvagroup.com"
                className="card-elevated flex items-center gap-4 p-5 hover:border-gold/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-gold">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif text-base font-semibold text-navy">
                    info@parshvagroup.com
                  </div>
                  <div className="text-xs text-muted-foreground">
                    We reply within one business day
                  </div>
                </div>
              </a>

              <div className="card-elevated flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif text-base font-semibold text-navy">
                    Parshva Rubber Products Pvt Ltd
                  </div>
                  <div className="mt-1 text-sm leading-relaxed text-foreground/80">
                    Plot No. E-246, Bol GIDC, Sanand,
                    <br />
                    Ahmedabad – 382210, Gujarat, India
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-navy transition hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <form
            className="card-elevated space-y-5 p-6 md:p-8 lg:col-span-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" placeholder="John Doe" />
              <Field
                label="Your email"
                name="email"
                type="email"
                placeholder="john@company.com"
              />
            </div>
            <Field
              label="Subject"
              name="subject"
              placeholder="How can we help?"
            />
            <div>
              <label className="mb-2 block text-sm font-medium text-navy">
                Your message (optional)
              </label>
              <textarea
                rows={6}
                name="message"
                placeholder="Share a few details about your requirement…"
                className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-md bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-navy-deep sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-navy"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
      />
    </div>
  );
}
