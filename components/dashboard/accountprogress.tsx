export default function AccountProgress() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 flex flex-col border-4 border-purple-500">
      <h2 className="text-base md:text-lg font-semibold mb-2 md:mb-4 text-black">Account Progress</h2>

      {/* Circle Progress */}
      <div className="flex flex-col items-center justify-center mb-4 md:mb-6">
        <div className="relative w-24 h-24 md:w-32 md:h-32">
          <svg className="w-24 h-24 md:w-32 md:h-32">
            <circle cx="64" cy="64" r="54" stroke="#E5E7EB" strokeWidth="10" fill="none" />
            <circle
              cx="64"
              cy="64"
              r="54"
              stroke="#0ea5e9"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={339.292}
              strokeDashoffset={339.292 * 0.15} // 85%
              fill="none"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-lg md:text-xl font-bold text-gray-800">
            85%
          </span>
        </div>
      </div>

      {/* Steps Completed */}
      <div className="mb-2 md:mb-4 bg-gray-200 border-2 border-gray-300 rounded-lg p-2">
        <h3 className="font-medium mb-1 md:mb-2 text-xs md:text-sm text-gray-700">Steps Completed</h3>
        <ul className="space-y-1 text-xs md:text-sm text-gray-600">
          <li>✅ Profile Setup</li>
          <li>✅ Initial Training</li>
          <li>✅ Legal Documents</li>
        </ul>
      </div>

      {/* Steps Remaining */}
      <div className="mb-2 md:mb-4 bg-gray-200 border-2 border-gray-300 rounded-lg p-2">
        <h3 className="font-medium mb-1 md:mb-2 text-xs md:text-sm text-gray-700">Steps Remaining</h3>
        <ul className="space-y-1 text-xs md:text-sm text-gray-600">
          <li>⏳ <span className="underline">Financial Integration</span></li>
          <li>⏳ Final Review</li>
        </ul>
      </div>
    </div>
  );
}
