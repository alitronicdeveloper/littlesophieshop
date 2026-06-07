export default function ProductGrid({ products, onAddToCart }) {
  const handleWhatsApp = (product) => {
    const msg = `Hello Little Sophie Shop, I want to order ${product.name} (Tsh ${product.price}). Please deliver.`;
    window.open(`https://wa.me/255700000000?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div className="product-img">{product.image}</div>
          <div className="product-title">{product.name}</div>
          <div className="product-price">
            <span className="current-price">Tsh {product.price.toLocaleString()}</span>
            {product.oldPrice && <span className="old-price">Tsh {product.oldPrice.toLocaleString()}</span>}
          </div>
          <button className="btn-wa" onClick={() => handleWhatsApp(product)}>
            📱 Order WhatsApp
          </button>
        </div>
      ))}
    </div>
  );
}