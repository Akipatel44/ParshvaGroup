import { Metadata } from "next";
import { IMAGES } from "@/lib/site-assets";

export const metadata: Metadata = {
  title: "About Us — Parshva Group",
  description:
    "Parshva Rubber Products Pvt Ltd — experienced Rubber Technologists & Mechanical Engineers manufacturing premium rubber products to international standards.",
  openGraph: {
    title: "About Us — Parshva Group",
    description:
      "Experienced team. Multiple rubber products. International standards.",
    images: [
      {
        url: IMAGES.about,
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-hero-gradient py-20 text-primary-foreground md:py-28">
        <div className="container-x">
          <p className="eyebrow text-gold">Our story</p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">About Us</h1>
          <div className="gold-divider mt-5" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="overflow-hidden rounded-2xl ring-1 ring-border">
            <img
              src={IMAGES.about}
              alt="Parshva Group"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-base leading-relaxed text-foreground/85">
            <p>
              <strong className="font-serif text-xl text-navy">
                PARSHVA RUBBER PRODUCTS PVT LTD.
              </strong>{" "}
              is the group of well experienced, energetic, young &amp;
              professional Rubber Technologist &amp; Mechanical Engineers. The
              company is manufacturing a{" "}
              <strong>MULTIPLE Rubber products</strong> from Extrusion &amp;
              Molding process as per International standards. Our company boasts
              of a steady growth since its inception. While acquiring latest
              technology for development and production, we have steadily been
              introducing innovative products and providing customized solutions
              for various business sectors.
            </p>
            <p>
              The company has installed most sophisticated manufacturing
              facility, well equipped with latest technology machinery called
              MICROWAVE CURING SYSTEM FOR EPDM AND SILICONE RUBBER PROFILES and
              testing equipment. All these facilities are handled by well
              trained and qualified team of engineers &amp; technicians. We have
              dedicated engineers&apos; team for client support from product
              development to product supply.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
