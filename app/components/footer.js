import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-10 py-6 border-t text-center font-body">
      {/* Texte principal */}
      <p className="mb-3">ElectroTunisie © 2025</p>

      {/* Lien vers Contact */}
      <div className="mb-3">
        <Link
          href="/contact"
          className="text-primary hover:text-secondary transition px-2"
        >
          Contact
        </Link>
      </div>

      {/* Réseaux sociaux */}
      <div className="flex justify-center gap-6 text-2xl">
        <a href="#" className="text-primary hover:text-secondary transition" aria-label="Facebook">
          <FaFacebookF />
        </a>
        <a href="#" className="text-primary hover:text-secondary transition" aria-label="Instagram">
          <FaInstagram />
        </a>
        <a href="#" className="text-primary hover:text-secondary transition" aria-label="Twitter">
          <FaTwitter />
        </a>
        <a href="#" className="text-primary hover:text-secondary transition" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
      </div>
    </footer>
  );
}
