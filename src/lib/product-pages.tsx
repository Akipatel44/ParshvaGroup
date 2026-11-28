import { IMAGES, PRODUCT_CATALOG } from "./site-assets";
import type { ProductSection } from "@/components/site/ProductSections";

const catalogImage = (slug: string): string =>
  PRODUCT_CATALOG.find((p) => p.slug === slug)?.image ?? IMAGES.productHero.oRing;

export type ProductPageData = {
  slug: string;
  title: string;
  description: string;
  heroImage: string;
  introImage: string;
  sections: ProductSection[];
};

export const PRODUCT_PAGES: ProductPageData[] = [
  {
    slug: "o-ring",
    title: "O-Ring",
    description:
      "Precision O-Rings in Nitrile, EPDM, Silicone and Viton for automotive, aerospace, plumbing, hydraulic and pneumatic systems.",
    heroImage: IMAGES.productBanner,
    introImage: IMAGES.productHero.oRing,
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            O-Rings are versatile sealing components widely used in various
            industrial applications to prevent leaks and ensure airtight or
            watertight seals. These circular elastomeric rings are designed to
            withstand extreme temperatures, pressure variations, and exposure to
            chemicals. Our O-Rings are manufactured from high-quality rubber and
            polymer materials, offering exceptional durability and reliability
            in demanding conditions. They are extensively used in automotive,
            aerospace, plumbing, hydraulic, and pneumatic systems, ensuring
            optimal performance and longevity.
          </p>
        ),
      },
      {
        heading: "What makes our O-Rings so useful?",
        body: (
          <p>
            Our O-Rings are engineered to offer superior sealing performance in
            both static and dynamic applications. They exhibit exceptional
            resistance to wear, ensuring long-term durability and reliability.
            With outstanding elasticity and compression set resistance, they
            maintain their sealing integrity even under extreme pressure and
            temperature variations. Additionally, our O-Rings are available in a
            wide range of sizes and materials, including Nitrile, EPDM,
            Silicone, and Viton, to suit diverse industrial requirements. Their
            ability to prevent fluid and gas leakage makes them indispensable
            components in high-performance sealing applications.
          </p>
        ),
      },
      {
        heading: "Standard Series O-Rings",
        body: (
          <p>
            Our Standard Series O-Rings are ideal for general sealing
            applications. Made from high-quality rubber compounds, these O-Rings
            offer excellent elasticity and resilience, making them suitable for
            moderate pressure and temperature conditions. They provide
            dependable performance in plumbing, automotive, and light industrial
            applications.
          </p>
        ),
      },
      {
        heading: "Premium Series O-Rings",
        body: (
          <p>
            For demanding environments, our Premium Series O-Rings provide
            superior resistance to extreme temperatures, high pressure, and
            aggressive chemicals. Manufactured from advanced elastomers such as
            Viton, Nitrile, and EPDM, these O-Rings ensure enhanced sealing
            capabilities and extended durability. They are widely used in
            aerospace, marine, and heavy-duty industrial applications where
            precision and reliability are crucial.
          </p>
        ),
      },
      {
        heading: "What makes our O-Rings your top choice?",
        body: (
          <>
            <p>
              We are a trusted manufacturer and exporter of high-quality
              O-Rings, offering precision-engineered sealing solutions for
              various industries. Our commitment to innovation and rigorous
              quality control ensures that our O-Rings meet or exceed industry
              standards.
            </p>
            <p>
              Our O-Rings deliver exceptional sealing performance, durability,
              and resistance to environmental factors. Used by engineers,
              mechanics, and manufacturers worldwide, our products provide
              long-term reliability, cost-effectiveness, and versatility for a
              broad range of applications. Whether for standard or
              high-performance requirements, our O-Rings offer the perfect
              sealing solution for your needs.
            </p>
          </>
        ),
      },
    ],
  },
  {
    slug: "rubber-profile",
    title: "Rubber Profiles",
    description:
      "Extruded rubber profiles for sealing, cushioning, and protective applications.",
    heroImage: IMAGES.productBanner,
    introImage: IMAGES.productHero.rubberProfile,
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Rubber profiles are versatile extruded components designed for
            sealing, cushioning, and protection in various industrial
            applications. Manufactured through precision extrusion processes,
            these profiles provide consistent quality and dimensional accuracy.
          </p>
        ),
      },
      {
        heading: "Applications",
        body: (
          <p>
            Our rubber profiles are used in automotive weatherstripping, door
            seals, window gaskets, and industrial equipment protection. They
            offer excellent flexibility, durability, and resistance to
            environmental factors.
          </p>
        ),
      },
      {
        heading: "Material Options",
        body: (
          <p>
            Available in EPDM, Nitrile, Silicone, and natural rubber compounds,
            our profiles can be customized to meet specific performance
            requirements including temperature resistance, chemical
            compatibility, and durometer specifications.
          </p>
        ),
      },
      {
        heading: "Custom Solutions",
        body: (
          <p>
            We offer custom profile extrusion for unique shapes and
            specifications. Our engineering team works closely with clients to
            develop profiles that meet exact requirements.
          </p>
        ),
      },
      {
        heading: "Quality Assurance",
        body: (
          <p>
            All rubber profiles undergo rigorous testing to ensure dimensional
            consistency, material properties, and performance standards
            compliance. We maintain strict quality control throughout the
            manufacturing process.
          </p>
        ),
      },
    ],
  },
  {
    slug: "silicon-rubber-gasket",
    title: "Silicone Rubber Gaskets",
    description:
      "High-temperature silicone gaskets for extreme environment sealing applications.",
    heroImage: IMAGES.productBanner,
    introImage: IMAGES.productHero.siliconeGasket,
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Silicone rubber gaskets are engineered for applications requiring
            exceptional temperature resistance and flexibility. These gaskets
            maintain their sealing properties across a wide temperature range,
            from cryogenic to high-temperature environments.
          </p>
        ),
      },
      {
        heading: "Temperature Resistance",
        body: (
          <p>
            Our silicone gaskets perform reliably from -60°C to 200°C, with some
            grades extending to 250°C. This wide operating range makes them
            ideal for automotive engines, industrial ovens, and aerospace
            applications.
          </p>
        ),
      },
      {
        heading: "Chemical Compatibility",
        body: (
          <p>
            Silicone gaskets exhibit excellent resistance to oils, fuels, ozone,
            and various chemicals. They maintain flexibility and sealing
            integrity even when exposed to aggressive substances.
          </p>
        ),
      },
      {
        heading: "Applications",
        body: (
          <p>
            Commonly used in engine gaskets, pressure cookers, industrial
            sealing, and food-grade equipment where both high temperature and
            flexibility are required.
          </p>
        ),
      },
      {
        heading: "Custom Manufacturing",
        body: (
          <p>
            We provide custom-molded silicone gaskets in various shapes and
            sizes, with precision tolerances to ensure perfect fit and optimal
            sealing performance in critical applications.
          </p>
        ),
      },
    ],
  },
  {
    slug: "mechanical-gaskets",
    title: "Mechanical Gaskets",
    description:
      "Heavy-duty mechanical gaskets for high-pressure industrial equipment.",
    heroImage: IMAGES.productBanner,
    introImage: IMAGES.productHero.mechanicalGaskets,
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Mechanical gaskets are engineered for demanding industrial
            applications requiring excellent pressure handling and sealing
            reliability. These gaskets are designed for machinery, pumps,
            compressors, and other high-pressure equipment.
          </p>
        ),
      },
      {
        heading: "Pressure Handling",
        body: (
          <p>
            Our mechanical gaskets can withstand pressures up to several hundred
            bar, making them suitable for industrial compressors, hydraulic
            equipment, and pressure vessel applications.
          </p>
        ),
      },
      {
        heading: "Material Composition",
        body: (
          <p>
            Available in various compounds including reinforced rubber, EPDM
            with fiberglass, and specialized materials for specific fluid
            compatibility and temperature requirements.
          </p>
        ),
      },
      {
        heading: "Industry Standards",
        body: (
          <p>
            Our gaskets comply with international standards and industry
            specifications, ensuring compatibility with standard equipment
            flanges and fittings.
          </p>
        ),
      },
      {
        heading: "Custom Solutions",
        body: (
          <p>
            We manufacture custom mechanical gaskets tailored to specific
            equipment requirements, including unique shapes, sizes, and material
            specifications.
          </p>
        ),
      },
    ],
  },
  {
    slug: "agriculture-pipe-gasket",
    title: "Agriculture Pipe Gaskets",
    description:
      "Gaskets designed for irrigation and agricultural water system applications.",
    heroImage: IMAGES.productBanner,
    introImage: IMAGES.productHero.agriGasket,
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Agriculture pipe gaskets are specifically engineered for irrigation
            and water distribution systems. These gaskets ensure reliable
            sealing of pipes and joints in agricultural applications where
            durability and weather resistance are critical.
          </p>
        ),
      },
      {
        heading: "Weather Resistance",
        body: (
          <p>
            Our agricultural gaskets resist UV radiation, ozone, and extreme
            weather conditions. They maintain flexibility and sealing properties
            through freeze-thaw cycles and prolonged sun exposure.
          </p>
        ),
      },
      {
        heading: "Water Compatibility",
        body: (
          <p>
            Specially formulated to be compatible with treated and untreated
            water, agricultural chemicals, and fertilizer solutions commonly
            used in irrigation systems.
          </p>
        ),
      },
      {
        heading: "Cost-Effective",
        body: (
          <p>
            Our agriculture gaskets offer excellent value for large-scale
            irrigation installations while maintaining consistent quality and
            reliability across all joints.
          </p>
        ),
      },
      {
        heading: "Standard and Custom",
        body: (
          <p>
            Available in standard sizes for common pipe diameters, as well as
            custom sizes for specialty agricultural equipment and systems.
          </p>
        ),
      },
    ],
  },
  {
    slug: "anti-vibration-pads",
    title: "Anti-Vibration Pads",
    description:
      "Industrial vibration isolation pads for machinery and equipment protection.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("anti-vibration-pads"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Anti-vibration pads isolate machinery vibrations from surrounding
            structures, reducing noise and protecting equipment from damage.
            These pads are essential components in industrial machinery mounting
            systems.
          </p>
        ),
      },
      {
        heading: "Vibration Isolation",
        body: (
          <p>
            Our anti-vibration pads effectively dampen vibrations across a broad
            frequency range, protecting sensitive equipment and reducing
            structural stress.
          </p>
        ),
      },
      {
        heading: "Load Capacity",
        body: (
          <p>
            Available in various durometers and compositions to handle different
            load requirements, from light machinery to heavy industrial
            equipment.
          </p>
        ),
      },
      {
        heading: "Applications",
        body: (
          <p>
            Used in compressors, pumps, generators, industrial fans, and other
            machinery where vibration isolation and noise reduction are
            important.
          </p>
        ),
      },
      {
        heading: "Customization",
        body: (
          <p>
            We provide custom anti-vibration pads with specific load-carrying
            capacity, damping characteristics, and mounting configurations for
            unique equipment requirements.
          </p>
        ),
      },
    ],
  },
  {
    slug: "rubber-bumpers",
    title: "Rubber Bumpers",
    description:
      "Impact absorption and protective rubber bumpers for industrial applications.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("rubber-bumpers"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Rubber bumpers are protective components designed to absorb impact
            and protect equipment and structures from collision damage. These
            versatile components are used in various industrial and commercial
            applications.
          </p>
        ),
      },
      {
        heading: "Impact Protection",
        body: (
          <p>
            Our rubber bumpers effectively absorb impact energy, protecting both
            the bumper surface and the equipment or structure being protected.
          </p>
        ),
      },
      {
        heading: "Durability",
        body: (
          <p>
            Manufactured from high-quality rubber compounds, our bumpers
            withstand repeated impacts and harsh environmental conditions
            without deteriorating.
          </p>
        ),
      },
      {
        heading: "Applications",
        body: (
          <p>
            Used for vehicle bumpers, loading dock protection, equipment
            mounting, and structural protection in industrial, commercial, and
            transportation applications.
          </p>
        ),
      },
      {
        heading: "Custom Design",
        body: (
          <p>
            Available in standard sizes and custom designs to match specific
            equipment requirements and aesthetic preferences.
          </p>
        ),
      },
    ],
  },
  {
    slug: "rubber-molded-parts",
    title: "Rubber Molded Parts",
    description:
      "Custom molded rubber components for diverse industrial applications.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("rubber-molded-parts"),
    sections: [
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
    ],
  },
  {
    slug: "rubber-seals",
    title: "Rubber Seals",
    description:
      "Comprehensive rubber sealing solutions for fluid and gas containment.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("rubber-seals"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Rubber seals are engineered components designed to prevent leakage
            of fluids and gases in various industrial equipment. Our
            comprehensive seal range covers static and dynamic applications
            across multiple industries.
          </p>
        ),
      },
      {
        heading: "Seal Types",
        body: (
          <p>
            We manufacture lip seals, shaft seals, rotary seals, and custom seal
            configurations for specific equipment requirements.
          </p>
        ),
      },
      {
        heading: "Material Performance",
        body: (
          <p>
            Our seals are available in materials optimized for specific fluid
            compatibility including oils, water, fuel, and industrial solvents.
          </p>
        ),
      },
      {
        heading: "Temperature Range",
        body: (
          <p>
            From cryogenic to high-temperature applications, our seal materials
            are selected to maintain performance across the full operating
            temperature range.
          </p>
        ),
      },
      {
        heading: "Custom Solutions",
        body: (
          <p>
            We provide engineered seal solutions for unique applications,
            including prototype development and production manufacturing.
          </p>
        ),
      },
    ],
  },
  {
    slug: "rubber-mounting",
    title: "Rubber Mounting",
    description:
      "Vibration isolation and damping rubber mounts for equipment installation.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("rubber-mounting"),
    sections: [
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
    ],
  },
  {
    slug: "push-on-rubber-gasket",
    title: "Push-On Gasket",
    description: "Slip-fit gaskets for quick and easy pipe joint assembly.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("push-on-rubber-gasket"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Push-on gaskets are designed for quick assembly in slip-fit pipe
            connections. These gaskets ensure reliable sealing without the need
            for tools or mechanical fastening.
          </p>
        ),
      },
      {
        heading: "Easy Installation",
        body: (
          <p>
            Simple push-on design eliminates assembly time and reduces
            installation errors, making them ideal for high-volume installation
            applications.
          </p>
        ),
      },
      {
        heading: "Reliable Sealing",
        body: (
          <p>
            Our push-on gaskets maintain consistent sealing performance despite
            variations in installation technique, ensuring reliable performance
            in field conditions.
          </p>
        ),
      },
      {
        heading: "Pressure Rating",
        body: (
          <p>
            Available in various pressure ratings suitable for plumbing,
            irrigation, and industrial fluid handling applications.
          </p>
        ),
      },
      {
        heading: "Material Compatibility",
        body: (
          <p>
            Manufactured from materials compatible with water, industrial
            fluids, and chemical solutions commonly found in piping systems.
          </p>
        ),
      },
    ],
  },
  {
    slug: "pvc-joint-gasket",
    title: "PVC Joint Gasket",
    description: "Specialized gaskets designed for PVC pipe joint sealing.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("pvc-joint-gasket"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            PVC joint gaskets are engineered specifically for PVC pipe
            connections, ensuring reliable sealing in water distribution and
            irrigation systems.
          </p>
        ),
      },
      {
        heading: "PVC Compatibility",
        body: (
          <p>
            Formulated specifically to work with PVC pipe materials without
            causing compatibility issues or degradation over time.
          </p>
        ),
      },
      {
        heading: "Water Quality",
        body: (
          <p>
            Safe for potable water applications and compliant with drinking
            water standards in multiple countries.
          </p>
        ),
      },
      {
        heading: "Pressure Performance",
        body: (
          <p>
            Maintains seal integrity under standard water distribution pressures
            and temperature variations.
          </p>
        ),
      },
      {
        heading: "Long Service Life",
        body: (
          <p>
            Resistant to chlorine and other water treatment chemicals, ensuring
            reliable performance throughout the gasket service life.
          </p>
        ),
      },
    ],
  },
  {
    slug: "transition-gaskets",
    title: "Transition Gaskets",
    description:
      "Gaskets for connecting different pipe materials and standards.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("transition-gaskets"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Transition gaskets enable reliable connection between pipes of
            different materials (PVC to metal, different pipe standards) while
            maintaining consistent sealing.
          </p>
        ),
      },
      {
        heading: "Material Compatibility",
        body: (
          <p>
            Engineered to be compatible with multiple pipe materials
            simultaneously, preventing chemical reactions and ensuring seal
            integrity.
          </p>
        ),
      },
      {
        heading: "Standard Integration",
        body: (
          <p>
            Bridges gaps between different pipe standards and specifications,
            enabling flexible system design and upgrades.
          </p>
        ),
      },
      {
        heading: "Versatile Applications",
        body: (
          <p>
            Used in water distribution, irrigation systems, industrial piping,
            and infrastructure applications where pipe material transitions are
            necessary.
          </p>
        ),
      },
      {
        heading: "Custom Solutions",
        body: (
          <p>
            We manufacture custom transition gaskets for unique pipe
            combinations and system requirements.
          </p>
        ),
      },
    ],
  },
  {
    slug: "vitrified-clay-pipes",
    title: "Vitrified Clay Pipes",
    description:
      "Traditional vitrified clay pipe products for drainage and sewerage applications.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("vitrified-clay-pipes"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Vitrified clay pipes (VCP) are traditional piping products used in
            drainage, sewerage, and stormwater systems. These pipes offer
            excellent durability and chemical resistance.
          </p>
        ),
      },
      {
        heading: "Chemical Resistance",
        body: (
          <p>
            The vitrification process creates an inert surface resistant to
            acids, alkalis, and aggressive soil conditions common in underground
            installations.
          </p>
        ),
      },
      {
        heading: "Long Service Life",
        body: (
          <p>
            VCP pipes have demonstrated service lives exceeding 100 years in
            appropriate conditions, making them a cost-effective long-term
            solution.
          </p>
        ),
      },
      {
        heading: "Environmental Stability",
        body: (
          <p>
            Manufactured from natural clay and ceramics, VCP pipes are
            environmentally stable and suitable for sensitive underground
            installations.
          </p>
        ),
      },
      {
        heading: "Installation",
        body: (
          <p>
            Compatible with traditional clay pipe joining methods and can be
            integrated into existing drainage systems through appropriate
            gaskets and adapters.
          </p>
        ),
      },
    ],
  },
  {
    slug: "bellows",
    title: "Bellows",
    description:
      "Flexible bellows for vibration isolation and expansion compensation.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("bellows"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Bellows are flexible rubber/elastomer components designed to
            accommodate movement, vibration, and thermal expansion in piping and
            mechanical systems.
          </p>
        ),
      },
      {
        heading: "Movement Accommodation",
        body: (
          <p>
            Our bellows accommodate axial, lateral, and angular movements while
            maintaining sealing integrity and system integrity.
          </p>
        ),
      },
      {
        heading: "Vibration Isolation",
        body: (
          <p>
            Effectively isolate vibration from connected equipment, reducing
            transmission of vibrations throughout piping systems.
          </p>
        ),
      },
      {
        heading: "Thermal Expansion",
        body: (
          <p>
            Accommodate thermal expansion and contraction in high-temperature
            applications, preventing stress and system failures.
          </p>
        ),
      },
      {
        heading: "Custom Engineering",
        body: (
          <p>
            We design custom bellows for specific movement requirements,
            pressures, and operating conditions in unique applications.
          </p>
        ),
      },
    ],
  },
  {
    slug: "conveyor-belt-sheet",
    title: "Conveyor Belt Sheet",
    description:
      "Industrial conveyor belt materials for bulk material handling.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("conveyor-belt-sheet"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Conveyor belt sheets are durable rubber materials designed for bulk
            material handling and conveying applications in various industries.
          </p>
        ),
      },
      {
        heading: "Material Handling",
        body: (
          <p>
            Engineered for abrasion and impact resistance, suitable for handling
            sand, gravel, coal, aggregates, and other bulk materials.
          </p>
        ),
      },
      {
        heading: "Durability",
        body: (
          <p>
            Premium rubber compounds resist wear and extend service life in
            demanding continuous-duty applications.
          </p>
        ),
      },
      {
        heading: "Customization",
        body: (
          <p>
            Available in various thicknesses and surface finishes to match
            specific conveyor design requirements and material handling
            conditions.
          </p>
        ),
      },
      {
        heading: "Installation",
        body: (
          <p>
            Compatible with standard conveyor systems and industrial belt
            fastening methods for efficient system integration.
          </p>
        ),
      },
    ],
  },
  {
    slug: "dust-covers",
    title: "Dust Covers",
    description:
      "Protective dust covers for equipment and component protection.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("dust-covers"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Dust covers are protective rubber components designed to shield
            equipment and components from dust, moisture, and environmental
            contamination.
          </p>
        ),
      },
      {
        heading: "Environmental Protection",
        body: (
          <p>
            Protect sensitive equipment from dust, moisture, salt spray, and
            other environmental contaminants that can cause corrosion and
            malfunction.
          </p>
        ),
      },
      {
        heading: "Material Options",
        body: (
          <p>
            Available in various rubber compounds with different stiffness and
            flexibility characteristics for specific protection applications.
          </p>
        ),
      },
      {
        heading: "Custom Shapes",
        body: (
          <p>
            We manufacture custom dust covers in various shapes and sizes to fit
            specific equipment and component configurations.
          </p>
        ),
      },
      {
        heading: "Long-term Protection",
        body: (
          <p>
            Our dust cover materials maintain flexibility and protective
            properties throughout extended outdoor exposure and environmental
            stress.
          </p>
        ),
      },
    ],
  },
  {
    slug: "epdm-strips",
    title: "EPDM Strips",
    description:
      "Weather-resistant EPDM rubber strips for sealing and weatherproofing.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("epdm-strips"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            EPDM strips are weather-resistant rubber strips designed for door
            seals, window weatherproofing, and outdoor sealing applications.
          </p>
        ),
      },
      {
        heading: "Weather Resistance",
        body: (
          <p>
            EPDM rubber offers excellent resistance to UV radiation, ozone, and
            weather exposure, maintaining flexibility and sealing properties for
            extended service life.
          </p>
        ),
      },
      {
        heading: "Temperature Range",
        body: (
          <p>
            Suitable for wide temperature ranges from -40°C to 120°C, making
            them ideal for both extreme climates and moderate environments.
          </p>
        ),
      },
      {
        heading: "Applications",
        body: (
          <p>
            Commonly used for building weatherstripping, RV seals, automotive
            weatherproofing, and general outdoor sealing applications.
          </p>
        ),
      },
      {
        heading: "Durability",
        body: (
          <p>
            Our EPDM strips maintain flexibility and sealing properties even
            after extended UV exposure and temperature cycling.
          </p>
        ),
      },
    ],
  },
  {
    slug: "floor-mats",
    title: "Floor Mats",
    description:
      "Industrial rubber floor mats for safety and comfort in work environments.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("floor-mats"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Industrial floor mats provide safety, comfort, and protection in
            work environments. Our rubber mats offer excellent anti-fatigue
            properties and durable construction.
          </p>
        ),
      },
      {
        heading: "Safety Features",
        body: (
          <p>
            Textured surfaces provide slip resistance, reducing workplace
            accidents and injuries. Cushioned construction reduces fatigue
            during extended standing.
          </p>
        ),
      },
      {
        heading: "Durability",
        body: (
          <p>
            Heavy-duty rubber compounds withstand foot traffic, wheeled
            equipment, and chemical exposure in industrial environments.
          </p>
        ),
      },
      {
        heading: "Applications",
        body: (
          <p>
            Used in manufacturing facilities, warehouses, retail spaces,
            kitchens, and other environments where safety and comfort are
            priorities.
          </p>
        ),
      },
      {
        heading: "Custom Sizes",
        body: (
          <p>
            Available in standard and custom sizes to fit specific workspace
            requirements and safety zone dimensions.
          </p>
        ),
      },
    ],
  },
  {
    slug: "mud-flaps",
    title: "Mud Flaps",
    description:
      "Vehicle mud flaps for spray suppression and road debris protection.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("mud-flaps"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Mud flaps are protective components mounted on vehicles to suppress
            road spray, protect following vehicles, and meet regulatory
            requirements.
          </p>
        ),
      },
      {
        heading: "Spray Suppression",
        body: (
          <p>
            Effectively reduce road spray and water splash during wet weather
            conditions, improving visibility and safety for following traffic.
          </p>
        ),
      },
      {
        heading: "Debris Protection",
        body: (
          <p>
            Minimize road debris impact on following vehicles, protecting
            windshields and paintwork from damage.
          </p>
        ),
      },
      {
        heading: "Material Quality",
        body: (
          <p>
            Manufactured from durable rubber compounds resistant to UV
            radiation, ozone, and thermal cycling for extended service life.
          </p>
        ),
      },
      {
        heading: "Regulatory Compliance",
        body: (
          <p>
            Our mud flaps meet regulatory requirements in multiple jurisdictions
            for splash suppression and safety.
          </p>
        ),
      },
    ],
  },
  {
    slug: "silicon-solar-ring",
    title: "Silicon Solar Ring",
    description:
      "Specialized sealing components for solar panel and renewable energy applications.",
    heroImage: IMAGES.productBanner,
    introImage: catalogImage("silicon-solar-ring"),
    sections: [
      {
        heading: "Product Introduction",
        body: (
          <p>
            Silicon solar rings and sealing components are engineered for solar
            panel installation and renewable energy system sealing applications.
          </p>
        ),
      },
      {
        heading: "UV Resistance",
        body: (
          <p>
            Exceptional resistance to continuous UV exposure ensures long-term
            performance in outdoor solar installations without degradation.
          </p>
        ),
      },
      {
        heading: "Adhesion Properties",
        body: (
          <p>
            Optimized surface properties for bonding with solar panel materials
            while maintaining flexible sealing characteristics.
          </p>
        ),
      },
      {
        heading: "Temperature Cycling",
        body: (
          <p>
            Maintain sealing integrity through repeated temperature cycling
            experienced in outdoor solar installations.
          </p>
        ),
      },
      {
        heading: "Longevity",
        body: (
          <p>
            Engineered for 25+ year service life matching typical solar panel
            warranties and system expectations.
          </p>
        ),
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductPageData | undefined {
  return PRODUCT_PAGES.find((p) => p.slug === slug);
}
