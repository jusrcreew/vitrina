import Link from "next/link";
import { products } from "../data/products";

export default function HomePage() {
  return (
    <>
      <h1>Все товары</h1>
      <p className="subtitle">В каталоге {products.length} товаров</p>
      <div className="grid">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} className="card">
            <span className="card-title">{product.title}</span>
            <span className="price">{product.price.toLocaleString("ru-RU")} ₽</span>
          </Link>
        ))}
      </div>
    </>
  );
}
