import produits from "../data/produits";
import ProduitList from "../components/ProduitList";

export default function ProduitsPage() {
  return (
    <div className="font-body">
      <ProduitList produits={produits} />
    </div>
  );
}
