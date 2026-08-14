import MainLayout from "../layouts/MainLayout";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Women() {
  const womenProducts = products.filter(
    (product) => product.category === "women"
  );

  return (
    <MainLayout>

      <section className="px-6 md:px-10 py-24">

        <h1 className="text-4xl font-light mb-12">
          Women
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {womenProducts.map((product) => (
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

export default Women;