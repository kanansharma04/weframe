import { ReactNode } from "react";

export default function FranchiseesOverview() {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 flex flex-col border-4 border-yellow-400">
            <h2 className="text-base md:text-lg font-semibold mb-2 md:mb-4 text-black">Total Franchisees Onboard</h2>

            {/* Total */}
            <div className="flex items-center gap-2 mb-2 md:mb-4">
                <span className="text-xl md:text-2xl font-bold text-black">14</span>
                <span className="text-green-500 text-xs md:text-sm font-medium">↑ 7.4%</span>
                <div className="flex -space-x-2 ml-auto">
                    <img src="/avatar1.png" className="w-6 h-6 md:w-8 md:h-8 rounded-full border" />
                    <img src="/avatar2.png" className="w-6 h-6 md:w-8 md:h-8 rounded-full border" />
                    <img src="/avatar3.png" className="w-6 h-6 md:w-8 md:h-8 rounded-full border" />
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-black flex items-center justify-center text-xs font-medium">+7</div>
                </div>
            </div>

            {/* Stages */}
            <div className="mb-2 md:mb-4 space-y-1 md:space-y-2">
                <Stage color="bg-pink-500" label="Stage 1 (Initial Inquiry)" count={2} />
                <Stage color="bg-blue-500" label="Stage 2 (Document Submission)" count={7} />
                <Stage color="bg-purple-500" label="Stage 3 (Training)" count={5} />
            </div>

            <div>
                <br />
                <div className="border-b border-gray-300"></div>
                <br />
                <div className="border-b border-gray-300"></div>
            </div>

            <br />
            <h2 className="text-base md:text-lg font-semibold mb-2 md:mb-4 text-black">Financial Wellbeing</h2>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-2 md:mb-4 gap-2">
                {/* Left side: number + caption */}
                <div className="flex flex-col">
                    <span className="text-xl md:text-2xl font-bold text-black">20</span>
                    <span className="text-xs md:text-sm text-gray-600">Total Franchisees</span>
                </div>

                {/* Right side: percentage */}
                <span className="text-green-500 text-xs md:text-sm">↑ 2.1%</span>
            </div>

            {/* Target vs Current */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 mt-auto">
                <div className="mb-2 md:mb-4 bg-gray-200 border-2 border-gray-300 rounded-lg p-2">
                    <StatBox
                        label="Target"
                        value={<span className="text-black">{`$500,000`}</span>}
                    />
                </div>
                <div className="mb-2 md:mb-4 bg-gray-200 border-2 border-gray-300 rounded-lg p-2">
                    <StatBox
                        label="Current"
                        value={<span className="text-black">{`$450,000`}</span>}
                    />
                </div>
            </div>
        </div>
    );
}

function Stage({ color, label, count }: { color: string; label: string; count: number }) {
    return (
        <div className="flex items-center justify-between text-xs md:text-sm text-black">
            <span className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${color}`} />
                {label}
            </span>
            <span>{count.toString().padStart(2, "0")}</span>
        </div>
    );
}

function StatBox({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="border-2 rounded-lg p-2 md:p-3 text-center">
            <p className="text-xs md:text-sm text-black">{label}</p>
            <p className="text-sm md:text-lg font-bold">{value}</p>
        </div>
    );
}
