import { Metadata } from "next";
import { ProductPage } from "@/components/site/ProductPage";

const HERO = "https://parshvagroup.com/wp-content/uploads/2025/03/Bn1.png";
const IMG = "https://parshvagroup.com/wp-content/uploads/2025/03/Rubber-Molded-parts.png";

export const metadata: Metadata = {
  title: "Rubber Molded parts — Parshva Group",
  description:
    "Rubber Molded Parts are essential components used in a variety of industries, including automotive, industrial, medical, and consumer applications.",
  openGraph: {
    title: "Rubber Molded parts — Parshva Group",
    images: [IMG],
  },
};

export default function RubberMoldedPartsPage() {
  return (
    <ProductPage
      title="Rubber Molded parts"
      heroImage={HERO}
      introImage={IMG}
      sections={[
        {
          heading: "PRODUCT INTRODUCTION",
          body: (
            <p>
              Rubber Molded Parts are essential components used in a variety of industries,
              including automotive, industrial, medical, and consumer applications. These parts
              are manufactured through precision molding techniques, ensuring high-quality,
              durable, and flexible products. They offer excellent resistance to wear, impact,
              and extreme environmental conditions, making them suitable for demanding
              applications. With a wide range of customization options available, they can be
              tailored to meet specific design and functional requirements.
            </p>
          ),
        },
        {
          heading: "What makes our Rubber Molded Parts so useful?",
          body: (
            <p>
              Our Rubber Molded Parts provide exceptional performance by offering superior
              durability, flexibility, and resistance to harsh chemicals, high temperatures, and
              mechanical stress. These parts ensure a tight seal, reduce vibrations, and enhance
              the efficiency of machinery and equipment. They are designed to withstand prolonged
              exposure to challenging conditions without losing their shape or functionality. With
              a variety of material options available, including natural rubber, silicone,
              nitrile, and EPDM, our molded parts can be customized to meet specific industrial
              requirements. Their ease of installation and maintenance makes them a cost-effective
              solution for businesses looking for reliable and long-lasting rubber components.
              Additionally, our rubber molded parts are designed with precision to ensure a perfect
              fit, reducing downtime and improving overall equipment performance.
            </p>
          ),
        },
        {
          heading: "Standard Series Rubber Molded Parts",
          body: (
            <p>
              Our Standard Series Rubber Molded Parts are designed for general-purpose
              applications, offering dependable performance at an economical price. These parts
              are manufactured using high-quality rubber compounds, making them suitable for
              everyday industrial, automotive, and consumer applications. They provide excellent
              wear resistance and ensure a secure fit for standard machinery and equipment. The
              Standard Series is ideal for applications that require moderate durability and
              flexibility, providing consistent performance in various operational conditions.
            </p>
          ),
        },
        {
          heading: "Premium Series Rubber Molded Parts",
          body: (
            <p>
              For advanced applications, our Premium Series Rubber Molded Parts are engineered
              with specialized rubber compounds to deliver enhanced durability, resilience, and
              precision. These high-performance parts are ideal for critical applications where
              superior sealing, shock absorption, and chemical resistance are required. Designed
              for demanding environments, they provide long-lasting performance in extreme
              conditions. Our premium series undergoes advanced testing and strict quality control
              processes to ensure optimal functionality, even in high-stress applications such as
              heavy machinery, aerospace, and high-temperature environments.
            </p>
          ),
        },
        {
          heading: "What makes our Rubber Molded Parts your top choice?",
          body: (
            <>
              <p>
                As a leading manufacturer and exporter of high-quality Rubber Molded Parts, we are
                committed to delivering precision-engineered solutions that meet the highest
                industry standards. Our products undergo rigorous testing to ensure superior
                quality, durability, and performance. We employ advanced manufacturing techniques,
                including compression, transfer, and injection molding, to create products that
                meet diverse industry demands.
              </p>
              <p>
                Our Rubber Molded Parts are trusted by industries worldwide for their reliability,
                efficiency, and long service life. Whether for general-purpose use or specialized
                applications, our molded parts provide an excellent solution for ensuring optimal
                performance, durability, and cost-effectiveness across a wide range of industries.
                With a dedicated research and development team, we continue to innovate and improve
                our product offerings, ensuring that our customers receive cutting-edge solutions
                that enhance their operational efficiency and safety.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
