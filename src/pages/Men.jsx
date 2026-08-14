import MainLayout from "../layouts/MainLayout";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Men() {
  const menProducts = products.filter(
    (product) => product.category === "men"
  );

  return (
    <MainLayout>
      <section className="px-6 md:px-10 py-24">
        <h1 className="text-4xl font-light mb-12">
          Men
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {menProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </MainLayout>
  );
}

export default Men;