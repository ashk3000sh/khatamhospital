import React from "react";
import modelsData from "../assets/columnDescription.json";

interface Description {
  id: string;
  text: string;
}

interface ModelData {
  id: string;
  title: string;
  descriptions: Description[];
}

interface Props {
  activeColumn: string;
  onClose: () => void;
}

const ColumnHeaderInfo: React.FC<Props> = ({ activeColumn, onClose }) => {
  // پیدا کردن مدل بر اساس عنوان ستون (title)
  const selectedModel = (modelsData as ModelData[]).find((m) =>
    activeColumn.includes(m.title.split("–")[0].trim())
  );

  if (!selectedModel) {
    return (
      <div className="bg-white/90 shadow-lg p-6 rounded-2xl border border-gray-200 backdrop-blur-md">
        <div className="flex justify-end">
          <button
            className="text-gray-500 hover:text-gray-700 font-bold"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <h2 className="text-lg font-bold text-gray-800 mb-2">{activeColumn}</h2>
        <p className="text-gray-600 text-sm">
          No description found for this column.
        </p>
      </div>
    );
  }

  const [focus, scope] = selectedModel.descriptions;

  return (
    <div className="bg-white/90 shadow-lg p-6 rounded-2xl border border-gray-200 backdrop-blur-md">
      <div className="flex justify-end">
        <button
          className="text-gray-500 hover:text-gray-700 font-bold"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {selectedModel.title}
      </h2>

      <div className="text-right space-y-3">
        {focus && (
          <div>
            <h3 className="font-semibold text-indigo-600 mb-1">تمرکز کلیدی:</h3>
            <p className="text-gray-700 leading-relaxed">{focus.text}</p>
          </div>
        )}

        {scope && (
          <div>
            <h3 className="font-semibold text-indigo-600 mb-1">
              توضیح و دامنه ارزیابی:
            </h3>
            <p className="text-gray-700 leading-relaxed">{scope.text}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColumnHeaderInfo;
