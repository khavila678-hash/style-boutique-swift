import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, subtotal, discount, total, appliedCoupon, applyCoupon, removeCoupon } = useCart();
  const [couponCode, setCouponCode] = useState('');

  if (items.length === 0) {
    return (
      <div className="container-page flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-3xl font-display font-light mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-6">Start shopping to fill it up!</p>
        <Link to="/">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-display font-light mb-8">Shopping Cart</h1>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={`${item.product.id}-${item.size}`} className="flex gap-4 rounded-lg border bg-card p-4">
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="h-24 w-20 rounded object-cover"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="text-sm font-medium">{item.product.name}</h3>
                  <p className="text-xs text-muted-foreground">Size: {item.size}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border hover:bg-secondary"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border hover:bg-secondary"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="text-sm font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.size)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-6">
          {/* Coupon */}
          <div className="rounded-lg border bg-card p-6 space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2"><Tag className="h-4 w-4" /> Coupon Code</h3>
            {appliedCoupon ? (
              <div className="flex items-center justify-between rounded bg-secondary px-3 py-2 text-sm">
                <span className="font-medium">{appliedCoupon.code} ({appliedCoupon.discountPercent}% off)</span>
                <button onClick={removeCoupon} className="text-xs text-destructive">Remove</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Input
                  placeholder="Enter code"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value)}
                />
                <Button variant="outline" onClick={() => { applyCoupon(couponCode); setCouponCode(''); }}>
                  Apply
                </Button>
              </div>
            )}
            <p className="text-xs text-muted-foreground">Try: WELCOME10 or SUMMER20</p>
          </div>

          {/* Price */}
          <div className="rounded-lg border bg-card p-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-success">
                <span>Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t pt-3 flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="block">
              <Button className="w-full mt-2" size="lg">Proceed to Checkout</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
