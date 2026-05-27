import React from "react";


interface MenuItemProps {
  id: number;
  name: string;
  description?: string;
  price: number;
  image?: string;
}

export const MenuItem: React.FC<MenuItemProps> = ({
  name,
  description,
  price,
  image,
}) => {
  return (
    <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:border-gray-300 transition-all duration-300 w-full max-w-2xl">

      {/* Image */}
      <div className="md:w-2/5 relative h-48 md:h-auto bg-gray-100">
        <img
          src={image ?? "https://via.placeholder.com/300"}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6 md:w-3/5 flex flex-col h-full">
        
        {/* Top section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 tracking-tight">
            {name}
          </h3>

          <p className="mt-2 text-gray-500 text-sm leading-relaxed line-clamp-2">
            {description ?? "No description available"}
          </p>
        </div>

        {/* Bottom section (price pinned down) */}
        <div className="mt-auto pt-6 flex items-center justify-between">
          <span className="text-2xl font-extrabold text-gray-900">
            R {price?.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};