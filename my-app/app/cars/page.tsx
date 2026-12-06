"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Car = {
  _id: string;
  make: string;
  model: string;
  year: number;
};

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_API_DOMAIN;

  useEffect(() => {
    fetch(`${api}/cars`)
      .then((res) => res.json())
      .then(setCars)
      .catch(console.error);
  }, [api]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this car?")) return;

    const res = await fetch(`${api}/cars/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
      setCars((prev) => prev.filter((c) => c._id !== id));
    } else {
      alert("Delete failed");
    }
  };

  return (
    <div>
      <h1>Cars</h1>
      <Link href="/cars/create" className="button">
        Add Car
      </Link>

      <ul>
        {cars.map((car) => (
          <li key={car._id} className="card">
            <h2>
              {car.year} {car.make} {car.model}
            </h2>
            <Link href={`/cars/${car._id}/edit`} className="button">
              Edit
            </Link>
            <button className="DeleteButton" onClick={() => handleDelete(car._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}