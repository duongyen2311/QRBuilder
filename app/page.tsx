import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import OrderListClient from '@/components/OrderListClient';
import { Order } from '@/types';

// This page will act as the list-orders screen
export default async function ListOrdersPage() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  // Fetch orders that are not soft-deleted
  const { data: orders, error } = await supabase
    .from('orders')
    .select('*')
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    // You can render an error message here
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-text-primary">My Orders</h1>
        <Link href="/orders/new">
          <button className="bg-primary text-white font-semibold py-2 px-4 rounded-xl shadow-md hover:bg-primary-hover transition-all duration-300 flex items-center gap-2">
            <PlusCircle size={20} />
            Create Order
          </button>
        </Link>
      </div>
      <OrderListClient initialOrders={(orders as Order[]) || []} />
    </div>
  );
}

