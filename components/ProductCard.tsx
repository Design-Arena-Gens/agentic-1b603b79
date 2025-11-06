import Image from "next/image";
import Link from "next/link";
import { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="card" href={`/product/${product.id}`}>
      <Image src={product.image} alt={product.name} width={480} height={480} className="card-image" />
      <div className="card-body">
        <div className="card-title">{product.name}</div>
        <div className="card-price">${(product.priceCents / 100).toFixed(2)}</div>
      </div>
    </Link>
  );
}
