import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { CreditCard } from 'lucide-react';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, discount, total, appliedCoupon, clearCart } = useCart();

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/order-confirmation');
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container-page py-12 max-w-2xl mx-auto">
      <h1 className="text-3xl font-display font-light mb-8">Checkout</h1>

      <div className="rounded-lg border bg-card p-6 space-y-6">
        <h2 className="text-lg font-medium">Order Summary</h2>

        <div className="space-y-3">
          {items.map(item => (
            <div key={`${item.product.id}-${item.size}`} className="flex justify-between text-sm">
              <span>{item.product.name} ({item.size}) × {item.quantity}</span>
              <span>${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {appliedCoupon && (
            <div className="flex justify-between text-sm text-success">
              <span>Coupon ({appliedCoupon.code})</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-semibold border-t pt-3">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment placeholder */}
        <div className="rounded border border-dashed p-6 text-center text-muted-foreground">
          <CreditCard className="h-8 w-8 mx-auto mb-2" />
          <p className="text-sm">Payment integration coming soon</p>
        </div>

        <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
          Place Order
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;
