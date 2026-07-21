import { Link } from "react-router-dom";

const CategoryCard = ({ name, image, slug }) => {
  return (
    <Link to={`/category/${slug}`} className="">
      <div className="flex flex-col items-center group cursor-pointer">

        {/* Circle Image */}
        <div
          className="
            w-30 h-30
            sm:w-30 sm:h-30
            md:w-32 md:h-32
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
              duration-400
              group-hover:scale-105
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
            font-bold
            text-9xl
            text-gray-800
            text-center
            group-hover:text-blue-800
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
