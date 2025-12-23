import Link from "next/link";

export default function Home() {
  return (
    <div className="font-body">
      {/* Bannière principale */}
      <section
        className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: "url('/images/10142996.jpg')" }}
      >
        
        <div className="flex gap-6">
          <Link href="/produits">
            <button className="bg-primary hover:bg-secondary transition text-white px-6 py-3 rounded font-menu">
              Voir les produits
            </button>
          </Link>
          <Link href="/contact">
            <button className="bg-white text-primary hover:bg-secondary hover:text-white transition px-6 py-3 rounded font-menu">
              Contactez-nous
            </button>
          </Link>
        </div>
      </section>

      {/* Contenu supplémentaire de la page */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-title text-primary mb-4 text-center">
          Nos produits
        </h2>
        <p className="text-gray-700 text-center mb-10">
          Découvrez une sélection de nos meilleurs produits pour votre maison.
        </p>
        {/* Ici tu pourras afficher les cartes produits */}
      </section>
    </div>
  );
}
