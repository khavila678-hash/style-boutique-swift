import { useParams, Link } from 'react-router-dom';
import { Gender } from '@/types';
import { Sun, Snowflake, ArrowRight } from 'lucide-react';

const seasons = [
  { name: 'Summer Wear', slug: 'summer', icon: Sun },
  { name: 'Winter Wear', slug: 'winter', icon: Snowflake },
];

const CategoryPage = () => {
  const { gender } = useParams<{ gender: string }>();
  const label = gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : '';

  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-light mb-2">{label}'s Collection</h1>
      <p className="text-muted-foreground mb-10">Browse by season</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
        {seasons.map(s => (
          <Link
            key={s.slug}
            to={`/products/${gender}/${s.slug}`}
            className="group flex items-center gap-4 rounded-lg border bg-card p-6 transition-all hover:shadow-lg hover:border-accent"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <s.icon className="h-6 w-6 text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium">{s.name}</h3>
              <p className="text-sm text-muted-foreground">Explore {s.name.toLowerCase()}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
