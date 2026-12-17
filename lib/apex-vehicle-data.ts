export type ApexVehiclePhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type ApexVehicleSpecification = {
  label: string;
  value: string;
};

export type ApexVehicleCategory = {
  slug: string;
  name: string;
  category: string;
  description: string;
  hero: ApexVehiclePhoto;
  gallery: ApexVehiclePhoto[];
  specifications: ApexVehicleSpecification[];
};

export const apexVehicleCategories: ApexVehicleCategory[] = [
  {
    slug: "apex-gt",
    name: "APEX GT",
    category: "Performance and sports cars",
    description:
      "A driver-focused collection shaped around precise handling, confident power, and considered grand-touring comfort.",
    hero: {
      src: "/images/automotive/vehicles/gt-wiesmann-roadster.jpg",
      alt: "A graphite Wiesmann sports roadster photographed from the front in a bright showroom.",
      caption: "Roadster · front view",
    },
    gallery: [
      {
        src: "/images/automotive/vehicles/gt-porsche-911.jpg",
        alt: "A black Porsche 911 sports coupe photographed from a front three-quarter angle.",
        caption: "Sports coupe · front three-quarter",
      },
      {
        src: "/images/automotive/vehicles/gt-porsche-gt3rs.jpg",
        alt: "A blue Porsche 911 GT3 RS photographed from the rear in daylight.",
        caption: "Track-inspired coupe · rear view",
      },
    ],
    specifications: [
      { label: "Powertrain", value: "3.0 L twin-turbo inline-six · concept" },
      { label: "Power", value: "375 kW · sample figure" },
      { label: "Drive", value: "Rear-wheel drive" },
      { label: "0–100 km/h", value: "3.9 sec · sample figure" },
    ],
  },
  {
    slug: "apex-e",
    name: "APEX E",
    category: "Electric vehicles",
    description:
      "A modern electric collection pairing immediate response with quiet refinement and everyday usability.",
    hero: {
      src: "/images/automotive/vehicles/e-taycan.jpg",
      alt: "A blue Porsche Taycan 4S Cross Turismo photographed from the front on a country road.",
      caption: "Electric performance · front view",
    },
    gallery: [
      {
        src: "/images/automotive/vehicles/e-taycan-gts.jpg",
        alt: "A blue Porsche Taycan GTS photographed from a front three-quarter angle in a city showroom.",
        caption: "Electric sport sedan · front three-quarter",
      },
      {
        src: "/images/automotive/vehicles/e-tesla-model3.jpg",
        alt: "A white Tesla Model 3 parked on a mountain road with open hills behind it.",
        caption: "Electric sedan · landscape setting",
      },
    ],
    specifications: [
      { label: "Powertrain", value: "Dual-motor battery electric · concept" },
      { label: "Power", value: "440 kW · sample figure" },
      { label: "Drive", value: "All-wheel drive" },
      { label: "0–100 km/h", value: "4.1 sec · sample figure" },
    ],
  },
  {
    slug: "apex-trail",
    name: "APEX TRAIL",
    category: "Off-road vehicles",
    description:
      "Rugged four-wheel-drive vehicles for long routes, rough ground, and weekends beyond the pavement.",
    hero: {
      src: "/images/automotive/vehicles/trail-land-rover.jpg",
      alt: "A yellow Land Rover Defender parked on a sandy trail among red rock formations.",
      caption: "4×4 adventure vehicle · Utah landscape",
    },
    gallery: [
      {
        src: "/images/automotive/vehicles/trail-amarok.jpg",
        alt: "A white Volkswagen Amarok pickup driving across a dusty open track.",
        caption: "Four-wheel-drive pickup · open terrain",
      },
      {
        src: "/images/automotive/vehicles/trail-discovery-snow.jpg",
        alt: "A Land Rover Discovery on a snowy rural road in winter.",
        caption: "All-terrain SUV · winter conditions",
      },
    ],
    specifications: [
      { label: "Powertrain", value: "3.0 L turbo-diesel V6 · concept" },
      { label: "Power", value: "190 kW · sample figure" },
      { label: "Drive", value: "Permanent four-wheel drive" },
      { label: "Transmission", value: "8-speed automatic" },
    ],
  },
  {
    slug: "apex-classic",
    name: "APEX CLASSIC",
    category: "Classic vehicles",
    description:
      "Timeless collector cars chosen for their character, craftsmanship, and enduring design.",
    hero: {
      src: "/images/automotive/vehicles/classic-model-a.jpg",
      alt: "A red 1920s Ford Model A roadster shown in full from the side in a garden setting.",
      caption: "Vintage roadster · full side view",
    },
    gallery: [
      {
        src: "/images/automotive/vehicles/classic-911.jpg",
        alt: "A yellow 1971 Porsche 911 S photographed from a front three-quarter angle.",
        caption: "Classic sports coupe · front three-quarter",
      },
      {
        src: "/images/automotive/classic-showroom.jpg",
        alt: "A vintage silver Mercedes coupe displayed alongside a modern luxury coupe in a showroom.",
        caption: "Classic showroom collection",
      },
    ],
    specifications: [
      { label: "Powertrain", value: "3.0 L naturally aspirated inline-six · concept" },
      { label: "Power", value: "210 kW · sample figure" },
      { label: "Drive", value: "Rear-wheel drive" },
      { label: "Transmission", value: "5-speed manual" },
    ],
  },
];

export function getApexVehicleCategory(slug: string) {
  return apexVehicleCategories.find((category) => category.slug === slug);
}
