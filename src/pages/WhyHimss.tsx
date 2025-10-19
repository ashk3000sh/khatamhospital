import HimssLogo from "/himspng.png";
import FooterNav from "../components/FooterNav";
import Header from "../components/Header";

type Pillar = {
  title: string;
  short: string;
  description: string;
};

const pillars: Pillar[] = [
  { title: "Core Clinical", short: "EMR/O-EMRAM", description: "هسته بالینی بیمارستان، شامل سوابق پزشکی و فرآیندهای EMR." },
  { title: "Infrastructure", short: "INFRAM", description: "زیرساخت فناوری اطلاعات و تجهیزات سخت‌افزاری و نرم‌افزاری." },
  { title: "Diagnostics", short: "DIAM", description: "تشخیص مبتنی بر تصویر و فناوری‌های مربوط به تصویر برداری پزشکی." },
  { title: "Analytics", short: "AMAM", description: "تصمیم‌گیری داده‌محور و تحلیل داده‌های بیمارستانی." },
  { title: "Continuity", short: "CCMM", description: "تداوم مراقبت و ارائه خدمات سلامت پیوسته از پیشگیری تا توانبخشی." },
];

export default function WhyHimss() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col">

      {/* Header همیشه بالا */}
      <Header className="bg-white w-full sticky top-0 z-50 shadow" />

      {/* محتوای اصلی */}
      <div className="flex flex-col items-center justify-start flex-1 pt-6 px-6 sm:px-10">
        
        {/* لوگو و عنوان */}
        <div className="flex flex-col items-center mb-8">
          <img src={HimssLogo} alt="HIMSS Logo" className="h-24 sm:h-32 mb-2" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center max-w-3xl">
            مبانی طراحی مدل‌های بلوغ HIMSS - چرا این مدل‌ها انتخاب شدند؟
          </h1>
        </div>

        {/* توضیح متنی */}
        <p className="max-w-4xl text-gray-700 text-base sm:text-lg text-center mb-12">
          چرخه کامل مراقبت (Care Continuum) به یک مدل جامع و یکپارچه در مراقبت‌های بهداشتی اشاره دارد که هدف آن ارائه خدمات سلامت به صورت پیوسته و هماهنگ از پیشگیری تا درمان و توانبخشی است. 
          HIMSS با بررسی چرخه کامل مراقبت متوجه شد که برای رسیدن به یک بیمارستان دیجیتال کامل، باید پنج حوزه کلیدی پوشش داده شود:
        </p>

        {/* ستون‌های مدل بلوغ */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 max-w-6xl w-full">
          {pillars.map((p) => (
            <div
              key={p.short}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800">{p.title}</h3>
              <span className="text-purple-600 font-medium mt-2">{p.short}</span>
              <p className="text-gray-600 mt-4 text-sm">{p.description}</p>
            </div>
          ))}
        </div>

      </div>

      <FooterNav
        firstPage="/start"
        prevPage="/fivemodel"
        nextPage="/himssreviewpage"
      />
    </div>
  );
}
