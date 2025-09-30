// Thêm import 'cookies' từ 'next/headers'
import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { Order } from '@/types';
import QRCodeDisplay from '@/components/QRCodeDisplay';
import Card from '@/components/ui/Card';
import Link from 'next/link';
import { Calendar, Clock, Edit, Hash, Mail, User, DollarSign, ArrowLeft } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export const revalidate = 0; // Force dynamic rendering

type OrderDetailPageProps = {
  params: { id: string };
};

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  // Lấy cookieStore trực tiếp trong component
  const cookieStore = cookies();
  // Truyền cookieStore vào hàm createClient
  const supabase = createClient(cookieStore);
  
  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!order) {
    notFound();
  }

  const typedOrder = order as Order;

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-4xl">
      {/* Nút quay trở lại danh sách đơn hàng */}
      <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-dark mb-6 text-sm font-medium transition-colors">
        <ArrowLeft size={16} />
        Back to All Orders
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cột trái: Chi tiết đơn hàng */}
        <div className="md:col-span-2">
          <Card className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-2 text-text-secondary mb-1">
                  <Hash size={16} />
                  <span className="text-sm font-medium">Order ID</span>
                </div>
                <h1 className="text-2xl font-bold text-text-primary break-all">#{typedOrder.order_code}</h1>
              </div>
              <Link href={`/orders/${typedOrder.id}/edit`} className="inline-flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                <Edit size={16} />
                <span>Edit</span>
              </Link>
            </div>
            
            <div className="space-y-5">
               {/* Tên người mua */}
               <div>
                <div className="flex items-center gap-2 text-text-secondary mb-1">
                  <User size={16} />
                  <span className="text-sm font-medium">Buyer Name</span>
                </div>
                <p className="text-lg text-text-primary">{typedOrder.buyer_name}</p>
              </div>

              {/* Email người mua */}
              <div>
                <div className="flex items-center gap-2 text-text-secondary mb-1">
                  <Mail size={16} />
                  <span className="text-sm font-medium">Buyer Email</span>
                </div>
                <p className="text-lg text-text-primary">{typedOrder.buyer_email}</p>
              </div>

              {/* Số tiền */}
              <div>
                <div className="flex items-center gap-2 text-text-secondary mb-1">
                  <DollarSign size={16} />
                  <span className="text-sm font-medium">Amount</span>
                </div>
                <p className="text-lg font-semibold text-primary">{formatCurrency(typedOrder.amount)}</p>
              </div>

              {/* Ngày tạo */}
              <div>
                <div className="flex items-center gap-2 text-text-secondary mb-1">
                  <Calendar size={16} />
                  <span className="text-sm font-medium">Created At</span>
                </div>
                <p className="text-lg text-text-primary">{format(new Date(typedOrder.created_at), "MMMM do, yyyy h:mm a")}</p>
              </div>
              
              {/* Ngày cập nhật */}
              {typedOrder.updated_at && (
                <div>
                   <div className="flex items-center gap-2 text-text-secondary mb-1">
                    <Clock size={16} />
                    <span className="text-sm font-medium">Last Updated</span>
                  </div>
                  <p className="text-lg text-text-primary">{format(new Date(typedOrder.updated_at), "MMMM do, yyyy h:mm a")}</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Cột phải: Mã QR */}
        <div className="md:col-span-1">
           <Card className="p-6 flex flex-col items-center justify-center">
             <h2 className="text-lg font-semibold text-text-primary mb-4">Scan to Pay</h2>
              <div>
                <QRCodeDisplay amount={typedOrder.amount} size={189} />
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}

