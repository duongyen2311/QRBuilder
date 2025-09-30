'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Order } from '@/types';
import { formatAmount, parseAmount } from '@/lib/utils';
import Button from './ui/Button';
import Input from './ui/Input';
import Card from './ui/Card';

type OrderFormProps = {
  initialData?: Order;
};

export default function OrderForm({ initialData }: OrderFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [buyerName, setBuyerName] = useState(initialData?.buyer_name || '');
  const [buyerEmail, setBuyerEmail] = useState(initialData?.buyer_email || '');
  const [amount, setAmount] = useState(initialData?.amount || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const isEditMode = !!initialData;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!buyerName || !buyerEmail || !amount) {
      setError('All fields are required.');
      setIsLoading(false);
      return;
    }

    const orderData = {
      buyer_name: buyerName,
      buyer_email: buyerEmail,
      amount: parseAmount(amount as string),
    };

    if (isEditMode) {
      // Update existing order
      const { data, error } = await supabase
        .from('orders')
        .update({ ...orderData, updated_at: new Date().toISOString() })
        .eq('id', initialData.id)
        .select()
        .single();
        
      if (error) {
        setError('Failed to update order. Please try again.');
        console.error(error);
      } else if (data) {
        router.push(`/orders/${data.id}`);
        router.refresh(); // Refresh server components
      }

    } else {
      // Create new order
      const order_code = `ORD-${Date.now()}`;
      const { data, error } = await supabase
        .from('orders')
        .insert([{ ...orderData, order_code }])
        .select()
        .single();

      if (error) {
        setError('Failed to create order. Please try again.');
        console.error(error);
      } else if (data) {
        router.push(`/orders/${data.id}`);
      }
    }

    setIsLoading(false);
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="buyerName"
          label="Buyer Full Name"
          type="text"
          value={buyerName}
          onChange={(e) => setBuyerName(e.target.value)}
          placeholder="John Doe"
          required
        />
        <Input
          id="buyerEmail"
          label="Buyer Email"
          type="email"
          value={buyerEmail}
          onChange={(e) => setBuyerEmail(e.target.value)}
          placeholder="john.doe@example.com"
          required
        />
        <Input
          id="amount"
          label="Payment Amount ($)"
          type="text"
          value={amount}
          onChange={(e) => setAmount(formatAmount(e.target.value))}
          placeholder="1,000.00"
          required
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-4 pt-4">
            <Button type="button" variant="secondary" onClick={() => router.back()} className="w-full sm:w-auto">Cancel</Button>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? 'Saving...' : (isEditMode ? 'Update Order' : 'Create & Generate QR')}
            </Button>
        </div>
      </form>
    </Card>
  );
}

