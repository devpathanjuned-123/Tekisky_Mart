import CategoryCard from "./CategoryCard";

import categories from "../../Data_/CategoryData";
const CategoryList = () => {
   // console.log("CategoryList rendered");
    return (<section className="w-full py-6 bg-white">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 px-4"> Categories </h2>
        <div className="flex gap-6 overflow-x-auto px-4 scrollbar-hide">

            {categories.map((item) => (<CategoryCard key={item.id} name={item.name} image={item.image} slug={item.slug} />))}

        </div>

    </section>);
};
export default CategoryList;