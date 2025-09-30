import OrderForm from '@/components/OrderForm';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { Order } from '@/types';

type EditOrderPageProps = {
  params: { id: string };
};

export default async function EditOrderPage({ params }: EditOrderPageProps) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !order) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-text-primary">Edit Order</h1>
      <OrderForm initialData={order as Order} />
    </div>
  );
}

