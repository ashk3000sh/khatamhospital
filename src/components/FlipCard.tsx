import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

type CardProps = {
  id: number;
  title: string;
  description: string;
  image: string;
  link?: string;
};

const Card: React.FC<CardProps> = ({ title, description, image, link }) => {
  const [flipped, setFlipped] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    if (link) {
      document.body.classList.add("fade-out");
      setTimeout(() => navigate(link), 400);
    } else {
      setFlipped((prev) => !prev);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="w-64 h-80 bg-white rounded-2xl shadow-lg cursor-pointer perspective transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden flex flex-col rounded-2xl overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-50 w-full object-cover rounded-t-2xl"
          />
          <div className="p-4 flex flex-col justify-center text-center">
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="text-gray-600 text-sm mt-2">{description}</p>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 bg-purple-500 text-white flex items-center justify-center rounded-2xl backface-hidden rotate-y-180">
          <p>More Info Coming Soon</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
