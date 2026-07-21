import ProductCard from "./ProductCard";
import { useSearch } from "../../context/SearchContext";
const ProductSection = ({ title, products }) => {
 const {searchQuery}=useSearch();
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes((searchQuery || "").toLowerCase())
  );
  return (
    <section className="my-10 px-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {filteredProducts.map((item) => (
          <ProductCard key={item.id} product={item} />

        ))}

      </div>
    </section>
  );
};

export default ProductSection;
