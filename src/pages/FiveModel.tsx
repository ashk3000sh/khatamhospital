
import Card from "../components/FlipCard";
import Header from "../components/Header";
import FooterNav from "../components/FooterNav";

const cards = [
  { id: 1, title: "HIMSS", description: "عمومی", image: "/HimssLogo.jpg", link: "/whyhimss" },
  { id: 2, title: "Siemens", description: "عمومی", image: "/SiemensLogo.jpg" },
  { id: 3, title: "NHS", description: "مخصوص کشور انگلستان", image: "/NHSLogo.jpg" },
  { id: 4, title: "Victoria", description: "مخصوص ایالت ویکتوریا استرالیا", image: "/VictoriaLogo.jpg" },
  { id: 5, title: "Infoway", description: "مخصوص کشور کانادا", image: "/InfoWayLogo.jpg" },
];

export default function FiveModel() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 to-purple-600 flex flex-col items-center justify-start">
      <Header className="bg-white w-full sticky top-0 z-50 shadow" />
      <div className="pt-20 flex flex-col items-center w-full">
      <h1 className="text-white text-4xl font-bold mb-10">پنج مدل بلوغ مطرح جهانی</h1>

      {/* اینجا flex بدون wrap و justify-center */}
      <div className="flex flex-row justify-center gap-6 w-full max-w-[1500px] overflow-x-auto">
        {cards.map((card) => (
          <Card key={card.id} {...card} />
        ))}
      </div>
      </div>
      <FooterNav
        firstPage="/"
        prevPage="/"
        nextPage="/whyhimss" />
    </div>
  );
}
