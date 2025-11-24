import ProductGridClient from "@/components/ProductGridClient";

async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=12', {
    cache: 'force-cache' // SSG - fetch once at build time
  });
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
}

export default async function Home() {
  const data = await getProducts();
  const products = data.products;

  return (
    <div className="page-section">
      <div className="container">
        <div className="page-header">
          <h2>Featured Picks</h2>
          <p className="lead">Hand-picked items trending right now — search or filter to explore.</p>
        </div>

        <ProductGridClient products={products} />
      </div>
    </div>
  );
}
