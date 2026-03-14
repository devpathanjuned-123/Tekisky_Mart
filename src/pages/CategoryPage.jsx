

import { useParams } from "react-router-dom";
import product from "../Data_/product";
import ProductCard from "../components/Product/ProductCard";
import { ShoppingCart, Eye } from "lucide-react";



const CategoryPage = () => {

  const { slug } = useParams();


  // Category ke hisaab se filter
  const filteredProducts = product.filter(
    (item) => item.category === slug
  );


  return (
    <div className="min-h-screen  from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 capitalize">
            {slug.replace("-", " ")}
          </h1>
          <div className="h-1 w-24 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600">
            {filteredProducts.length} Products Found
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No products found
            </h2>
            <p className="text-gray-500">
              Try browsing other categories
            </p>
          </div>

        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        )}

      </div>
    </div>
  );
};

export default CategoryPage;