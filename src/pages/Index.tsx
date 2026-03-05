import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { sampleProducts } from '@/data/products';
import heroBanner from '@/assets/hero-banner.jpg';
import categoryMen from '@/assets/category-men.jpg';
import categoryWomen from '@/assets/category-women.jpg';
import categoryUnisex from '@/assets/category-unisex.jpg';

const categories = [
  { name: 'Men', slug: 'men', image: categoryMen },
  { name: 'Women', slug: 'women', image: categoryWomen },
  { name: 'Unisex', slug: 'unisex', image: categoryUnisex },
];

const Index = () => {
  const featured = sampleProducts.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src={heroBanner} alt="Fashion collection" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="container-page relative flex h-full flex-col items-start justify-end pb-16">
          <h1 className="max-w-lg text-4xl font-light leading-tight text-primary-foreground sm:text-5xl lg:text-6xl animate-fade-in">
            New Season,<br />New Essentials
          </h1>
          <p className="mt-4 max-w-md text-sm text-primary-foreground/80 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover curated collections for every style and season.
          </p>
          <Link to="/category/women" className="mt-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
              Shop Now <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16">
        <h2 className="text-3xl font-light text-center mb-10">Shop by Category</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {categories.map(cat => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-lg"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/20 transition-colors group-hover:bg-foreground/30" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-display font-light text-primary-foreground">{cat.name}</h3>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-primary-foreground/80 tracking-wide uppercase">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-page pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-light">Featured</h2>
          <Link to="/category/women" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
