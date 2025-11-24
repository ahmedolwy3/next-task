import Link from "next/link";

async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store' // SSR - fetch on every request
  });
  if (!res.ok) {
    throw new Error('Failed to fetch product');
  }
  return res.json();
}

export default async function ProductDetailsPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="page-section">
      <div className="container">
        <Link href="/" className="btn" style={{ marginBottom: "2rem", display: "inline-block" }}>
          ← Back to Home
        </Link>
        
        <div className="product-details">
          <div className="product-image-large">
            <img src={product.thumbnail} alt={product.title} />
          </div>
          
          <div className="product-info">
            <h1>{product.title}</h1>
            <p className="product-brand">{product.brand}</p>
            
            <div className="product-rating">
              <span className="rating">⭐ {product.rating}</span>
              <span className="reviews">({product.reviews?.length || 0} reviews)</span>
            </div>
            
            <div className="product-price-large">
              <span className="price">${product.price}</span>
              {product.discountPercentage > 0 && (
                <span className="discount">-{product.discountPercentage}% off</span>
              )}
            </div>
            
            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
            
            <div className="product-meta">
              <div className="meta-item">
                <strong>Category:</strong> {product.category}
              </div>
              <div className="meta-item">
                <strong>Stock:</strong> {product.stock} units available
              </div>
              <div className="meta-item">
                <strong>SKU:</strong> {product.sku}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
