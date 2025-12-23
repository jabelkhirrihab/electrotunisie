"use client"; // nécessaire pour utiliser React Hook Form dans Next.js 13 App Router

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup.string().min(4, "Le nom doit contenir au moins 4 caractères").required("Nom requis"),
  email: yup.string().email("Email invalide").required("Email requis"),
  telephone: yup.string(),
  message: yup.string().max(30, "Le message ne doit pas dépasser 30 caractères").required("Message requis"),
});

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Form data:", data);
    alert("Message envoyé !");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto p-6 border rounded-lg shadow">
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Nom</label>
        <input
          type="text"
          {...register("nom")}
          className="w-full border px-3 py-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.nom?.message}</p>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Email</label>
        <input
          type="email"
          {...register("email")}
          className="w-full border px-3 py-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Téléphone</label>
        <input
          type="text"
          {...register("telephone")}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Message</label>
        <textarea
          {...register("message")}
          className="w-full border px-3 py-2 rounded"
          rows="4"
        />
        <p className="text-red-500 text-sm">{errors.message?.message}</p>
      </div>

      <button type="submit" className="bg-primary text-white px-6 py-2 rounded hover:bg-secondary transition">
        Envoyer
      </button>
    </form>
  );
}
