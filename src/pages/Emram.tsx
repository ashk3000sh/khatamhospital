import React, { useMemo, useState, useEffect } from "react";
import Header from "../components/Header";
import pageData from "../assets/pagesContent.json";
import type { CellData } from "../types";
import FooterNav from "../components/FooterNav";

type Scenario = "scenario1" | "scenario2" | "scenario3";

export default function Emram() {
    const rows = 8;
    const [activeScenario, setActiveScenario] = useState<Scenario>("scenario1");
    const [compareMode, setCompareMode] = useState(false);

    const [selectedCells, setSelectedCells] = useState<{
        [key in Scenario]: Set<string>;
    }>({
        scenario1: new Set(),
        scenario2: new Set(),
        scenario3: new Set(),
    });
    const [showFinalModal, setShowFinalModal] = useState(false);
    useEffect(() => {
        const saved = localStorage.getItem("selectedCells");
        if (saved) {
            const parsed = JSON.parse(saved);
            setSelectedCells({
                scenario1: new Set(parsed.scenario1 || []),
                scenario2: new Set(parsed.scenario2 || []),
                scenario3: new Set(parsed.scenario3 || []),
            });
        }
    }, []);

    const saveSelections = (newSelections: typeof selectedCells) => {
        localStorage.setItem(
            "selectedCells",
            JSON.stringify({
                scenario1: Array.from(newSelections.scenario1),
                scenario2: Array.from(newSelections.scenario2),
                scenario3: Array.from(newSelections.scenario3),
            })
        );
    };

    const handleCellClick = (cellId: string) => {
        setSelectedCells((prev) => {
            const newSet = new Set(prev[activeScenario]);
            if (newSet.has(cellId)) newSet.delete(cellId);
            else newSet.add(cellId);
            const newSelections = { ...prev, [activeScenario]: newSet };
            saveSelections(newSelections);
            return newSelections;
        });
    };

    const rowTitles = useMemo(
        () => Array.from({ length: rows }, (_, i) => `Stage ${i}`),
        [rows]
    );

    const cells = pageData as CellData[];

    const scenarioColors = {
        scenario1: "#facc15", // yellow
        scenario2: "#fb923c", // orange
        scenario3: "#22c55e", // green
    };

    return (
        <div className="w-screen h-screen overflow-hidden bg-gradient-to-r from-[#eff4fa] to-[#bcbcbc] flex flex-col">
            <Header />

            {/* Scenario & Action Buttons */}
            <div className="flex gap-4 p-4 justify-center flex-wrap">
                {/* دکمه‌های سناریو */}
                {(["scenario1", "scenario2", "scenario3"] as Scenario[]).map((sc) => (
                    <button
                        key={sc}
                        onClick={() => {
                            setActiveScenario(sc);
                            setCompareMode(false);
                        }}
                        className={`px-4 py-2 rounded font-semibold transition-colors ${activeScenario === sc && !compareMode
                            ? "text-white"
                            : "text-black hover:bg-gray-200"
                            }`}
                        style={{
                            backgroundColor:
                                activeScenario === sc && !compareMode ? scenarioColors[sc] : "white",
                        }}
                    >
                        {sc === "scenario1"
                            ? "سناریو 1"
                            : sc === "scenario2"
                                ? "سناریو 2"
                                : "سناریو 3"}
                    </button>
                ))}

                {/* دکمه مقایسه */}
                <button
                    onClick={() => setCompareMode(true)}
                    className={`px-4 py-2 rounded font-semibold transition-colors ${compareMode
                        ? "bg-purple-500 text-white"
                        : "bg-white text-black hover:bg-purple-200"
                        }`}
                >
                    مقایسه انتخاب‌ها
                </button>

                {/* دکمه مشاهده خروجی نهایی */}
                <button
                    className="px-4 py-2 rounded font-semibold text-white transition-colors hover:bg-blue-700"
                    style={{ backgroundColor: "#3b82f6" }}
                    onClick={() => setShowFinalModal(true)}
                >
                    مشاهده خروجی نهایی
                </button>
            </div>

            {/* Main grid */}
            <div className="flex-grow flex items-start justify-center w-full relative overflow-auto">
                <div
                    className="grid gap-2 w-[90vw] h-[75vh]"
                    style={{
                        gridTemplateColumns: `max-content 1fr`,
                        gridTemplateRows: `max-content repeat(${rows}, minmax(0, 1fr))`,
                    }}
                >
                    {/* Header column */}
                    <div></div>
                    <div className="h-10 flex items-center justify-center font-semibold text-white bg-[#9966ff] rounded-md">
                        EMRAM (Electronic Medical Record Adoption Model)
                    </div>

                    {/* Rows */}
                    {rowTitles.map((rowTitle, r) => {
                        const rowCells = cells.filter((cell) =>
                            cell.id.startsWith(`${r}-0`)
                        );

                        // ✅ بررسی انتخاب‌شدن ردیف:
                        const isRowSelected = compareMode
                            ? (["scenario1", "scenario2", "scenario3"] as Scenario[]).some(
                                (sc) =>
                                    rowCells.some((cell) =>
                                        cell.descriptions?.some((d) =>
                                            selectedCells[sc].has(d.id)
                                        )
                                    )
                            )
                            : rowCells.some((cell) =>
                                cell.descriptions?.some((d) =>
                                    selectedCells[activeScenario].has(d.id)
                                )
                            );

                        // 🎨 رنگ پس‌زمینه Stage بر اساس سناریوی فعال
                        let stageBg = "#9966ff"; // پیش‌فرض سبز
                        if (isRowSelected) {
                            stageBg = compareMode
                                ? "#38bdf8" // آبی آسمونی در حالت مقایسه
                                : scenarioColors[activeScenario]; // رنگ مخصوص سناریو
                        }

                        const rowTitleFromJson =
                            rowCells.length > 0 ? rowCells[0].title : "بدون عنوان";

                        return (
                            <React.Fragment key={`row-${r}`}>
                                {/* Stage header cell */}
                                <div
                                    className="relative flex items-center justify-center font-semibold text-white rounded-md px-4 h-13 group"
                                    style={{ backgroundColor: stageBg }}
                                >
                                    {rowTitle}
                                    {/* Tooltip */}
                                    <div className="absolute z-50 p-2 w-64 text-xs bg-white border rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity text-black"
                                        style={{
                                            bottom: "2 rem", // تولتیپ 0.5rem روی هدر بیفته
                                            left: "70%",
                                            transform: "translateX(-70%)",
                                            maxWidth: "90vw",
                                        }}>
                                        {rowTitleFromJson}
                                    </div>
                                </div>

                                {/* Row content */}
                                <div className="flex gap-1 p-2 flex-wrap">
                                    {rowCells.map((cell) =>
                                        cell.descriptions?.map((desc) => {
                                            const selectedInScenarios = (
                                                ["scenario1", "scenario2", "scenario3"] as Scenario[]
                                            ).filter((sc) => selectedCells[sc].has(desc.id));

                                            const selected = selectedCells[activeScenario].has(
                                                desc.id
                                            );

                                            const background = compareMode
                                                ? selectedInScenarios.length === 0
                                                    ? "white"
                                                    : selectedInScenarios.length === 1
                                                        ? scenarioColors[selectedInScenarios[0]]
                                                        : `linear-gradient(to left, ${selectedInScenarios
                                                            .map(
                                                                (sc, i) =>
                                                                    `${scenarioColors[sc]} ${i * (100 / selectedInScenarios.length)}% ${(i + 1) * (100 / selectedInScenarios.length)}%`
                                                            )
                                                            .join(", ")})`
                                                : selected
                                                    ? scenarioColors[activeScenario]
                                                    : "white";

                                            return (
                                                <div
                                                    key={desc.id}
                                                    className="relative group flex-shrink-0 h-9"
                                                    style={{ minWidth: "50px" }}
                                                >
                                                    <button
                                                        onClick={() =>
                                                            !compareMode && handleCellClick(desc.id)
                                                        }
                                                        disabled={compareMode}
                                                        className={`w-full h-full px-1 text-xs rounded truncate transition
                              ${compareMode
                                                                ? "cursor-not-allowed opacity-95"
                                                                : "cursor-pointer"
                                                            }`}
                                                        style={{
                                                            background,
                                                            color: background === "white" ? "black" : "white",
                                                            border: "1px solid #ccc",
                                                        }}
                                                    >
                                                        {desc.text.length > 15
                                                            ? desc.text.slice(0, 15) + "..."
                                                            : desc.text}
                                                    </button>

                                                    {/* Tooltip */}
                                                    <div className="absolute left-0 bottom-full mb-0 z-50 p-2 w-64 text-xs bg-white border rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity">
                                                        {desc.text}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
            {showFinalModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg p-6 w-11/12 max-w-6xl max-h-[90vh] overflow-auto shadow-lg">
      <div className="flex justify-center items-center mb-4">
        <h2 className="text-2xl font-bold">سناریوهای پیشنهادی EMRAM (Electronic Medical Records)برای بیمارستان خاتم </h2>
        <button
          className="text-gray-500 hover:text-gray-800 text-xl font-bold"
          onClick={() => setShowFinalModal(false)}
        >
          ×
        </button>
      </div>

      <div className="overflow-auto">
        <table className="table-auto w-full border-collapse border border-gray-300 min-w-[600px]">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="border p-3 text-center">Stage</th>
                    {(["scenario1","scenario2","scenario3"] as Scenario[]).map((sc) => (
                      <th
                        key={sc}
                        className="border p-3 text-center text-white"
                        style={{
                          backgroundColor: sc === "scenario1" ? "#facc15" : sc === "scenario2" ? "#fb923c" : "#22c55e",
                        }}
                      >
                        {sc === "scenario1" ? "سناریو 1" : sc === "scenario2" ? "سناریو 2" : "سناریو 3"}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {(() => {
                    const selectedStages = Array.from(
                      new Set(
                        cells
                          .filter((cell) =>
                            (["scenario1","scenario2","scenario3"] as Scenario[])
                              .some((sc) =>
                                cell.descriptions?.some(d => selectedCells[sc].has(d.id))
                              )
                          )
                          .map(cell => cell.id.split("-")[0])
                      )
                    ).sort((a,b) => Number(a)-Number(b));

                    return selectedStages.map(stage => (
                      <tr key={stage} className="hover:bg-gray-100">
                        <td className="border p-3 font-semibold text-white text-center" style={{ backgroundColor:"#6366f1" }}>
                          Stage {stage}
                        </td>
                        {(["scenario1","scenario2","scenario3"] as Scenario[]).map(sc => (
                          <td key={sc} className="border p-3">
                            <ul className="list-disc pl-5">
                              {cells
                                .filter(c => c.id.startsWith(`${stage}-0`))
                                .flatMap(c => c.descriptions || [])
                                .filter(d => selectedCells[sc].has(d.id))
                                .map(d => (
                                  <li key={d.id}>{d.text}</li>
                                ))
                              }
                            </ul>
                          </td>
                        ))}
                      </tr>
                    ));
                  })()}
                </tbody>
              </table>
      </div>
    </div>
  </div>
)}
<FooterNav 
        firstPage="/"
        prevPage="/khatamgrid"
        nextPage="/infram"
      />
        </div>
        
    );
}
