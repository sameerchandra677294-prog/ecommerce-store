import { Suspense } from "react";
import getProduct from "@/actions/get-product";
import getProducts from "@/actions/get-products";
import Container from "@/components/ui/container";
import ProductList from "@/components/product-list";
import Gallery from "@/components/gallery";
import Info from "@/components/info";

interface ProductPageProps {
  params: Promise<{ productId: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="bg-white">
      <Container>
        <Suspense fallback={<div className="px-4 py-10">Loading...</div>}>
          <ProductContent params={params} />
        </Suspense>
      </Container>
    </div>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { productId } = await params;
  const product = await getProduct(productId);

  const suggestedProducts = await getProducts({
    categoryId: product?.category?.id,
  });

  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">
        <Gallery images = {product.image}/>
        <Info data={product}/>
      </div>
      <hr className="my-10" />
      <ProductList title="Related Items" items={suggestedProducts}/>
    </div>
    
  );
}