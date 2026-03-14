import products from "../Data_/product";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleBuyNow = (item) => {
    addToCart(item);
    navigate("/cart"); // cart page pe le jayega
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        All Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((item) => {
          const discountPrice = Math.round(
            item.price - (item.price * item.discount) / 100
          );

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-contain"
                />

                {item.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    {item.discount}% OFF
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="mt-4 flex flex-col flex-grow">
                <h2 className="font-semibold text-lg mb-1">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-500 capitalize mb-2">
                  {item.category}
                </p>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-green-600">
                    ₹{discountPrice}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ₹{item.price}
                  </span>
                </div>

                <p className="text-yellow-500 text-sm mb-1">
                  ⭐ {item.rating} ({item.reviews})
                </p>

                <p className="text-xs text-gray-500 mb-3">
                  Stock: {item.stock}
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 rounded-lg transition w-full"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() => handleBuyNow(item)}
                    className="bg-black hover:bg-gray-800 text-white font-semibold py-2 rounded-lg transition w-full"
                  >
                    Buy Now
                  </button>

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;