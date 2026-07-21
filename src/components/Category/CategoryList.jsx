import CategoryCard from "./CategoryCard";

import categories from "../../Data_/CategoryData";
const CategoryList = () => {
   // console.log("CategoryList rendered");
    return (<section className=" w-full  bg-red-200">
        <h2 className="text-xl sm:text-2xl font-bold mb-6 px-4"> Categories </h2>
        <div className="flex gap-15 p-10 mx-15 overflow-x-auto px-4 scrollbar-hide">

            {categories.map((item) => (<CategoryCard key={item.id} name={item.name} image={item.image} slug={item.slug} />))}

        </div>

    </section>);
};
export default CategoryList;