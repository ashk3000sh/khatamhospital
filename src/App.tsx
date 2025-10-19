import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import KhatamGrid from "./pages/KhatamGrid";
import Emram from "./pages/Emram";
import Infram from "./pages/Infram";
import Home from "./pages/Start";
import FiveModel from "./pages/FiveModel";
import WhyHimss from "./pages/WhyHimss";
import HimssReviewPage from "./pages/HimssReviewPage";
import HimssChart from "./pages/HimssChart";
import NezamHimss from "./pages/NezamHimss";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nezamhimss" element={<NezamHimss />} />
        <Route path="/himsschart" element={<HimssChart />} />
        <Route path="/himssreviewpage" element={<HimssReviewPage />} />
        <Route path="/whyhimss" element={<WhyHimss />} />
        <Route path="/fivemodel" element={<FiveModel />} />
        <Route path="/khatamgrid" element={<KhatamGrid />} />
        <Route path="/emram" element={<Emram />} />
        <Route path="/infram" element={<Infram />} />
        {/* بقیه صفحات */}
      </Routes>
    </Router>
  );
}