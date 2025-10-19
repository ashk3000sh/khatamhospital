import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Home() {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  const handleClick = () => {
    setFadeOut(true);
    setTimeout(() => {
      navigate("/fivemodel");
    }, 1000);
  };

  return (
    <div
      className={`relative w-screen h-screen bg-cover bg-center flex flex-col transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      style={{
        backgroundImage: `url('/Backpic-min.jpg')`, // عکس زمینه از public
      }}
    >
      {/* 🔹 نوار سفید بالای صفحه */}
      <div className="w-full bg-white shadow-md">
        <Header />
      </div>

      {/* 🔹 محتوای اصلی (دکمه شروع) */}
      <div className="flex flex-1 items-center justify-center">
        <button
          onClick={handleClick}
          className="flex items-center justify-center w-32 h-32 
                     rounded-full text-white text-2xl font-semibold 
                     bg-blue-600 
                     shadow-[0_0_25px_8px_rgba(0,200,255,0.7)]
                     hover:shadow-[0_0_40px_12px_rgba(0,255,255,0.9)]
                     hover:bg-blue-500 
                     transition-all duration-300
                     border border-cyan-400 
                     backdrop-blur-sm"
        >
          شروع
        </button>
      </div>
    </div>
  );
}
