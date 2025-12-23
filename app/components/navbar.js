import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b">
      {/* Logo */}
      <div className="flex items-center gap-2 text-primary text-xl">
        🔌
        <span className="font-menu font-semibold">ElectroTunisie</span>
      </div>

      {/* Liens avec espaces */}
      <ul className="flex gap-6 font-menu">
        <li>
          <Link href="/" className="text-primary hover:text-secondary transition px-2">
            Accueil
          </Link>
        </li>
        <li>
          <Link href="/produits" className="text-primary hover:text-secondary transition px-2">
            Produits
          </Link>
        </li>
        <li>
          <Link href="/inscription" className="text-primary hover:text-secondary transition px-2">
            Inscription
          </Link>
        </li>
        <li>
          <Link href="/contact" className="text-primary hover:text-secondary transition px-2">
            Contact
          </Link>
        </li>
      </ul>

      {/* Bouton Connexion */}
      <button className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition font-menu">
        Connexion
      </button>
    </nav>
  );
}
