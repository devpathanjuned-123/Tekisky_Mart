import { useSearchParams } from "react-router-dom";
import product from "../Data_/product";
import ProductCard from "../components/Product/ProductCard";

const SearchResultPage = () => {
  const [params] = useSearchParams();
  const query = params.get("query") || "";

  const filteredProducts = product.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Search results for "{query}"
      </h1>

      {filteredProducts.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResultPage;
