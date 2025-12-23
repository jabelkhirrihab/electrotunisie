import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <div className="font-body max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-title text-primary mb-6 text-center">Contactez-nous</h1>

      {/* Formulaire */}
      <ContactForm />

      {/* Infos fictives */}
      <div className="mt-12 grid md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-title text-primary">Nos informations</h2>
          <p>Adresse : 123 Rue de l'Électroménager, Tunis, Tunisie</p>
          <p>Téléphone : +216 71 123 456</p>
          <p>Email : support@electrotunisie.tn</p>
        </div>
        <div>
          <img
            src="/images/entrepot.jpg"
            alt="Entrepôt ElectroTunisie"
            className="w-full h-64 object-cover rounded"
          />
        </div>
      </div>
    </div>
  );
}
