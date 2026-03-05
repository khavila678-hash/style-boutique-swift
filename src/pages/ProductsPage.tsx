import { useParams } from 'react-router-dom';
import { sampleProducts } from '@/data/products';
import ProductGrid from '@/components/ProductGrid';
import { Gender, Season } from '@/types';

const ProductsPage = () => {
  const { gender, season } = useParams<{ gender: string; season: string }>();

  const filtered = sampleProducts.filter(
    p => p.gender === (gender as Gender) && p.season === (season as Season)
  );

  const genderLabel = gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : '';
  const seasonLabel = season ? season.charAt(0).toUpperCase() + season.slice(1) : '';

  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-light mb-2">{genderLabel}'s {seasonLabel} Wear</h1>
      <p className="text-muted-foreground mb-10">{filtered.length} products</p>
      <ProductGrid products={filtered} />
    </div>
  );
};

export default ProductsPage;
