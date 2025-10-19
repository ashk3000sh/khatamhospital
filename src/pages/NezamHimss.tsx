// src/pages/HIMSSPage.tsx
import Header from "../components/Header";
import FooterNav from "../components/FooterNav";

const steps = [
  {
    stage: "سطح 1 تا 5",
    title: "خود ارزیابی در سطوح یک تا پنج",
    description: "خودارزیابی آنلاین در himssanalytics.org/emram",
    color: "bg-blue-500",
  },
  {
    stage: "سطح 6",
    title: "کنفرانس تلفنی تاییدیه",
    description:
      "مرحله 6 از طریق یک کنفرانس تلفنی در آمریکای شمالی با یک بازرس HIMSS Analytics تأیید می شود (مصاحبه یک ساعته)",
    color: "bg-green-500",
  },
  {
    stage: "سطح 7",
    title: "اعتبارسنجی در محل",
    description: "مرحله 7 یک اعتبارسنجی در محل با سه بازرس به صورت حضوری است:",
    list: [
      "کارشناس HIMSS Analytics",
      "یک CMIO از یک بیمارستان مرحله 7 دیگر",
      "یک CIO یا CNIO از یک بیمارستان مرحله 7 دیگر",
    ],
    color: "bg-purple-500",
  },
];

export default function HIMSSPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      <Header className="bg-white w-full sticky top-0 z-50 shadow" />

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* عنوان اصلی */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          نظام ارزیابی مدل‌های بلوغ HIMSS
        </h1>

        {/* کارت مراحل به صورت Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col items-start bg-cyan-300 shadow-md rounded-xl p-6 md:p-8 hover:shadow-xl transition-shadow duration-300 w-full min-w-[280px] max-w-[400px]"
            >
              <div className="flex items-center mb-4">
                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-full text-white font-bold mr-4 ${
                    idx === 0
                      ? "bg-blue-500"
                      : idx === 1
                      ? "bg-green-500"
                      : "bg-purple-500"
                  }`}
                >
                  {idx + 1}
                </div>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
                  {step.stage}: {step.title}
                </h2>
              </div>
              <p className="text-gray-700 mb-2">{step.description}</p>
              {step.list && (
                <ul className="list-disc list-inside text-gray-700 ml-4">
                  {step.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <FooterNav 
        firstPage="/"
        prevPage="/himsschart"
        nextPage="/khatamgrid"
      />
    </div>
  );
}
