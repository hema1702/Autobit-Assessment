import React, {useState} from "react";

const tabs = ["Favourites", "Forex", "Crypto", "Indices", "Derivatives"];

export default function Tabs(){
  const [active, setActive] = useState(0);

  return (
    <div className="mb-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={()=>setActive(i)}
            className={`whitespace-nowrap px-4 py-2 rounded-2xl text-sm ${active===i ? "bg-white text-black font-semibold" : "bg-transparent text-subtleGray border border-transparent hover:bg-white/5"}`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
