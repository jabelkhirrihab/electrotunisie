"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup.string().min(5, "Le nom doit contenir au moins 5 caractères").required("Nom requis"),
  telephone: yup
    .string()
    .matches(/^\d{8}$/, "Le téléphone doit contenir 8 chiffres")
    .required("Téléphone requis"),
  motdepasse: yup.string().min(6, "Le mot de passe doit contenir au moins 6 caractères").required("Mot de passe requis"),
  confirmMotdepasse: yup
    .string()
    .oneOf([yup.ref("motdepasse")], "Les mots de passe ne correspondent pas")
    .required("Confirmation requise"),
  acceptation: yup.boolean().oneOf([true], "Vous devez accepter les conditions"),
});

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Inscription:", data);
    alert("Inscription réussie !");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto p-6 border rounded-lg shadow space-y-4">
      <div>
        <label className="block mb-1 font-semibold">Nom</label>
        <input
          type="text"
          {...register("nom")}
          className="w-full border px-3 py-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.nom?.message}</p>
      </div>

      <div>
        <label className="block mb-1 font-semibold">Téléphone</label>
        <input
          type="text"
          {...register("telephone")}
          className="w-full border px-3 py-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.telephone?.message}</p>
      </div>

      <div>
        <label className="block mb-1 font-semibold">Mot de passe</label>
        <input
          type="password"
          {...register("motdepasse")}
          className="w-full border px-3 py-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.motdepasse?.message}</p>
      </div>

      <div>
        <label className="block mb-1 font-semibold">Confirmer le mot de passe</label>
        <input
          type="password"
          {...register("confirmMotdepasse")}
          className="w-full border px-3 py-2 rounded"
        />
        <p className="text-red-500 text-sm">{errors.confirmMotdepasse?.message}</p>
      </div>

      <div className="flex items-center">
        <input type="checkbox" {...register("acceptation")} className="mr-2" />
        <label>J’accepte les conditions de vente</label>
      </div>
      <p className="text-red-500 text-sm">{errors.acceptation?.message}</p>

      <button type="submit" className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded font-menu transition w-full">
        S’inscrire
      </button>
    </form>
  );
}
