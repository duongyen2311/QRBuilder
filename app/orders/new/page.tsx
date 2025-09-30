import OrderForm from '@/components/OrderForm';

export default function NewOrderPage() {
  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-text-primary">Create a New Order</h1>
      <OrderForm />
    </div>
  );
}

