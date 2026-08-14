import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { products } from "../data/products";

function ProductDetail() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("");
  const [currentImage, setCurrentImage] = useState(0);

  if (!product) {
    return (
      <MainLayout>
        <div className="px-6 py-20">
          <h1 className="text-3xl font-light">
            Product Not Found
          </h1>
        </div>
      </MainLayout>
    );
  }

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

const handleWhatsAppOrder = () => {

  if (!selectedSize) {
    alert("Please select a size");
    return;
  }

  const productLink = window.location.href;

  const message = `
Hello,

I would like to order:
Product: ${product.name}
Price: ₹${product.price}
Size: ${selectedSize}
Product Link:
${productLink}
Please share further details.
`;

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank");
};

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <MainLayout>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">

        {/* BACK BUTTON */}

        <Link
          to={`/${product.category}`}
          className="inline-block mb-8 text-xs uppercase tracking-[0.2em] text-gray-500 hover:text-black transition"
        >
          ← Back to {product.category}
        </Link>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">

          {/* IMAGE GALLERY */}

          <div>

            <div className="relative">

              <img
                src={product.images[currentImage]}
                alt={product.name}
                className="w-full aspect-[3/4] object-cover"
              />

              <button
                onClick={previousImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 px-3 py-2"
              >
                ←
              </button>

              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 px-3 py-2"
              >
                →
              </button>

            </div>

            {/* IMAGE DOTS */}

            <div className="flex justify-center gap-2 mt-4">

              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition ${
                    currentImage === index
                      ? "bg-black"
                      : "bg-gray-300"
                  }`}
                />
              ))}

            </div>

          </div>

          {/* PRODUCT INFO */}

          <div>

            <h1 className="text-3xl md:text-5xl font-light mb-4">
              {product.name}
            </h1>

            <p className="text-lg md:text-xl mb-8">
              ₹{product.price}
            </p>

            <p className="text-gray-600 leading-relaxed mb-10">
              {product.description}
            </p>

            {/* SIZE SELECTOR */}

            <div className="mb-10">

              <p className="uppercase tracking-[0.2em] text-sm mb-4">
                Size
              </p>

              <div className="flex flex-wrap gap-3">

                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border transition ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "bg-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}

              </div>

            </div>

 
            {/* WHATSAPP BUTTON */}

            <button
              onClick={handleWhatsAppOrder}
              className="w-full md:w-auto px-8 py-4 bg-black text-white uppercase tracking-[0.2em] hover:opacity-90 transition"
            >
              Enquire Via WhatsApp
            </button>

          </div>

        </div>

      </section>
    </MainLayout>
  );
}

export default ProductDetail;