import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CellData } from "../types";

export function CellDetail({
  data,
  onClose,
}: {
  data: CellData;
  onClose: () => void;
}) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem(`checked-${data.id}`);
    if (saved) {
      setCheckedItems(JSON.parse(saved));
    }
  }, [data.id]);

  const handleCheck = (descId: string) => {
    setCheckedItems((prev) => {
      const updated = { ...prev, [descId]: !prev[descId] };
      localStorage.setItem(`checked-${data.id}`, JSON.stringify(updated));
      return updated;
    });
  };

  const total = data.descriptions?.length || 0;
  const completed = Object.values(checkedItems).filter(Boolean).length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="w-full h-full flex flex-col md:flex-row items-center justify-center gap-6 p-6 bg-gray-50 rounded-lg shadow-lg relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full w-8 h-8 flex items-center justify-center shadow-md transition"
      >
        ✕
      </button>

      <img src={data.image} alt="preview" className="w-full md:w-1/5 rounded-lg object-cover max-h-96" />

      <div className="flex flex-col gap-3 md:w-3/5">
        <h2 className="text-2xl font-bold mb-2">{data.title}</h2>

        {total > 0 && (
          <div className="mb-3">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
              <motion.div
                className="bg-green-500 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )}

        {data.descriptions && data.descriptions.length > 0 ? (
          <div className="flex flex-col gap-2 bg-white p-3 rounded-md shadow-inner">
            {data.descriptions.map((desc) => (
              <label key={desc.id} className="flex items-start gap-2 text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!checkedItems[desc.id]}
                  onChange={() => handleCheck(desc.id)}
                  className="mt-1 accent-green-600"
                />
                <span className="text-sm leading-5">{desc.text}</span>
              </label>
            ))}
          </div>
        ) : (
          <p className="text-gray-700">{data.description}</p>
        )}
      </div>
    </div>
  );
}
