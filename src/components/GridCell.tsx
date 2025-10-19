import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { CellData } from "../types";

export function GridCell({
  data,
  onHover,
  onLeave,
  showTooltip,
  onClick,
  onDoubleClick,
  selected,
}: {
  data: CellData;
  onHover: (id: string) => void;
  onLeave: () => void;
  showTooltip: boolean;
  onClick: () => void;
  onDoubleClick: () => void;
  selected: boolean;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // استفاده از نوعی که با مرورگر سازگار باشد
    let timer: ReturnType<typeof setTimeout>;
    if (showTooltip) {
      timer = setTimeout(() => setVisible(true), 150);
    } else {
      setVisible(false);
    }

    return () => clearTimeout(timer);
  }, [showTooltip]);

  const row = parseInt(data.id.split("-")[0], 10);
  const rowColors = [
    "bg-gray-400",
    "bg-gray-300",
    "bg-gray-200",
    "bg-red-300",
    "bg-purple-300",
    "bg-yellow-300",
    "bg-pink-300",
    "bg-teal-300",
  ];

  const cellBgClass = selected ? rowColors[row % rowColors.length] : "bg-white/90";

  return (
    <div className="relative">
      <button
        onMouseEnter={() => onHover(data.id)}
        onMouseLeave={() => onLeave()}
        onFocus={() => onHover(data.id)}
        onBlur={() => onLeave()}
        onClick={onClick}
        onDoubleClick={onDoubleClick}
        className={`w-full h-full flex items-center justify-center rounded-xl shadow-inner transition transform hover:-translate-y-1 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-blue-300 ${cellBgClass}`}
      >
        <span className="text-xs sm:text-xs font-light text-gray-800">{data.title}</span>
      </button>

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 1 }}
            className="absolute left-1/2 -translate-x-1/2 -top-18 w-56 bg-cyan-200 rounded-lg shadow-lg p-3 pointer-events-none"
          >
            <div className="text-xs text-gray-700 mb-1">
              {data.description || "Double click for details"}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
