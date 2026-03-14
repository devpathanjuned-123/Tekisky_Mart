import ProductCard from "./ProductCard";

const ProductSection = ({ title, products }) => {
  return (
    <section className="my-10 px-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
