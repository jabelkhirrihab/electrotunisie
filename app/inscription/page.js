import InscriptionForm from "../components/InscriptionForm";

export default function InscriptionPage() {
  return (
    <div className="font-body max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-title text-primary mb-6 text-center">Inscription</h1>
      <InscriptionForm />
    </div>
  );
}
