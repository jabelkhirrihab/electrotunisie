import Link from "next/link";

export default function ProduitCard({ produit }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <Link href={`/produits/${produit.id}`}>
        <img
          src={`/images/${produit.image}`}
          alt={produit.nom}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-title text-primary mb-2">{produit.nom}</h3>
          <p className="text-gray-600 mb-2">{produit.categorie}</p>
          <p className="text-secondary font-semibold">{produit.prix} TND</p>
        </div>
      </Link>
    </div>
  );
}
