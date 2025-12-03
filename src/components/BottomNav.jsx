import React from "react";
import { Home, Activity, Clock, User } from "lucide-react";

export default function BottomNav(){
  return (
    <nav className="bg-black/80 backdrop-blur-md border-t border-white/5 px-6 py-3 fixed bottom-4 left-4 right-4 rounded-2xl md:relative md:bottom-0 md:left-0 md:right-0 md:rounded-none">
      <div className="max-w-5xl mx-auto grid grid-cols-4 gap-4">
        <button className="flex flex-col items-center text-xs"><Home size={18}/> <span className="mt-1">Home</span></button>
        <button className="flex flex-col items-center text-xs"><Activity size={18}/> <span className="mt-1">Trade</span></button>
        <button className="flex flex-col items-center text-xs"><Clock size={18}/> <span className="mt-1">History</span></button>
        <button className="flex flex-col items-center text-xs"><User size={18}/> <span className="mt-1">Profile</span></button>
      </div>
    </nav>
  )
}
