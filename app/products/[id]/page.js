import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));
  return { title: product ? product.title : "Товар не найден" };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <>
      <Link href="/" className="back">← Все товары</Link>
      <div className="product">
        <h1>{product.title}</h1>
        <p className="price">{product.price.toLocaleString("ru-RU")} ₽</p>
        <p className="description">{product.description}</p>
        <h2 className="section-title">Характеристики</h2>
        <dl className="specs">
          {product.specs.map((spec) => (
            <div key={spec.name}>
              <dt>{spec.name}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
