import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import cellData from "../assets/cellData.json";
import pageData from "../assets/pagesContent.json";
import type { CellData } from "../types";
import { GridCell } from "../components/GridCell";
import { CellDetail } from "../components/CellDetail";
import Header from "../components/Header";
import ColumnHeaderInfo from "../components/ColumnHeaderInfo";
import FooterNav from "../components/FooterNav";

export default function KhatamGrid() {
  const rows = 8;
  const cols = 7;

  const navigate = useNavigate();


  const [active, setActive] = useState<CellData | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeColumn, setActiveColumn] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("selectedIds");
    if (saved) setSelectedIds(new Set(JSON.parse(saved)));
  }, []);

  // وقتی activeColumn تغییر کرد، 15 ثانیه بعد آن را مخفی کن
  useEffect(() => {
    if (!activeColumn) return;

    const timer = setTimeout(() => {
      setActiveColumn(null);
    }, 15000); // 15000 میلی‌ثانیه = 15 ثانیه

    return () => clearTimeout(timer); // پاک کردن تایمر هنگام تغییر ستون یا unmount
  }, [activeColumn]);

  const cells = cellData as CellData[];
  const rowTitles = useMemo(() => Array.from({ length: rows }, (_, i) => `Stage ${i}`), [rows]);
  const colTitles = [
    "EMRAM (پرونده الکترونیک)",
    "INFRAM (زیرساخت)",
    "DIAM (تصویربرداری)",
    "O-EMRAM (سرپایی)",
    "AMAM (تحلیل داده)",
    "CCMM (Follow Up)",
    "CISOM (زنجیره تامین)",
  ];

  // ---------- Cell Handlers ----------
  const handleClickCell = (id: string) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      localStorage.setItem("selectedIds", JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  };

  const handleDoubleClickCell = (cell: CellData) => {
    const detailedData = (pageData as CellData[]).find((item) => item.id === cell.id);
    if (detailedData) setActive(detailedData);
    else setActive(cell);
  };

  // ---------- Column Handlers ----------
  const handleColumnClick = (title: string) => {
    setActiveColumn(title);
  };

  const handleColumnDoubleClick = (title: string) => {
    const route = title.split("(")[0].trim().toLowerCase(); // e.g. "EMRAM" → "/emram"
    navigate(`/${route}`);
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-gradient-to-r from-[#eff4fa] to-[#bcbcbc] flex flex-col">
      <Header />

      <div className="flex-grow flex items-start justify-center w-full relative">
        {/* ---------- GRID ---------- */}
        <div
          className={`grid gap-2 w-[90vw] h-[75vh] transition-all duration-300 ${active ? "opacity-0 pointer-events-none" : ""
            }`}
          style={{
            gridTemplateColumns: `max-content repeat(${cols}, minmax(0, 1fr))`,
            gridTemplateRows: `max-content repeat(${rows}, minmax(0, 1fr))`,
          }}
        >
          {/* ستون خالی بالای سمت چپ */}
          <div></div>

          {/* ---------- Column Titles ---------- */}
          {colTitles.map((title, i) => (
            <div
              key={`col-${i}`}
              onClick={() => handleColumnClick(title)}
              onDoubleClick={() => handleColumnDoubleClick(title)}
              className="h-10 flex items-center justify-center font-semibold text-white bg-[#9966ff] rounded-md cursor-pointer hover:bg-[#7a4ae0] transition-colors select-none"
            >
              {title}
            </div>
          ))}

          {/* ---------- Rows & Cells ---------- */}
          {rowTitles.map((rowTitle, r) => (
            <React.Fragment key={`row-${r}`}>
              <div className="flex items-center justify-center font-semibold text-white bg-[#00cc66] rounded-md px-4 select-none">
                {rowTitle}
              </div>
              {Array.from({ length: cols }, (_, c) => {
                const cell = cells.find((cell) => cell.id === `${r}-${c}`)!;
                return (
                  <GridCell
                    key={cell.id}
                    data={cell}
                    onHover={(id) => setHoveredId(id)}
                    onLeave={() => setHoveredId(null)}
                    showTooltip={hoveredId === cell.id}
                    onClick={() => handleClickCell(cell.id)}
                    onDoubleClick={() => handleDoubleClickCell(cell)}
                    selected={selectedIds.has(cell.id)}
                  />
                );
              })}
            </React.Fragment>
          ))}
        </div>

        {/* ---------- Detail View (double-click cell) ---------- */}
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ scale: 0.3, opacity: 0, y: -50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.3, opacity: 0, y: -50 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-50"
            >
              <CellDetail data={active} onClose={() => setActive(null)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------- Column Description (single-click) ---------- */}
        <AnimatePresence>
  {activeColumn && !active && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[40%]"
    >
      <ColumnHeaderInfo
        activeColumn={activeColumn}
        onClose={() => setActiveColumn(null)}
      />
    </motion.div>
  )}
</AnimatePresence>
      </div>
      <FooterNav
        firstPage="/"
        prevPage="/infram"
      />
    </div>
  );
}
