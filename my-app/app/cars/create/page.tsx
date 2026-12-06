"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateCarPage() {
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_API_DOMAIN;

  const [form, setForm] = useState({
    make: "",
    model: "",
    year: "",
    rating: "",
    //for if thy like last product, but orginal broke down, or if they want any customizations
    comment: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const body: any = {
      make: form.make,
      model: form.model,
      year: Number(form.year),
    };

    // optional first review (related data)
    if (form.rating && form.comment) {
      body.reviews = [
        {
          rating: Number(form.rating),
          comment: form.comment,
        },
      ];
    }

    const res = await fetch(`${api}/cars`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/cars");
    } else {
      alert("Failed to create car");
    }
  };

  return (
    <div>
      <h1>Add Car</h1>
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

        <h3>Optional first review</h3>
        <label>
          Rating (1–5)
          <input name="rating" type="number" min="1" max="5" value={form.rating} onChange={handleChange} />
        </label>
        <label>
          Comment
          <input name="comment" value={form.comment} onChange={handleChange} />
        </label>

        <button type="submit" className="button">
          Create
        </button>
      </form>
    </div>
  );
}