import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

export default function AdminDashboard() {
  const { data } = useQuery({
    queryKey: ["admin-metrics"],
    queryFn: () => apiFetch("/users/admin-metrics/"),
  });

  if (!data) return null;

  return (
    <div className="p-6 space-y-4">
      <h1>Admin Dashboard</h1>

      <div>Total Products: {data.total_products}</div>
      <div>Low Stock: {data.low_stock_products}</div>
      <div>Total Users: {data.total_users}</div>
      <div>Admins: {data.admin_users}</div>
    </div>
  );
}