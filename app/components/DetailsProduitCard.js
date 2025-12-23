"use client";

export default function DetailsProduitCard({ produit }) {
  const handleAcheter = () => {
    alert(`Produit ajouté au panier : ${produit.nom}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 border rounded-lg shadow flex flex-col md:flex-row gap-6">
      <img
        src={`/images/${produit.image}`}
        alt={produit.nom}
        className="w-full md:w-1/2 h-auto object-cover rounded"
      />
      <div className="flex-1">
        <h2 className="text-3xl font-title text-primary mb-4">{produit.nom}</h2>
        <p className="text-gray-700 mb-2"><strong>Catégorie :</strong> {produit.categorie}</p>
        <p className="text-gray-700 mb-4"><strong>Description :</strong> {produit.description}</p>
        <p className="text-secondary font-semibold text-xl mb-4">{produit.prix} TND</p>
        <button
          onClick={handleAcheter}
          className="bg-primary hover:bg-secondary text-white px-6 py-3 rounded font-menu transition"
        >
          Acheter
        </button>
      </div>
    </div>
  );
}
