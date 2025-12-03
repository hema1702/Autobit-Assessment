import React from "react";

export default function MarketCard({
  time,
  pair,
  change,
  percent,
  valueRed,
  valueGreen,
  low,
  high,
}) {
  return (
    <div className="bg-[#0d0d0d] p-4 rounded-xl border border-white/10">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-start gap-3">
          <div className="flex -space-x-2">
            <img
              src="/assets/flags/us.png"
              alt="US Flag"
              className="w-6 h-6 rounded-full border border-black"
            />
            <img
              src="/assets/flags/be.png"
              alt="Belgium Flag"
              className="w-6 h-6 rounded-full border border-black"
            />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-xs text-gray-400">{time}</span>
            <span className="text-sm font-semibold text-white">{pair}</span>
            <span
              className={`text-sm font-medium ${
                parseFloat(change) >= 0 ? "text-green-400" : "text-red-500"
              }`}
            >
              {change} <span className="text-gray-400">{percent}</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-red-500 font-semibold text-base">
            {valueRed}
          </span>
          <span className="text-xs text-gray-500">L:{low}</span>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-green-500 font-semibold text-base">
            {valueGreen}
          </span>
          <span className="text-xs text-gray-500">H:{high}</span>
        </div>
      </div>
    </div>
  );
}
