import React from "react";
import MarketCard from "./MarketCard";  // ⚠️ Correct import (NO curly braces)

const sampleData = [
  {
    time: "15:00:00",
    pair: "EUR/GBP",
    change: "+30",
    percent: "(+23.2%)",
    valueRed: "1478.256369",
    valueGreen: "1478.256369",
    low: "235698",
    high: "25.3659"
  },
  {
    time: "15:00:00",
    pair: "EUR/GBP",
    change: "+30",
    percent: "(+23.2%)",
    valueRed: "1478.256369",
    valueGreen: "1478.256369",
    low: "235698",
    high: "25.3659"
  },
  {
    time: "15:00:00",
    pair: "EUR/GBP",
    change: "+30",
    percent: "(+23.2%)",
    valueRed: "1478.256369",
    valueGreen: "1478.256369",
    low: "235698",
    high: "25.3659"
  },
  {
    time: "15:00:00",
    pair: "EUR/GBP",
    change: "+30",
    percent: "(+23.2%)",
    valueRed: "1478.256369",
    valueGreen: "1478.256369",
    low: "235698",
    high: "25.3659"
  }
];

export default function CardsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4">
      {sampleData.map((item, index) => (
        <MarketCard key={index} {...item} />
      ))}
    </div>
  );
}
