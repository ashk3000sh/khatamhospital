import FooterNav from "../components/FooterNav";
import Header from "../components/Header";

// تصاویر سه‌گانه
const images = [
  { src: "/HeramHimss.png", alt: "HIMSS Stage 1" },
  { src: "/CircularHimss.png", alt: "HIMSS Stage 2" },
  { src: "/HimssMaturityModel.png", alt: "HIMSS Stage 3" },
];

export default function HimssReviewPage() {
  return (
    <div className="min-h-screen flex flex-col overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200">
      {/* Header همیشه بالا */}
      <Header className="bg-white w-full sticky top-0 z-50 shadow" />

      {/* محتوای اصلی */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10">
        {/* لوگو */}
        {/* عنوان */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 text-center max-w-4xl mb-10">
          بررسی مدل بلوغ هیمز
        </h1>

        {/* تصاویر کنار هم */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-10 w-full max-w-6xl">
          {images.map((img, index) => (
            <div key={index} className="flex-1 flex justify-center">
              <img
                src={img.src}
                alt={img.alt}
                className="w-64 sm:w-72 md:w-80 rounded-2xl shadow-md hover:shadow-xl transition"
              />
            </div>
          ))}
        </div>

        {/* متن توضیح */}
        <p className="max-w-4xl text-gray-700 text-base sm:text-lg text-center">
          چارچوب‌های مرحله‌ای و معیارمحورِ HIMSS هستند که برای سنجش منظم بلوغ دیجیتال در حوزه‌های کلیدی بیمارستان—از پرونده الکترونیک/فرآیندهای بالینی (EMRAM)، تصویربرداری دیجیتال (DIAM)، زیرساخت و امنیت/شبکه (INFRAM) تا تحلیل‌داده و هوش مصنوعی (AMAM)—به‌کار می‌روند؛ این مدل‌ها با تعریف سطوح (Stageها)، معیارهای دقیق و خودارزیابی، به سازمان‌ها کمک می‌کنند وضعیت موجود را بسنجند، شکاف‌ها و ریسک‌ها را شناسایی و اولویت‌گذاری کنند، و نقشه‌راه مرحله‌ایِ همسو با نتایج بالینی/عملیاتی تدوین نمایند.
        </p>
      </div>

      {/* فوتر */}
      <FooterNav
      firstPage="/"
        prevPage="/whyhimss"
        nextPage="/himsschart"/>
    </div>
  );
}
