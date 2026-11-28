"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { slug: string; name: string; group: string };

const SALES_EMAIL = "sales@parshvagroup.com";

/**
 * There is no form backend yet, so submitting composes an email to the sales
 * inbox in the visitor's mail client with every field filled in.
 */
export function ContactForm({ products }: { products: Option[] }) {
  const params = useSearchParams();
  const preselected = products.find((p) => p.slug === params.get("product"))?.slug ?? "";
  const [sent, setSent] = useState(false);

  const groups = Array.from(new Set(products.map((p) => p.group)));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const product = products.find((p) => p.slug === get("product"));
    const subject = `Enquiry${product ? `: ${product.name}` : ""} from ${get("name")}${get("company") ? ` (${get("company")})` : ""}`;
    const body = [
      `Name: ${get("name")}`,
      get("company") ? `Company: ${get("company")}` : null,
      `Email: ${get("email")}`,
      get("phone") ? `Phone: ${get("phone")}` : null,
      product ? `Product: ${product.name}` : null,
      "",
      get("message"),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
    window.location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Company" name="company" autoComplete="organization" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="product" className="mb-2 block text-sm font-medium text-ink">
          Product of interest
        </label>
        <select
          id="product"
          name="product"
          defaultValue={preselected}
          key={preselected}
          className="h-12 w-full appearance-none rounded-xl border border-input bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%235a6b7d%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat px-4 text-sm text-ink transition outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
        >
          <option value="">General enquiry / not sure yet</option>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {products
                .filter((p) => p.group === g)
                .map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
          Requirement
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Sizes, quantities, compound, standard and application…"
          className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-ink transition outline-none placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
      </div>
      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Opens your email app with a message to {SALES_EMAIL}.
        </p>
        <button
          type="submit"
          className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-7 sm:w-auto text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Send enquiry
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
      <p
        role="status"
        className={cn(
          "flex items-center gap-2 rounded-xl bg-lime-soft px-4 py-3 text-sm text-[#55660f] transition-opacity",
          sent ? "opacity-100" : "sr-only opacity-0",
        )}
      >
        <CheckCircle2 className="h-4 w-4" />
        Your email app should now be open with the enquiry ready to send. If not, write to {SALES_EMAIL}.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-brand">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-12 w-full rounded-xl border border-input bg-white px-4 text-sm text-ink transition outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
      />
    </div>
  );
}
