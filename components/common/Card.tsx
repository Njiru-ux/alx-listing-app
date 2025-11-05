import Image from "next/image";
import Button from "./Button";
import { CardProps } from "@/interfaces";

export default function Card({ property }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow overflow-hidden">
      <div className="relative h-44 w-full bg-gray-200">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{property.title}</h3>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{property.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-blue-600">${property.price}</span>
          <Button label="View" onClick={() => alert(`View ${property.title}`)} />
        </div>
      </div>
    </div>
  );
}
