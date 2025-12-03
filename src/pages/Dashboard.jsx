import React from "react";
import Header from "../components/Header";
import Tabs from "../components/Tabs";
import CardsGrid from "../components/CardsGrid";
import BottomNav from "../components/BottomNav";


export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="px-4 md:px-8 lg:px-12 py-4 flex-1">
        <Tabs />
        <CardsGrid />
      </main>

      <BottomNav />
    </div>
  );
}
