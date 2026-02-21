import { useMemo } from "react";

function Result({ score = 72 }) {
  const { color, category, warning } = useMemo(() => {
    if (score >= 80) return { color: "green-500", category: "Excellent Match", warning: "Low risk" };
    if (score >= 50) return { color: "yellow-400", category: "Potential Match", warning: "Some differences — proceed with communication" };
    return { color: "red-500", category: "Low Match", warning: "High risk of mismatch — consider other options" };
  }, [score]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-semibold mb-4">Compatibility Result</h2>

        <div className={`text-6xl font-extrabold mb-4 text-${color}`}>{score}</div>

        <div className="text-lg font-medium mb-2">{category}</div>

        <p className="text-sm text-gray-600">{warning}</p>
      </div>
    </div>
  );
}

export default Result;