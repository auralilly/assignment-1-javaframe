"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditCarPage() {
  const { id } = useParams();
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_API_DOMAIN;

  const [form, setForm] = useState({
    make: "",
    model: "",
    year: "",
  });

  useEffect(() => {
    if (!id) return;
    fetch(`${api}/cars/${id}`)
      .then((res) => res.json())
      .then((car) => {
        setForm({
          make: car.make ?? "",
          model: car.model ?? "",
          year: String(car.year ?? ""),
        });
      })
      .catch(console.error);
  }, [id, api]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch(`${api}/cars/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        make: form.make,
        model: form.model,
        year: Number(form.year),
      }),
    });

    if (res.ok) {
      router.push("/cars");
    } else {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h1>Edit Car</h1>
      <form onSubmit={handleSubmit} className="card">
        <label>
          Make
          <input name="make" value={form.make} onChange={handleChange} required />
        </label>
        <label>
          Model
          <input name="model" value={form.model} onChange={handleChange} required />
        </label>
        <label>
          Year
          <input name="year" type="number" value={form.year} onChange={handleChange} required />
        </label>
        <button type="submit" className="button">
          Save
        </button>
      </form>
    </div>
  );
}