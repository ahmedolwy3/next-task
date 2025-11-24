import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link href={`/products/${product.id}`} className="product-card fade-in">
      <img className="product-thumb" src={product.thumbnail} alt={product.title} />
      <div className="product-body">
        <div>
          <div className="product-title">{product.title}</div>
          <div className="product-desc">{product.description}</div>
        </div>
        <div className="product-row">
          <div className="price-badge">${product.price}</div>
          <div className="rating">⭐ {product.rating}</div>
        </div>
      </div>
    </Link>
  );
}
