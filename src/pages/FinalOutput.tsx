import { useEffect, useState } from "react";
import type { CellData } from "../types";
import pageData from "../assets/pagesContent.json";

type Scenario = "scenario1" | "scenario2" | "scenario3";

export default function FinalOutput() {
  const [selectedCells, setSelectedCells] = useState<{
    [key in Scenario]: Set<string>;
  }>({
    scenario1: new Set(),
    scenario2: new Set(),
    scenario3: new Set(),
  });

  const scenarioColors: Record<Scenario, string> = {
    scenario1: "#facc15", // زرد
    scenario2: "#fb923c", // نارنجی
    scenario3: "#22c55e", // سبز
  };

  useEffect(() => {
    const saved = localStorage.getItem("finalSelection");
    if (saved) {
      const parsed = JSON.parse(saved);
      setSelectedCells({
        scenario1: new Set(parsed.scenario1 || []),
        scenario2: new Set(parsed.scenario2 || []),
        scenario3: new Set(parsed.scenario3 || []),
      });
    }
  }, []);

  const cells = pageData as CellData[];

  // استخراج Stageهای انتخاب شده
  const selectedStages = Array.from(
    new Set(
      cells
        .filter((cell) =>
          (["scenario1", "scenario2", "scenario3"] as Scenario[]).some(
            (sc) =>
              cell.descriptions?.some((d) => selectedCells[sc].has(d.id))
          )
        )
        .map((cell) => cell.id.split("-")[0])
    )
  ).sort((a, b) => Number(a) - Number(b));

  const scenarios: Scenario[] = ["scenario1", "scenario2", "scenario3"];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        خروجی نهایی و انتخابی
      </h1>

      <div className="overflow-auto">
        <table className="table-auto w-full border-collapse border border-gray-300 shadow-md">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-3 text-center">Stage</th>
              {scenarios.map((sc: Scenario) => (
                <th
                  key={sc}
                  className="border p-3 text-center"
                  style={{ backgroundColor: scenarioColors[sc], color: "#fff" }}
                >
                  {sc === "scenario1"
                    ? "سناریو 1"
                    : sc === "scenario2"
                    ? "سناریو 2"
                    : "سناریو 3"}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {selectedStages.map((stage) => {
              const stageBgColor = "#6366f1"; // رنگ Stage مشابه Grid اصلی
              return (
                <tr key={stage} className="hover:bg-gray-100">
                  <td
                    className="border p-3 font-semibold text-white text-center"
                    style={{ backgroundColor: stageBgColor }}
                  >
                    Stage {stage}
                  </td>
                  {scenarios.map((sc: Scenario) => (
                    <td key={sc} className="border p-3 align-top">
                      <ul className="list-disc pl-5 space-y-1">
                        {cells
                          .filter(
                            (cell) =>
                              cell.id.startsWith(stage) &&
                              cell.descriptions?.some((d) =>
                                selectedCells[sc].has(d.id)
                              )
                          )
                          .flatMap((cell) =>
                            cell.descriptions
                              ?.filter((d) => selectedCells[sc].has(d.id))
                              .map((d) => d.text) || []
                          )
                          .map((text, i) => (
                            <li
                              key={i}
                              className="px-2 py-1 rounded"
                              style={{ backgroundColor: `${scenarioColors[sc]}33` }} // شفافیت
                            >
                              {text}
                            </li>
                          ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
