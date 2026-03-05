import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link to={`/product/${product.id}`} className="group block animate-fade-in">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.stock < 10 && (
          <span className="absolute top-3 left-3 rounded-sm bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
            Low Stock
          </span>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="text-sm font-medium leading-tight">{product.name}</h3>
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          <span className="text-xs text-muted-foreground">{product.quality}</span>
        </div>
        <p className="text-sm font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
