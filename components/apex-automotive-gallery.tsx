import Image from "next/image";
import Link from "next/link";
import { apexVehicleCategories } from "@/lib/apex-vehicle-data";

export default function ApexAutomotiveGallery() {
  return (
    <div className="apex-vehicle-grid">
      {apexVehicleCategories.map((vehicle, index) => (
        <Link
          aria-label={`Explore ${vehicle.name}, ${vehicle.category}`}
          className="apex-vehicle-card"
          href={`/projects/apex-automotive/vehicles/${vehicle.slug}`}
          key={vehicle.slug}
        >
          <span className="apex-vehicle-card__image">
            <Image
              alt={vehicle.hero.alt}
              fill
              quality={80}
              sizes="(max-width: 720px) calc(100vw - 48px), (max-width: 980px) calc(50vw - 36px), 42vw"
              src={vehicle.hero.src}
            />
          </span>
          <span className="apex-vehicle-card__copy">
            <span className="demo-eyebrow">
              {String(index + 1).padStart(2, "0")} / {vehicle.category}
            </span>
            <span className="apex-vehicle-card__title">{vehicle.name}</span>
            <span className="apex-vehicle-card__description">{vehicle.description}</span>
            <span className="apex-vehicle-card__link">
              View category <span aria-hidden="true">↗</span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
