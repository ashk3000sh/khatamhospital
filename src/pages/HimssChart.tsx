// src/pages/HimssChart.tsx

import Header from "../components/Header";
import FooterNav from "../components/FooterNav";
export default function HimssChart() {



  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start">
  <Header className="bg-white w-full sticky top-0 z-50 shadow" />

  <div className="flex flex-col items-center justify-start py-16 px-4 w-full">
    <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 text-center mb-10 max-w-3xl">
      بیمارستان‌ها و مراکز درمانی دارای تاییدیه مدل‌های مختلف بلوغ HIMSS 6
    </h1>

    <div className="bg-white p-6 rounded-xl shadow-lg max-w-4xl w-full cursor-pointer hover:scale-105 transition-transform duration-200">
      <img
        src="/himsschart.png"
        alt="HIMSS Maturity Levels Chart"
        className="w-full h-auto object-contain rounded-lg"
      />
    </div>
  </div>

  <FooterNav
  firstPage="/"
        prevPage="/himssreviewpage"
        nextPage="/nezamhimss" />
</div>

  );
}
