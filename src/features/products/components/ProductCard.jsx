export default function ProductCard({ product }) {
  return (
    <div className="border p-3 rounded">
      <h3>{product.name}</h3>
      <p>Stock: {product.stock}</p>
    </div>
  );
}