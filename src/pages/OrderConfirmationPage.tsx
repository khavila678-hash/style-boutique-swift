import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const OrderConfirmationPage = () => {
  return (
    <div className="container-page flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
        <CheckCircle className="h-10 w-10 text-success" />
      </div>
      <h1 className="text-3xl font-display font-light mb-3">Order Confirmed!</h1>
      <p className="text-muted-foreground max-w-md mb-2">
        Thank you for your purchase. Your order has been placed successfully.
      </p>
      <p className="text-sm text-muted-foreground mb-8">
        Order #{Math.random().toString(36).substring(2, 10).toUpperCase()}
      </p>
      <Link to="/">
        <Button size="lg">Continue Shopping</Button>
      </Link>
    </div>
  );
};

export default OrderConfirmationPage;
