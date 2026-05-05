"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  MapPin,
} from "lucide-react";

export default function ContactPage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-hero-gradient py-20 text-primary-foreground md:py-28"
      >
        <div className="container-x">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="eyebrow text-gold"
          >
            Get in touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 font-serif text-4xl md:text-5xl"
          >
            Contact Us
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="gold-divider mt-5 origin-left"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-5 max-w-2xl text-white/80"
          >
            Looking for high-quality rubber products or have any inquiries? Get
            in touch with us today!
          </motion.p>
        </div>
      </motion.section>

      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7 }}
        className="section-pad"
      >
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 lg:col-span-2"
          >
            <div>
              <p className="eyebrow">Get in touch</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
                Ask us anything
              </h2>
              <div className="gold-divider mt-4" />
            </div>

            <div className="space-y-4 text-sm">
              <motion.a
                href="tel:+919904670230"
                className="card-elevated flex items-center gap-4 p-5 hover:border-gold/50"
                whileHover={{ x: 4, boxShadow: "0 15px 30px -10px rgba(0,0,0,0.1)" }}
              >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                    <div className="font-serif text-base font-semibold text-foreground">
                    +91 9904670230 &nbsp;·&nbsp; +91 9016250960
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Mon – Sat, 9:30 AM – 7:00 PM IST
                  </div>
                </div>
              </motion.a>

              <motion.a
                href="mailto:info@parshvagroup.com"
                className="card-elevated flex items-center gap-4 p-5 hover:border-gold/50"
                whileHover={{ x: 4, boxShadow: "0 15px 30px -10px rgba(0,0,0,0.1)" }}
              >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                    <div className="font-serif text-base font-semibold text-foreground">
                    info@parshvagroup.com
                  </div>
                  <div className="text-xs text-muted-foreground">
                    We reply within one business day
                  </div>
                </div>
              </motion.a>

              <motion.div
                className="card-elevated flex items-center gap-4 p-5"
                whileHover={{ x: 4, boxShadow: "0 15px 30px -10px rgba(0,0,0,0.1)" }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif text-base font-semibold text-foreground">
                    Parshva Rubber Products Pvt Ltd
                  </div>
                  <div className="mt-1 text-sm leading-relaxed text-foreground/80">
                    Plot No. E-246, Bol GIDC, Sanand,
                    <br />
                    Ahmedabad – 382210, Gujarat, India
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="flex gap-2 pt-2">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground/80 transition hover:border-gold hover:text-primary"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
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
              <label className="mb-2 block text-sm font-medium text-foreground">
                Your message (optional)
              </label>
              <textarea
                rows={6}
                name="message"
                placeholder="Share a few details about your requirement…"
                className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <motion.button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-md bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-navy-deep sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </motion.section>
    </motion.div>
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
        className="mb-2 block text-sm font-medium text-foreground"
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
