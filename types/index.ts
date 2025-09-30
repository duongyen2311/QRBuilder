export interface Order {
  id: string;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
  order_code: string;
  buyer_name: string;
  buyer_email: string;
  amount: number;
}
