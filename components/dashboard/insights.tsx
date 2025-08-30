export default function KeyInsights() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 flex flex-col gap-4 md:gap-6">
      <div>
        <h2 className="text-base md:text-lg font-semibold mb-1 md:mb-2 text-black">
          Key Insights & Feedback
        </h2>
        <div className="flex items-center justify-between">
          <p className="text-lg md:text-2xl font-bold text-black">10%</p>
          <span className="text-xs md:text-sm bg-blue-100 text-blue-700 px-2 md:px-3 py-1 rounded-full">
            Top Performer
          </span>
        </div>
      </div>

      {/* Feedback */}
      <div className="bg-gray-50 p-2 md:p-4 rounded-lg">
        <h3 className="text-xs md:text-sm mb-1 text-gray-700 font-bold">Feedback</h3>
        <p className="text-xs md:text-sm text-gray-600">
          Franchisees are requesting more detailed training materials.
        </p>
      </div>
    </div>
  );
}
