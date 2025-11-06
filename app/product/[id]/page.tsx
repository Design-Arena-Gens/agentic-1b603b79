import Image from "next/image";
import Link from "next/link";
import { products } from "../../../lib/products";
import { AddToCartButton } from "../../../components/AddToCartButton";

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return (
      <div>
        <p>Product not found.</p>
        <Link href="/">Back to home</Link>
      </div>
    );
  }

  return (
    <div className="product-page">
      <div className="product-media">
        <Image src={product.image} alt={product.name} width={640} height={640} className="product-image" />
      </div>
      <div className="product-info">
        <h1 className="product-title">{product.name}</h1>
        <p className="product-price">${(product.priceCents / 100).toFixed(2)}</p>
        <p className="product-description">{product.description}</p>
        <AddToCartButton productId={product.id} />
        <p className="back-link"><Link href="/">? Continue shopping</Link></p>
      </div>
    </div>
  );
}
