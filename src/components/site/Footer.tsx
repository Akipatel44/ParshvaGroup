"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  MapPin,
} from "lucide-react";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-navy-gradient text-primary-foreground"
    >
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/20">
              <span className="font-serif text-xl text-gradient-gold">P</span>
            </div>
            <div>
              <div className="font-serif text-lg">Parshva Group</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                Rubber Products Pvt Ltd
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            A factory with absolute high quality — manufacturing premium rubber
            products through extrusion and molding to international standards.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-base text-gradient-gold">
            Products
          </h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/rubber-profile" className="hover:text-white">
                Rubber Profile
              </Link>
            </li>
            <li>
              <Link href="/silicon-rubber-gasket" className="hover:text-white">
                Silicone Rubber Profile
              </Link>
            </li>
            <li>
              <Link href="/o-ring" className="hover:text-white">
                O-Ring
              </Link>
            </li>
            <li>
              <Link href="/agriculture-pipe-gasket" className="hover:text-white">
                Agriculture Pipe Gasket
              </Link>
            </li>
            <li>
              <Link href="/mechanical-gaskets" className="hover:text-white">
                Mechanical Gaskets
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-base text-gradient-gold">
            Company
          </h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-serif text-base text-gradient-gold">
            Get in touch
          </h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-white/75" />
              <a href="tel:+919033515515" className="hover:text-white">
                +91 9033515515
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-white/75" />
              <span>+91 9904670230 &nbsp;·&nbsp; +91 9016250960</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-white/75" />
              <a
                href="mailto:info@parshvagroup.com"
                className="hover:text-white"
              >
                info@parshvagroup.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 text-white/75" />
              <span>Let's chat on WhatsApp</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/75" />
              <span className="leading-relaxed">
                Plot No. E-246, Bol GIDC,
                <br />
                Sanand, Ahmedabad – 382210,
                <br />
                Gujarat, India
              </span>
            </li>
          </ul>

          <div className="mt-5 flex gap-2">
            {[Facebook, Twitter, Instagram].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                aria-label="social"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/5 text-white/80 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-white"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/55 md:flex-row">
          <p>
            © {new Date().getFullYear()} Parshva Rubber Products Pvt Ltd. All
            rights reserved.
          </p>
          <p>Crafted for global clients — serving USA & worldwide.</p>
        </div>
      </div>
    </motion.footer>
  );
}
