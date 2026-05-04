import { Metadata } from "next";
import { ProductPage } from "@/components/site/ProductPage";

const HERO = "https://parshvagroup.com/wp-content/uploads/2025/03/Bn1.png";
const IMG = "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-mounting.png";

export const metadata: Metadata = {
  title: "Rubber mounting — Parshva Group",
  description:
    "Rubber Mountings are essential components used in a variety of industries, including automotive, industrial, machinery, and construction applications.",
  openGraph: {
    title: "Rubber mounting — Parshva Group",
    images: [IMG],
  },
};

export default function RubberMountingPage() {
  return (
    <ProductPage
      title="Rubber mounting"
      heroImage={HERO}
      introImage={IMG}
      sections={[
        {
          heading: "PRODUCT INTRODUCTION",
          body: (
            <p>
              Rubber Mountings are essential components used in a variety of industries,
              including automotive, industrial, machinery, and construction applications. These
              mountings are designed to absorb vibrations, reduce noise, and enhance the stability
              of equipment. Manufactured using high-quality rubber compounds, they provide
              exceptional durability, flexibility, and resistance to wear, impact, and
              environmental factors. With a wide range of customization options available, they
              can be tailored to meet specific design and functional requirements.
            </p>
          ),
        },
        {
          heading: "What makes our Rubber Mountings so useful?",
          body: (
            <p>
              Our Rubber Mountings provide superior performance by effectively isolating
              vibrations, reducing noise levels, and preventing structural damage in machinery and
              equipment. These mountings are engineered to withstand heavy loads, extreme
              temperatures, and exposure to harsh chemicals without compromising their structural
              integrity. Their high elasticity and damping properties make them ideal for
              minimizing shock and enhancing equipment longevity. Our mountings are available in
              various materials, including natural rubber, neoprene, and EPDM, to meet diverse
              industrial needs. Designed for easy installation and maintenance, they offer a
              cost-effective solution for improving operational efficiency and ensuring optimal
              equipment performance.
            </p>
          ),
        },
        {
          heading: "Standard Series Rubber Mountings",
          body: (
            <p>
              Our Standard Series Rubber Mountings are designed for general-purpose applications,
              offering reliable vibration isolation and noise reduction at an economical price.
              Manufactured using high-quality rubber compounds, these mountings provide excellent
              durability and flexibility. They are ideal for standard machinery, HVAC systems, and
              automotive applications where moderate vibration control is required. The Standard
              Series ensures consistent performance across various operational conditions, making
              them a dependable choice for everyday industrial needs.
            </p>
          ),
        },
        {
          heading: "Premium Series Rubber Mountings",
          body: (
            <p>
              For advanced applications, our Premium Series Rubber Mountings are engineered with
              specialized rubber formulations to deliver superior damping, stability, and
              load-bearing capacity. These high-performance mountings are ideal for demanding
              environments such as heavy machinery, power generation equipment, and high-speed
              industrial applications. Designed to provide long-lasting performance, they offer
              enhanced resistance to extreme conditions, including high temperatures, oil exposure,
              and continuous mechanical stress. Our premium series undergoes rigorous quality
              testing to ensure optimal functionality and durability, making them the preferred
              choice for critical applications requiring maximum vibration control and structural
              protection.
            </p>
          ),
        },
        {
          heading: "What makes our Rubber Mountings your top choice?",
          body: (
            <>
              <p>
                As a leading manufacturer and exporter of high-quality Rubber Mountings, we are
                committed to delivering precision-engineered solutions that meet the highest
                industry standards. Our mountings undergo extensive testing to ensure superior
                quality, durability, and performance. We utilize advanced manufacturing techniques,
                including compression and injection molding, to produce mountings that meet diverse
                industry requirements.
              </p>
              <p>
                Our Rubber Mountings are trusted by industries worldwide for their reliability,
                efficiency, and long service life. Whether for general-purpose use or specialized
                applications, our mountings provide an excellent solution for reducing vibrations,
                noise, and structural stress. With a dedicated research and development team, we
                continue to innovate and improve our product offerings, ensuring that our customers
                receive cutting-edge solutions that enhance equipment stability and operational
                efficiency.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
