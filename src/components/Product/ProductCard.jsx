
import { useState } from "react";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext.jsx";
import { useCart } from "../../context/CartContext.jsx";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const isLiked = wishlist.some((item) => item.id === product.id);

  const discountPrice =
    product.discount
      ? Math.round(product.price - (product.price * product.discount) / 100)
      : product.price;

   const handleBuyNow = (e) => {
    e.preventDefault();
    console.log("Buy now:", product);
  };

  const handleAddToCart = () => {
    const discountedPrice = discountPrice;

    addToCart({
      ...product,
      originalPrice: product.price,
      price: discountedPrice,
    });
  };

  return (
    <div
      className="group bg-white rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative bg-gray-100 aspect-square overflow-hidden">

        {/* Discount Badge */}
        {product.discount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
            {product.discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}

          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
        >
          <Heart
            className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-500"
              }`}
          />
        </button>

        {/* Product Image */}
        <img
          // className={`${isLiked ? "fill-red-950 text-red-900 " : "text-amber-300"}`}
          src={product.image || "https://via.placeholder.com/400"}
          alt={product.name}

          className="w-full h-full object-cover  transition duration-500 "
        />
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-grow">

        {/* Category */}
        <p className="text-xs uppercase text-gray-500 mb-1">
          {product.category?.replace("-", " ")}
        </p>

        {/* Product Name */}
        <h3 className="text-base md:text-lg font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-blue-600 transition">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => {
            const rating = product.rating || 0;
            const isFilled = i < Math.floor(rating);

            return (
              <Star
                key={i}
                className={`w-4 h-4 ${isFilled
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
                  }`}
              />
            );
          })}

          <span className="text-sm text-gray-600 ml-1">
            {product.rating ? product.rating.toFixed(1) : "0.0"}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold text-green-600">
            ₹{discountPrice}
          </span>

          {product.discount && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.price}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-auto flex flex-col sm:flex-row gap-2">

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition active:scale-95 flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>

          {/* Buy Now */}
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-black hover:bg-gray-800 text-white py-2 rounded-lg font-medium transition active:scale-95"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;