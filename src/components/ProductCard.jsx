import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="block group"
    >
      <div className="overflow-hidden">

        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full aspect-[3/4] object-cover transition duration-500 group-hover:scale-105"
        />

      </div>

      <div className="mt-3">

        <h3 className="text-sm font-light">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500 mt-1">
          ₹{product.price}
        </p>

      </div>

    </Link>
  );
}

export default ProductCard;