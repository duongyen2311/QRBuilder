'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Order } from '@/types';
import { createClient } from '@/lib/supabase/client';
import { formatCurrency } from '@/lib/utils';
import { Trash2 } from 'lucide-react';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import Link from 'next/link';

type OrderListClientProps = {
  initialOrders: Order[];
};

export default function OrderListClient({ initialOrders }: OrderListClientProps) {
  const router = useRouter();
  const supabase = createClient();
  const [orders, setOrders] = useState(initialOrders);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDeleteModal = (order: Order) => {
    setOrderToDelete(order);
    setIsModalOpen(true);
  };

  const closeDeleteModal = () => {
    setOrderToDelete(null);
    setIsModalOpen(false);
  };

  const handleSoftDelete = async () => {
    if (!orderToDelete) return;

    const { error } = await supabase
      .from('orders')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', orderToDelete.id);

    if (error) {
      console.error('Failed to delete order:', error);
      alert(`Failed to delete order: ${error.message}`);
      // You could show a toast notification here
    } else {
      // Remove the order from the local state to update UI instantly
      setOrders(orders.filter((o) => o.id !== orderToDelete.id));
    }

    closeDeleteModal();
  };

  if (orders.length === 0) {
    return (
        <div className="text-center py-16 px-6 bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-text-primary">No orders yet!</h2>
            <p className="text-text-secondary mt-2">Click "Create Order" to get started.</p>
        </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <ul role="list" className="divide-y divide-gray-200">
          {orders.map((order) => (
            <li key={order.id} className="group hover:bg-orange-50/50 transition-colors duration-200">
              <div className="flex items-start sm:items-center justify-between p-4 sm:p-6">
                <Link href={`/orders/${order.id}`} className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                        <div className="flex-1">
                            <p className="text-sm font-semibold text-primary truncate">{order.order_code}</p>
                            <p className="mt-1 text-lg font-medium text-text-primary truncate">{order.buyer_name}</p>
                        </div>
                        <div className="mt-2 sm:mt-0 text-left sm:text-right">
                             <p className="text-lg sm:text-xl font-bold text-text-primary">{formatCurrency(order.amount)}</p>
                        </div>
                    </div>
                </Link>
                <div className="ml-4 flex-shrink-0 self-center">
                  <button
                    onClick={(e) => {
                        e.stopPropagation(); // Prevent link navigation
                        openDeleteModal(order);
                    }}
                    className="p-2 text-gray-400 rounded-full hover:bg-red-100 hover:text-red-600 transition-colors duration-200"
                    aria-label={`Delete order ${order.order_code}`}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleSoftDelete}
        orderCode={orderToDelete?.order_code}
      />
    </>
  );
}

