import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { sampleProducts, sampleCoupons } from '@/data/products';
import { Product, Gender, Season, Size } from '@/types';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const OwnerDashboard = () => {
  const { isOwner } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Form state
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formGender, setFormGender] = useState<Gender>('men');
  const [formSeason, setFormSeason] = useState<Season>('summer');
  const [formPrice, setFormPrice] = useState('');
  const [formQuality, setFormQuality] = useState('');
  const [formStock, setFormStock] = useState('');
  const [formDescription, setFormDescription] = useState('');

  if (!isOwner) {
    navigate('/login');
    return null;
  }

  const resetForm = () => {
    setFormName(''); setFormCategory(''); setFormGender('men'); setFormSeason('summer');
    setFormPrice(''); setFormQuality(''); setFormStock(''); setFormDescription('');
    setEditProduct(null);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setFormName(p.name); setFormCategory(p.category); setFormGender(p.gender);
    setFormSeason(p.season); setFormPrice(String(p.price)); setFormQuality(String(p.quality));
    setFormStock(String(p.stock)); setFormDescription(p.description);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!formName || !formPrice) return;
    const data: Product = {
      id: editProduct?.id || String(Date.now()),
      name: formName,
      category: formCategory,
      gender: formGender,
      season: formSeason,
      price: parseFloat(formPrice),
      quality: parseFloat(formQuality) || 4,
      sizes: ['S', 'M', 'L', 'XL'] as Size[],
      imageUrl: editProduct?.imageUrl || sampleProducts[0].imageUrl,
      stock: parseInt(formStock) || 0,
      description: formDescription,
    };

    if (editProduct) {
      setProducts(prev => prev.map(p => p.id === editProduct.id ? data : p));
      toast({ title: 'Product updated' });
    } else {
      setProducts(prev => [...prev, data]);
      toast({ title: 'Product added' });
    }
    resetForm();
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast({ title: 'Product deleted' });
  };

  return (
    <div className="container-page py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-light">Owner Dashboard</h1>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={formName} onChange={e => setFormName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input value={formCategory} onChange={e => setFormCategory(e.target.value)} placeholder="T-Shirts, Dresses..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <select value={formGender} onChange={e => setFormGender(e.target.value as Gender)} className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm">
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Season</Label>
                  <select value={formSeason} onChange={e => setFormSeason(e.target.value as Season)} className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm">
                    <option value="summer">Summer</option>
                    <option value="winter">Winter</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Price ($)</Label>
                  <Input type="number" value={formPrice} onChange={e => setFormPrice(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Rating</Label>
                  <Input type="number" step="0.1" max="5" value={formQuality} onChange={e => setFormQuality(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Stock</Label>
                  <Input type="number" value={formStock} onChange={e => setFormStock(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input value={formDescription} onChange={e => setFormDescription(e.target.value)} />
              </div>
              <Button onClick={handleSave} className="w-full">{editProduct ? 'Update' : 'Add'} Product</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Products table */}
      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Product</th>
                <th className="px-4 py-3 text-left font-medium hidden sm:table-cell">Category</th>
                <th className="px-4 py-3 text-left font-medium">Price</th>
                <th className="px-4 py-3 text-left font-medium hidden md:table-cell">Stock</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.imageUrl} alt={p.name} className="h-10 w-8 rounded object-cover" />
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{p.gender} / {p.season}</td>
                  <td className="px-4 py-3">${p.price.toFixed(2)}</td>
                  <td className="px-4 py-3 hidden md:table-cell">{p.stock}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(p)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coupons */}
      <div className="mt-12">
        <h2 className="text-2xl font-display font-light mb-6 flex items-center gap-2">
          <Tag className="h-5 w-5" /> Coupons
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {sampleCoupons.map(c => (
            <div key={c.code} className={`rounded-lg border p-4 ${c.active ? 'bg-card' : 'bg-muted opacity-60'}`}>
              <p className="text-lg font-mono font-bold">{c.code}</p>
              <p className="text-sm text-muted-foreground">{c.discountPercent}% off</p>
              <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${c.active ? 'bg-success/10 text-success' : 'bg-muted-foreground/10 text-muted-foreground'}`}>
                {c.active ? 'Active' : 'Inactive'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
