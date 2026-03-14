import { Link } from "react-router-dom";

const CategoryCard = ({ name, image, slug }) => {
  return (
    <Link to={`/category/${slug}`} className="">
      <div className="flex flex-col items-center group cursor-pointer">

        {/* Circle Image */}
        <div
          className="
            w-16 h-16
            sm:w-20 sm:h-20
            md:w-24 md:h-24
            rounded-full
            overflow-hidden
            bg-gray-100
            border
            border-gray-200
            transition
            duration-300
            group-hover:shadow-lg
          "
        >
          <img
            src={image}
            alt={name}
            className="
              w-full h-full
              object-cover
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />
        </div>

        {/* Category Name */}
        <p
          className="
            mt-2
            text-xs
            sm:text-sm
            md:text-base
            font-medium
            text-gray-700
            text-center
            group-hover:text-blue-600
            whitespace-nowrap
          "
        >
          {name}
        </p>

      </div>
    </Link>
  );
};

export default CategoryCard;
