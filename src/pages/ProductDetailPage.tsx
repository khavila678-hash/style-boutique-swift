import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Star, ShoppingBag, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sampleProducts } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Size } from '@/types';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = sampleProducts.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);

  if (!product) {
    return (
      <div className="container-page py-20 text-center">
        <p className="text-lg text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize);
  };

  const handleBuyNow = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize);
    navigate('/cart');
  };

  return (
    <div className="container-page py-12">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
              {product.gender} · {product.season}
            </p>
            <h1 className="text-3xl font-display font-light sm:text-4xl">{product.name}</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(product.quality) ? 'fill-accent text-accent' : 'text-border'}`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">{product.quality} / 5</span>
          </div>

          <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>

          <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Sizes */}
          <div>
            <p className="text-sm font-medium mb-3">Size</p>
            <div className="flex gap-2">
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`flex h-10 w-12 items-center justify-center rounded border text-sm font-medium transition-colors ${
                    selectedSize === s
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border hover:border-foreground'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="mt-2 text-xs text-muted-foreground">Please select a size</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              size="lg"
              className="flex-1 gap-2"
              disabled={!selectedSize}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 gap-2"
              disabled={!selectedSize}
              onClick={handleBuyNow}
            >
              <Zap className="h-4 w-4" /> Buy Now
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
