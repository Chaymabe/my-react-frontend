// src/Components/Admin/Dashboard/Dashboard.type.ts
export interface RecentOrder {
  id: number;
  customer: string;
  amount: number;
  date: string;
}

export interface StatsData {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  monthlyGrowth: number;
  popularProducts: { id: number; name: string; sales: number }[];
  recentOrders: RecentOrder[];
}
